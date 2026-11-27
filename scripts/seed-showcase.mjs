import { createClient } from "@supabase/supabase-js"

const url = process.env.VITE_SUPABASE_URL
const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY

if (!url || !serviceRoleKey) {
    throw new Error("Set VITE_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY before running the showcase seed.")
}

const supabase = createClient(url, serviceRoleKey)
const imageSets = [
    ["Exterior", "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1600&auto=format&fit=crop"],
    ["Living Room", "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=1600&auto=format&fit=crop"],
    ["Kitchen", "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=1600&auto=format&fit=crop"],
    ["Master Bedroom", "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?q=80&w=1600&auto=format&fit=crop"],
]

const properties = [
    ["4 Bedroom Luxury Duplex", "₦185m", "Lekki Phase 1, Lagos", "sale", 4, 5, 3200, "A polished family duplex with generous living spaces, a fitted kitchen, private garden and excellent access to Lekki's best schools and amenities.", true],
    ["5 Bedroom Detached Duplex", "₦420m", "Ikoyi, Lagos", "sale", 5, 6, 5100, "An elegant detached home in a quiet Ikoyi lane with ensuite bedrooms, a swimming pool, staff quarters and secure off-street parking.", true],
    ["3 Bedroom Modern Apartment", "₦95m", "Victoria Island, Lagos", "sale", 3, 4, 1850, "A bright contemporary apartment with clean lines, skyline views, fitted interiors and 24-hour estate security in the heart of Victoria Island.", true],
    ["4 Bedroom Family Home", "₦125m", "Ajah, Lagos", "sale", 4, 5, 2900, "A welcoming family residence with an open-plan lounge, private compound, fitted kitchen and room to grow in a well-managed estate.", false],
    ["3 Bedroom Luxury Apartment", "₦12m yearly", "Lekki Phase 1, Lagos", "rent", 3, 4, 2100, "A fully serviced apartment with a calm modern interior, balcony, backup power and easy access to restaurants, schools and the expressway.", false],
    ["5 Bedroom Contemporary Duplex", "₦250m", "Ikeja GRA, Lagos", "sale", 5, 6, 4300, "A substantial contemporary duplex with a double-volume entrance, private garden, family lounge and premium finishes in Ikeja GRA.", false],
]

for (const [title, price, location, status, bedrooms, bathrooms, sqft, description, featured] of properties) {
    const payload = { title, price, location, status, bedrooms, bathrooms, sqft, description, featured, published: false }
    const { data: existing, error: lookupError } = await supabase.from("properties").select("id").eq("title", title).maybeSingle()
    if (lookupError) throw lookupError
    const query = existing
        ? supabase.from("properties").update(payload).eq("id", existing.id).select().single()
        : supabase.from("properties").insert(payload).select().single()
    const { data: property, error: propertyError } = await query
    if (propertyError) throw propertyError

    await supabase.from("property_images").delete().eq("property_id", property.id)

    for (const [[label, sourceUrl], displayOrder] of imageSets.map((image, index) => [image, index])) {
        const response = await fetch(sourceUrl)
        if (!response.ok) throw new Error(`Unable to download showcase image: ${response.status}`)
        const bytes = Buffer.from(await response.arrayBuffer())
        const path = `properties/${property.id}/showcase-${displayOrder}.jpg`
        const { error: uploadError } = await supabase.storage.from("ridmart-images").upload(path, bytes, { contentType: "image/jpeg", upsert: true })
        if (uploadError) throw uploadError
        const { data: publicUrl } = supabase.storage.from("ridmart-images").getPublicUrl(path)
        const { error: imageError } = await supabase.from("property_images").insert({ property_id: property.id, image_url: publicUrl.publicUrl, label, display_order: displayOrder })
        if (imageError) throw imageError
    }

    console.log(`Seeded ${title}`)
}
