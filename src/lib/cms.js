import { supabase } from "./supabase"

const slugify = (value) => String(value || "").toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "")

export const getCmsErrorMessage = (error, fallback = "Unable to save this change. Please try again.") => {
    console.error("CMS request failed.", error)
    return error?.message || fallback
}

export const propertyToPublic = (property, images = []) => {
    const listingType = property.listingType || property.status || "sale"
    const highlights = property.highlights
        ? String(property.highlights).split(/\r?\n/).map((item) => item.trim()).filter(Boolean)
        : []
    return {
        ...property,
        slug: property.slug || slugify(property.title),
        listingType,
        type: property.property_type || property.type || "",
        yearBuilt: property.year_built || property.yearBuilt || "",
        rooms: property.rooms ?? property.bedrooms ?? 0,
        baths: property.baths ?? property.bathrooms ?? 0,
        freq: property.rent_frequency || property.freq || (listingType === "sale" ? "total" : ""),
        amenities: property.amenities?.length ? property.amenities : highlights,
        posted: property.posted || "Recently added",
        items: images.length ? images.map((image) => ({ image: image.image_url, caption: image.label || "Property image" })) : (property.items || []),
    }
}

const withImages = async (property) => {
    const { data, error } = await supabase.from("property_images").select("*").eq("property_id", property.id).order("display_order", { ascending: true })
    if (error) throw error
    return { ...propertyToPublic(property, data || []), images: data || [] }
}

export async function getPublishedProperties() {
    const { data, error } = await supabase.from("properties").select("*").eq("published", true).order("featured", { ascending: false }).order("created_at", { ascending: false })
    if (error) throw error
    return Promise.all((data || []).map(withImages))
}

export async function getPropertyBySlug(slug) {
    const { data, error } = await supabase.from("properties").select("*").eq("published", true)
    if (error) throw error
    const property = (data || []).find((item) => slugify(item.title) === slug)
    return property ? withImages(property) : null
}

export async function listProperties() {
    const { data, error } = await supabase.from("properties").select("*").order("created_at", { ascending: false })
    if (error) throw error
    const result = []
    for (const property of data || []) result.push(await withImages(property))
    return result
}

export async function saveProperty(values, id) {
    const payload = {
        title: values.title.trim(),
        price: values.price,
        location: values.location.trim(),
        status: values.status,
        bedrooms: Number(values.bedrooms) || 0,
        bathrooms: Number(values.bathrooms) || 0,
        sqft: Number(values.sqft) || 0,
        property_type: values.property_type?.trim() || null,
        year_built: values.year_built ? Number(values.year_built) : null,
        highlights: values.highlights?.trim() || null,
        rent_frequency: values.status === "rent" ? (values.rent_frequency || null) : null,
        description: values.description.trim(),
        featured: Boolean(values.featured),
        published: Boolean(values.published),
    }
    const query = id ? supabase.from("properties").update(payload).eq("id", id).select().single() : supabase.from("properties").insert(payload).select().single()
    const { data, error } = await query
    if (error) throw error
    return data
}

export async function deleteProperty(id) {
    const { data: images, error: imageListError } = await supabase.from("property_images").select("id").eq("property_id", id)
    if (imageListError) throw imageListError
    for (const image of images || []) await deletePropertyImage(image.id)
    const { error } = await supabase.from("properties").delete().eq("id", id)
    if (error) throw error
}

export async function uploadPropertyImage(propertyId, file, label, displayOrder) {
    const extension = file.name.split(".").pop()?.toLowerCase().replace(/[^a-z0-9]/g, "") || file.type.split("/").pop() || "jpg"
    const path = `properties/${propertyId}/${crypto.randomUUID()}.${extension}`
    const { error: uploadError } = await supabase.storage.from("ridmart-images").upload(path, file, { upsert: false })
    if (uploadError) throw uploadError
    const { data: publicData } = supabase.storage.from("ridmart-images").getPublicUrl(path)
    const { data, error } = await supabase.from("property_images").insert({ property_id: propertyId, image_url: publicData.publicUrl, label: label || "Property image", display_order: displayOrder }).select().single()
    if (error) {
        const { error: cleanupError } = await supabase.storage.from("ridmart-images").remove([path])
        if (cleanupError) console.error("Unable to clean up an uploaded image after its database insert failed.", cleanupError)
        throw error
    }
    return data
}

export async function updatePropertyImage(id, values) {
    const { error } = await supabase.from("property_images").update(values).eq("id", id)
    if (error) throw error
}

export async function deletePropertyImage(id) {
    const { data: image, error: lookupError } = await supabase.from("property_images").select("image_url").eq("id", id).single()
    if (lookupError) throw lookupError
    const imageUrl = new URL(image.image_url)
    const storagePath = imageUrl.pathname.match(/\/storage\/v1\/object\/public\/ridmart-images\/(.+)$/)?.[1]
    if (storagePath && imageUrl.origin === new URL(import.meta.env.VITE_SUPABASE_URL).origin) {
        const { error: storageError } = await supabase.storage.from("ridmart-images").remove([decodeURIComponent(storagePath)])
        if (storageError) throw storageError
    }
    const { error } = await supabase.from("property_images").delete().eq("id", id)
    if (error) throw error
}

export async function listContent(table) {
    const { data, error } = await supabase.from(table).select("*").order("display_order", { ascending: true }).order("created_at", { ascending: true })
    if (error) throw error
    return data || []
}

export async function saveContent(table, values, id) {
    const query = id ? supabase.from(table).update(values).eq("id", id).select().single() : supabase.from(table).insert(values).select().single()
    const { data, error } = await query
    if (error) throw error
    return data
}

export async function deleteContent(table, id) {
    const { error } = await supabase.from(table).delete().eq("id", id)
    if (error) throw error
}

export async function saveSocialLink(label, url) {
    const cleanUrl = String(url || "").trim()
    const values = { url: cleanUrl || "#", enabled: Boolean(cleanUrl) }
    const { data: existing, error: updateError } = await supabase
        .from("social_links")
        .update(values)
        .ilike("label", label)
        .select()
    if (updateError) throw updateError
    if (existing?.length || !cleanUrl) return existing || []

    const { data, error: insertError } = await supabase
        .from("social_links")
        .insert({ label, ...values })
        .select()
        .single()
    if (insertError) throw insertError
    return [data]
}

export async function getPublicContent() {
    const [services, testimonials, settings, links] = await Promise.all([
        supabase.from("services").select("*").eq("published", true).order("display_order"),
        supabase.from("testimonials").select("*").eq("published", true).order("display_order"),
        supabase.from("site_settings").select("*").limit(1).maybeSingle(),
        supabase.from("social_links").select("*").eq("enabled", true).order("display_order"),
    ])
    const errors = [services.error, testimonials.error, settings.error, links.error].filter(Boolean)
    if (errors.length) {
        console.error("Unable to load public CMS content.", errors)
    }
    return {
        services: services.data || [],
        testimonials: testimonials.data || [],
        settings: settings.data || {},
        links: links.data || [],
        error: errors.length ? errors[0] : null,
    }
}

export { slugify }
