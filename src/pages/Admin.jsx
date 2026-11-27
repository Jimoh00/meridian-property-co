import { useEffect, useMemo, useRef, useState } from "react"
import { ArrowLeft, ChevronDown, ChevronUp, ImagePlus, LogOut, Plus, Save, Trash2, X } from "lucide-react"
import { supabase } from "../lib/supabase"
import { deleteContent, deleteProperty, deletePropertyImage, getCmsErrorMessage, listContent, listProperties, saveContent, saveProperty, saveSocialLink, updatePropertyImage, uploadPropertyImage } from "../lib/cms"
import meridianLogo from "../assets/meridian-logo/logo-navbar-light.svg"

const emptyProperty = { title: "", price: "", location: "", status: "sale", rent_frequency: "", property_type: "", year_built: "", bedrooms: 0, bathrooms: 0, sqft: 0, description: "", highlights: "", featured: false, published: false }
const tabs = ["overview", "properties", "services", "testimonials", "contacts"]
const imageLabels = ["Exterior", "Living Room", "Bedroom", "Kitchen", "Bathroom", "Dining Area", "Balcony", "Pool", "Garden", "Other"]
const socialPlatforms = [
    { label: "WhatsApp", key: "whatsapp" },
    { label: "Instagram", key: "instagram" },
    { label: "Facebook", key: "facebook" },
    { label: "YouTube", key: "youtube" },
]

function Field({ label, children }) {
    return <label className="grid gap-2 text-sm font-semibold text-[#14202B]"><span>{label}</span>{children}</label>
}

function Input({ className = "", ...props }) {
    return <input {...props} className={`rounded-xl border border-black/10 bg-white px-3 py-2.5 text-sm font-normal outline-none transition focus:border-cora-500 ${className}`} />
}

function AdminLogin() {
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [error, setError] = useState("")
    const [busy, setBusy] = useState(false)
    const submit = async (event) => {
        event.preventDefault(); setBusy(true); setError("")
        const { error: authError } = await supabase.auth.signInWithPassword({ email, password })
        if (authError) setError(authError.message)
        setBusy(false)
    }
    return <main className="flex min-h-screen items-center justify-center bg-[#14202B] px-5">
        <form onSubmit={submit} className="w-full max-w-md rounded-3xl bg-white p-7 shadow-2xl sm:p-10">
            <a href="/" className="text-sm font-semibold text-gray-500 hover:text-cora-700">← Back to Meridian Property Co.</a>
            <p className="eyebrow mt-10 text-cora-700">Owner access</p>
            <h1 className="mt-2 text-4xl font-semibold tracking-tight text-[#14202B]">Welcome back.</h1>
            <p className="mt-3 text-sm leading-6 text-gray-500">Sign in to manage your properties and website content.</p>
            <div className="mt-8 grid gap-5"><Field label="Email"><Input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} /></Field><Field label="Password"><Input required type="password" value={password} onChange={(e) => setPassword(e.target.value)} /></Field></div>
            {error && <p className="mt-4 rounded-xl bg-red-50 p-3 text-sm text-red-700">{error}</p>}
            <button disabled={busy} className="mt-7 w-full rounded-full bg-cora-700 px-5 py-3.5 font-semibold text-white transition hover:bg-cora-800 disabled:opacity-60">{busy ? "Signing in..." : "Sign in"}</button>
        </form>
    </main>
}

function PropertyEditor({ property, onSaved, onCancel, notify }) {
    const [form, setForm] = useState({ ...emptyProperty, ...property })
    const [images, setImages] = useState(property?.images || [])
    const [busy, setBusy] = useState(false)
    const [uploadDialogOpen, setUploadDialogOpen] = useState(false)
    const [uploadDraft, setUploadDraft] = useState(null)
    const [imageLabel, setImageLabel] = useState("Exterior")
    const [otherImageLabel, setOtherImageLabel] = useState("")
    const [uploadError, setUploadError] = useState("")
    const [uploading, setUploading] = useState(false)
    const temporaryPropertyId = useRef(null)
    const set = (key, value) => setForm((current) => ({ ...current, [key]: value }))

    useEffect(() => () => {
        if (uploadDraft?.previewUrl) URL.revokeObjectURL(uploadDraft.previewUrl)
    }, [uploadDraft])

    const save = async (event) => {
        event.preventDefault(); setBusy(true)
        try {
            const saved = await saveProperty(form, property?.id || form.id)
            temporaryPropertyId.current = null
            setForm((current) => ({ ...current, ...saved }))
            onSaved(saved)
            notify("Property saved.")
        } catch (error) { notify(getCmsErrorMessage(error), true) } finally { setBusy(false) }
    }
    const selectImage = (event) => {
        const file = event.target.files?.[0]
        event.target.value = ""
        setUploadError("")
        if (!file) return
        if (!file.type.startsWith("image/")) {
            setUploadError("Choose an image file.")
            return
        }
        setUploadDraft({ file, previewUrl: URL.createObjectURL(file) })
    }
    const uploadSelectedImage = async () => {
        if (!uploadDraft) {
            setUploadError("Choose an image before uploading.")
            return
        }
        const label = imageLabel === "Other" ? otherImageLabel.trim() : imageLabel
        if (!label) {
            setUploadError("Enter a label for this image.")
            return
        }
        if (!form.id && (!form.title.trim() || !String(form.price).trim() || !form.location.trim() || !form.description.trim())) {
            setUploadError("Complete the property title, price, location, and description before uploading its first image.")
            return
        }
        setUploading(true)
        setUploadError("")
        try {
            let propertyId = property?.id || form.id
            if (!propertyId) {
                const saved = await saveProperty({ ...form, published: false })
                propertyId = saved.id
                temporaryPropertyId.current = propertyId
                setForm((current) => ({ ...current, ...saved, published: current.published }))
            }
            const added = await uploadPropertyImage(propertyId, uploadDraft.file, label, images.length)
            setImages((current) => [...current, added])
            setUploadDraft(null)
            setUploadDialogOpen(false)
            notify("Image uploaded.")
        } catch (error) {
            setUploadError(getCmsErrorMessage(error))
        } finally {
            setUploading(false)
        }
    }
    const cancelEditor = async () => {
        if (temporaryPropertyId.current) {
            setBusy(true)
            try {
                await deleteProperty(temporaryPropertyId.current)
                temporaryPropertyId.current = null
                onCancel()
            } catch (error) {
                notify(getCmsErrorMessage(error), true)
            } finally {
                setBusy(false)
            }
            return
        }
        onCancel()
    }
    const closeUploadDialog = () => {
        if (uploading) return
        setUploadDialogOpen(false)
        setUploadDraft(null)
        setUploadError("")
    }
    const reorder = async (index, direction) => {
        const target = index + direction; if (target < 0 || target >= images.length) return
        const next = [...images]; [next[index], next[target]] = [next[target], next[index]]
        setImages(next)
        try { await Promise.all(next.map((image, order) => updatePropertyImage(image.id, { display_order: order }))) } catch (error) { notify(getCmsErrorMessage(error), true) }
    }
    const removeImage = async (image) => {
        if (!window.confirm("Delete this image?")) return
        try { await deletePropertyImage(image.id); setImages((current) => current.filter((item) => item.id !== image.id)) } catch (error) { notify(getCmsErrorMessage(error), true) }
    }
    return <>
    <form onSubmit={save} className="rounded-3xl border border-black/10 bg-white p-5 sm:p-7">
        <div className="flex items-start justify-between gap-4"><div><p className="eyebrow text-cora-700">{property ? "Edit property" : "New property"}</p><h2 className="mt-1 text-3xl font-semibold">{property?.title || "Add a property"}</h2></div><button type="button" onClick={onCancel} aria-label="Close editor"><X /></button></div>
        <div className="mt-7 grid gap-5 sm:grid-cols-2">
            <Field label="Title"><Input required value={form.title} onChange={(e) => set("title", e.target.value)} /></Field>
            <Field label="Price"><Input required value={form.price} onChange={(e) => set("price", e.target.value)} placeholder="e.g. 650k" /></Field>
            <Field label="Location"><Input required value={form.location} onChange={(e) => set("location", e.target.value)} /></Field>
            <Field label="Status"><select value={form.status} onChange={(e) => set("status", e.target.value)} className="rounded-xl border border-black/10 bg-white px-3 py-2.5 text-sm font-normal"><option value="sale">For sale</option><option value="rent">For rent</option></select></Field>
            {form.status === "rent" && <Field label="Rent frequency"><select value={form.rent_frequency || ""} onChange={(e) => set("rent_frequency", e.target.value)} className="rounded-xl border border-black/10 bg-white px-3 py-2.5 text-sm font-normal"><option value="">Select frequency</option><option value="week">Per week</option><option value="month">Per month</option><option value="year">Per year</option></select></Field>}
            <Field label="Property type"><Input value={form.property_type || ""} onChange={(e) => set("property_type", e.target.value)} placeholder="e.g. Detached duplex" /></Field>
            <Field label="Year built"><Input type="number" min="0" value={form.year_built || ""} onChange={(e) => set("year_built", e.target.value)} placeholder="e.g. 2022" /></Field>
            <Field label="Bedrooms"><Input type="number" min="0" value={form.bedrooms} onChange={(e) => set("bedrooms", e.target.value)} /></Field>
            <Field label="Bathrooms / toilets"><Input type="number" min="0" value={form.bathrooms} onChange={(e) => set("bathrooms", e.target.value)} /></Field>
            <Field label="Square footage"><Input type="number" min="0" value={form.sqft} onChange={(e) => set("sqft", e.target.value)} /></Field>
            <div className="flex items-end gap-5 pb-2 text-sm"><label className="flex items-center gap-2"><input type="checkbox" checked={form.featured} onChange={(e) => set("featured", e.target.checked)} /> Featured on homepage</label><label className="flex items-center gap-2"><input type="checkbox" checked={form.published} onChange={(e) => set("published", e.target.checked)} /> Published (visible on website)</label></div>
            <Field label="Description"><textarea required rows="5" value={form.description} onChange={(e) => set("description", e.target.value)} className="rounded-xl border border-black/10 bg-white px-3 py-2.5 text-sm font-normal outline-none focus:border-cora-500 sm:col-span-2" /></Field>
            <Field label="Why this property stands out / highlights"><textarea rows="5" value={form.highlights || ""} onChange={(e) => set("highlights", e.target.value)} placeholder="One highlight per line" className="rounded-xl border border-black/10 bg-white px-3 py-2.5 text-sm font-normal outline-none focus:border-cora-500 sm:col-span-2" /></Field>
        </div>
        <div className="mt-8 border-t border-black/10 pt-7"><div className="flex flex-wrap items-center justify-between gap-3"><div><h3 className="text-xl font-semibold">Gallery</h3><p className="mt-1 text-sm text-gray-500">Upload, label and order the slideshow images.</p></div><button type="button" onClick={() => { setUploadError(""); setUploadDraft(null); setImageLabel("Exterior"); setOtherImageLabel(""); setUploadDialogOpen(true) }} className="inline-flex items-center gap-2 rounded-full border border-cora-500 px-4 py-2.5 text-sm font-semibold text-cora-700 hover:bg-cora-50"><ImagePlus size={17} /> Upload Image</button></div>
            {images.length ? <div className="mt-5 grid gap-3">{images.map((image, index) => <div key={image.id} className="flex flex-wrap items-center gap-3 rounded-2xl bg-gray-50 p-3"><img src={image.image_url} alt={image.label || "Property image"} className="size-16 rounded-xl object-cover" /><Input value={image.label || ""} onChange={(e) => setImages((current) => current.map((item) => item.id === image.id ? { ...item, label: e.target.value } : item))} onBlur={(e) => updatePropertyImage(image.id, { label: e.target.value }).catch((error) => notify(getCmsErrorMessage(error), true))} className="min-w-40 flex-1" /><button type="button" onClick={() => reorder(index, -1)} disabled={index === 0} aria-label="Move image up" className="disabled:opacity-30"><ChevronUp size={18} /></button><button type="button" onClick={() => reorder(index, 1)} disabled={index === images.length - 1} aria-label="Move image down" className="disabled:opacity-30"><ChevronDown size={18} /></button><button type="button" onClick={() => removeImage(image)} aria-label="Delete image" className="text-red-600"><Trash2 size={18} /></button></div>)}</div> : <p className="mt-5 rounded-2xl bg-gray-50 p-5 text-sm text-gray-500">No images uploaded yet.</p>}
        </div>
        <div className="mt-8 flex flex-wrap justify-end gap-3"><button type="button" onClick={cancelEditor} disabled={busy || uploading} className="rounded-full px-5 py-3 font-semibold text-gray-600 disabled:opacity-50">Cancel</button><button disabled={busy || uploading} className="inline-flex items-center gap-2 rounded-full bg-[#14202B] px-5 py-3 font-semibold text-white disabled:opacity-60"><Save size={17} />{busy ? "Saving..." : "Save property"}</button></div>
    </form>
    {uploadDialogOpen && <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#14202B]/70 p-4" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) closeUploadDialog() }}>
        <section role="dialog" aria-modal="true" aria-labelledby="upload-image-title" className="w-full max-w-lg rounded-3xl bg-white p-6 shadow-2xl sm:p-8">
            <div className="flex items-start justify-between gap-4"><div><p className="eyebrow text-cora-700">Property gallery</p><h2 id="upload-image-title" className="mt-1 text-2xl font-semibold">Upload Property Image</h2><p className="mt-2 text-sm text-gray-500">Choose a photo and label the part of the property it shows.</p></div><button type="button" onClick={closeUploadDialog} aria-label="Close image upload" disabled={uploading}><X /></button></div>
            <div className="mt-6 grid gap-4">
                <Field label="Image"><Input type="file" accept="image/*" onChange={selectImage} className="w-full file:mr-3 file:rounded-lg file:border-0 file:bg-cora-50 file:px-3 file:py-2 file:font-semibold file:text-cora-700" /></Field>
                <Field label="Image label / property part"><select value={imageLabel} onChange={(event) => setImageLabel(event.target.value)} className="rounded-xl border border-black/10 bg-white px-3 py-2.5 text-sm font-normal">{imageLabels.map((label) => <option key={label}>{label}</option>)}</select></Field>
                {imageLabel === "Other" && <Field label="Custom label"><Input value={otherImageLabel} onChange={(event) => setOtherImageLabel(event.target.value)} placeholder="e.g. Rooftop terrace" /></Field>}
                {uploadDraft && <div className="rounded-2xl bg-gray-50 p-3"><img src={uploadDraft.previewUrl} alt="Selected property" className="max-h-64 w-full rounded-xl object-contain" /><p className="mt-2 truncate text-sm text-gray-600">{uploadDraft.file.name}</p></div>}
                {uploadError && <p role="alert" className="rounded-xl bg-red-50 p-3 text-sm text-red-700">{uploadError}</p>}
            </div>
            <div className="mt-7 flex flex-wrap justify-end gap-3"><button type="button" disabled={uploading} onClick={closeUploadDialog} className="rounded-full px-5 py-3 font-semibold text-gray-600 disabled:opacity-50">Cancel</button><button type="button" disabled={uploading || !uploadDraft} onClick={uploadSelectedImage} className="inline-flex items-center gap-2 rounded-full bg-cora-700 px-5 py-3 font-semibold text-white disabled:opacity-50">{uploading ? "Uploading..." : "Upload Image"}</button></div>
        </section>
    </div>}
    </>
}

function ContentEditor({ table, initial, fields, notify }) {
    const [items, setItems] = useState(initial)
    const [editing, setEditing] = useState(null)
    const [busy, setBusy] = useState(false)
    const blank = Object.fromEntries(fields.map((field) => [field.key, field.default ?? ""]))
    const save = async (event) => {
        event.preventDefault(); setBusy(true)
        const form = new FormData(event.currentTarget); const values = Object.fromEntries(form.entries())
        fields.forEach((field) => { if (field.type === "checkbox") values[field.key] = form.get(field.key) === "on"; if (field.type === "number") values[field.key] = Number(values[field.key]) || 0 })
        try { const saved = await saveContent(table, { ...values, display_order: Number(values.display_order) || 0 }, editing?.id); setItems((current) => editing ? current.map((item) => item.id === saved.id ? saved : item) : [...current, saved]); setEditing(null); notify("Content saved.") } catch (error) { notify(getCmsErrorMessage(error), true) } finally { setBusy(false) }
    }
    const remove = async (item) => { if (!window.confirm("Delete this item?")) return; try { await deleteContent(table, item.id); setItems((current) => current.filter((entry) => entry.id !== item.id)) } catch (error) { notify(getCmsErrorMessage(error), true) } }
    return <div className="grid gap-5">{editing && <form onSubmit={save} className="rounded-3xl border border-cora-200 bg-cora-50/40 p-5"><div className="grid gap-4 sm:grid-cols-2">{fields.map((field) => <Field key={field.key} label={field.label}>{field.type === "textarea" ? <textarea name={field.key} required={field.required} defaultValue={editing[field.key]} rows="4" className="rounded-xl border border-black/10 bg-white px-3 py-2.5 text-sm font-normal" /> : field.type === "checkbox" ? <input name={field.key} type="checkbox" defaultChecked={editing[field.key]} className="size-4" /> : <Input name={field.key} required={field.required} type={field.type || "text"} defaultValue={editing[field.key]} />}</Field>)}</div><div className="mt-5 flex gap-3"><button disabled={busy} className="rounded-full bg-[#14202B] px-5 py-3 font-semibold text-white">Save</button><button type="button" onClick={() => setEditing(null)} className="rounded-full px-5 py-3">Cancel</button></div></form>}<div className="flex justify-end"><button onClick={() => setEditing(blank)} className="inline-flex items-center gap-2 rounded-full bg-cora-700 px-4 py-2.5 text-sm font-semibold text-white"><Plus size={17} /> Add</button></div>{items.map((item) => <div key={item.id || item.title} className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-black/10 bg-white p-4"><div><h3 className="font-semibold">{item.title || item.name}</h3><p className="mt-1 max-w-xl text-sm text-gray-500">{item.description || item.text}</p></div><div className="flex items-center gap-2"><span className={`rounded-full px-3 py-1 text-xs font-semibold ${item.published ?? item.enabled ? "bg-emerald-100 text-emerald-700" : "bg-gray-100 text-gray-500"}`}>{item.published ?? item.enabled ? "Live" : "Hidden"}</span><button onClick={() => setEditing(item)} className="rounded-full border px-3 py-2 text-sm font-semibold">Edit</button><button onClick={() => remove(item)} className="p-2 text-red-600" aria-label="Delete"><Trash2 size={17} /></button></div></div>)}</div>
}

function SectionError({ message }) {
    return message ? <p role="alert" className="mb-5 rounded-xl bg-red-50 p-4 text-sm text-red-700">This section could not be loaded: {message}</p> : null
}

function AdminApp({ onSignOut }) {
    const [tab, setTab] = useState("overview"); const [properties, setProperties] = useState([]); const [services, setServices] = useState([]); const [testimonials, setTestimonials] = useState([]); const [links, setLinks] = useState([]); const [settings, setSettings] = useState({}); const [property, setProperty] = useState(null); const [notice, setNotice] = useState(null); const [sectionErrors, setSectionErrors] = useState({}); const [contentRevision, setContentRevision] = useState(0)
    const notify = (message, error = false) => { setNotice({ message, error }); window.setTimeout(() => setNotice(null), 4500) }
    const loadSection = async (section, request, update) => {
        try {
            update(await request())
            setSectionErrors((current) => {
                const next = { ...current }
                delete next[section]
                return next
            })
        } catch (error) {
            setSectionErrors((current) => ({ ...current, [section]: getCmsErrorMessage(error, `Unable to load ${section}.`) }))
        }
    }
    const refresh = async () => {
        await Promise.all([
            loadSection("properties", listProperties, setProperties),
            loadSection("services", () => listContent("services"), setServices),
            loadSection("testimonials", () => listContent("testimonials"), setTestimonials),
            loadSection("social links", () => listContent("social_links"), setLinks),
            loadSection("contact details", async () => {
                const { data, error } = await supabase.from("site_settings").select("*").limit(1).maybeSingle()
                if (error) throw error
                return data || {}
            }, setSettings),
        ])
        setContentRevision((current) => current + 1)
    }
    // The initial admin load must update the dashboard after authentication.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    useEffect(() => { refresh() }, [])
    const stats = useMemo(() => ({ total: properties.length, published: properties.filter((item) => item.published).length, services: services.length, testimonials: testimonials.length }), [properties, services, testimonials])
    return <div className="min-h-screen bg-[#F5F8FA] text-[#14202B]">
        <header className="sticky top-0 z-20 border-b border-black/10 bg-[#14202B] text-white">
            <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
                <a href="/" className="flex items-center gap-3"><img src={meridianLogo} alt="Meridian Property Co. Real Estate" className="w-32" /><span className="hidden border-l border-white/20 pl-3 text-xs text-white/60 sm:block">Owner studio</span></a>
                <div className="flex items-center gap-4"><a href="/" className="hidden text-sm text-white/70 hover:text-white sm:inline-flex"><ArrowLeft size={15} className="mr-1" /> View site</a><button onClick={onSignOut} className="inline-flex items-center gap-2 text-sm text-white/70 hover:text-white"><LogOut size={16} /> Sign out</button></div>
            </div>
        </header>
        <div className="mx-auto max-w-7xl px-5 py-8 lg:px-8 lg:py-12">
            <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
                <div><p className="eyebrow text-cora-700">Meridian Property Co. / content studio</p><h1 className="mt-2 text-4xl font-semibold tracking-tight sm:text-5xl">Good morning.</h1><p className="mt-3 text-gray-500">Keep the site current without touching the code.</p></div>
                <button onClick={() => { setTab("properties"); setProperty({ ...emptyProperty }) }} className="inline-flex items-center justify-center gap-2 rounded-full bg-cora-700 px-5 py-3 font-semibold text-white hover:bg-cora-800"><Plus size={18} /> Add property</button>
            </div>
            {notice && <div className={`mt-6 rounded-xl p-4 text-sm ${notice.error ? "bg-red-50 text-red-700" : "bg-emerald-50 text-emerald-700"}`}>{notice.message}</div>}
            <nav className="mt-10 flex gap-1 overflow-x-auto border-b border-black/10">{tabs.map((item) => <button key={item} onClick={() => { setTab(item); if (item !== "properties") setProperty(null) }} className={`whitespace-nowrap px-4 py-3 text-sm font-semibold capitalize ${tab === item ? "border-b-2 border-cora-500 text-cora-700" : "text-gray-500"}`}>{item}</button>)}</nav>
            {tab === "overview" && <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{[["Total properties", stats.total], ["Published", stats.published], ["Services", stats.services], ["Testimonials", stats.testimonials]].map(([label, value]) => <div key={label} className="rounded-3xl bg-white p-6 shadow-sm"><p className="text-sm text-gray-500">{label}</p><p className="mt-3 text-4xl font-semibold">{value}</p></div>)}</div>}
            {tab === "properties" && <div className="mt-8"><SectionError message={sectionErrors.properties} />{property ? <PropertyEditor key={property.id || "new-property"} property={property.id ? property : null} onSaved={async () => { await refresh(); setProperty(null) }} onCancel={() => setProperty(null)} notify={notify} /> : <div className="grid gap-3">{properties.map((item) => <div key={item.id} className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-black/10 bg-white p-4"><div><h3 className="font-semibold">{item.title}</h3><p className="mt-1 text-sm text-gray-500">{item.location} · {item.price}</p></div><div className="flex items-center gap-3"><span className={`rounded-full px-3 py-1 text-xs font-semibold ${item.published ? "bg-emerald-100 text-emerald-700" : "bg-gray-100 text-gray-500"}`}>{item.published ? "Published" : "Draft"}</span><button onClick={() => setProperty(item)} className="rounded-full border px-3 py-2 text-sm font-semibold">Edit</button><button onClick={async () => { if (window.confirm("Delete this property and its gallery?")) { try { await deleteProperty(item.id); setProperties((current) => current.filter((entry) => entry.id !== item.id)) } catch (error) { notify(getCmsErrorMessage(error), true) } } }} className="p-2 text-red-600" aria-label="Delete property"><Trash2 size={17} /></button></div></div>)}{!properties.length && !sectionErrors.properties && <p className="rounded-2xl bg-white p-6 text-gray-500">No properties yet. Add your first home above.</p>}</div>}</div>}
            {tab === "services" && <div className="mt-8"><SectionError message={sectionErrors.services} /><ContentEditor key={`services-${contentRevision}`} table="services" initial={services} notify={notify} fields={[{ key: "title", label: "Service name", required: true }, { key: "description", label: "Description", type: "textarea", required: true }, { key: "image", label: "Image URL" }, { key: "published", label: "Published", type: "checkbox" }, { key: "display_order", label: "Display order", type: "number" }]} /></div>}
            {tab === "testimonials" && <div className="mt-8"><SectionError message={sectionErrors.testimonials} /><ContentEditor key={`testimonials-${contentRevision}`} table="testimonials" initial={testimonials} notify={notify} fields={[{ key: "name", label: "Client name", required: true }, { key: "state", label: "Location" }, { key: "text", label: "Testimonial", type: "textarea", required: true }, { key: "rating", label: "Rating (1-5)", type: "number" }, { key: "published", label: "Published", type: "checkbox" }, { key: "display_order", label: "Display order", type: "number" }]} /></div>}
            {tab === "contacts" && <div className="mt-8 grid gap-8">
                <div><SectionError message={sectionErrors["contact details"]} /><form onSubmit={async (event) => {
                    event.preventDefault()
                    const form = new FormData(event.currentTarget)
                    const values = Object.fromEntries(form)
                    const socialUrls = socialPlatforms.map(({ label, key }) => ({
                        label,
                        url: key === "whatsapp" ? values.whatsapp : values[`social_${key}`],
                    }))
                    try {
                        const query = settings.id ? supabase.from("site_settings").update({ phone: values.phone, whatsapp: values.whatsapp, email: values.email, maps_url: values.maps_url, address: values.address }).eq("id", settings.id) : supabase.from("site_settings").insert({ phone: values.phone, whatsapp: values.whatsapp, email: values.email, maps_url: values.maps_url, address: values.address })
                        const { data, error } = await query.select().single()
                        if (error) throw error
                        const savedLinks = await Promise.all(socialUrls.map(({ label, url }) => saveSocialLink(label, url)))
                        const socialLabels = new Set(socialPlatforms.map(({ label }) => label.toLowerCase()))
                        setLinks([...links.filter((item) => !socialLabels.has(item.label.toLowerCase())), ...savedLinks.flat()])
                        setSettings(data)
                        notify("Contact and social settings saved.")
                    } catch (error) {
                        notify(getCmsErrorMessage(error), true)
                    }
                }} className="rounded-3xl border border-black/10 bg-white p-5 sm:p-7">
                    <p className="eyebrow text-cora-700">Contact details</p><h2 className="mt-1 text-2xl font-semibold">Where people can reach you</h2>
                    <div className="mt-6 grid gap-4 sm:grid-cols-2">
                        <Field label="Phone"><Input name="phone" defaultValue={settings.phone || ""} /></Field>
                        <Field label="WhatsApp"><Input name="whatsapp" placeholder="Enter WhatsApp link..." defaultValue={settings.whatsapp || links.find((item) => item.label.toLowerCase() === "whatsapp")?.url?.replace(/^#$/, "") || ""} /></Field>
                        <Field label="Email"><Input name="email" type="email" defaultValue={settings.email || ""} /></Field>
                        <Field label="Google Maps link"><Input name="maps_url" defaultValue={settings.maps_url || ""} /></Field>
                        <Field label="Office address"><Input name="address" defaultValue={settings.address || ""} /></Field>
                        {socialPlatforms.filter(({ key }) => key !== "whatsapp").map(({ label, key }) => (
                            <Field key={key} label={label}>
                                <Input name={`social_${key}`} placeholder={`Enter ${label} link...`} defaultValue={links.find((item) => item.label.toLowerCase() === label.toLowerCase())?.url?.replace(/^#$/, "") || ""} />
                            </Field>
                        ))}
                    </div>
                    <button className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#14202B] px-5 py-3 font-semibold text-white"><Save size={17} /> Save contact and social links</button>
                </form></div>
                <div><SectionError message={sectionErrors["social links"]} /><h2 className="mb-4 text-2xl font-semibold">Other external links</h2><ContentEditor key={`links-${contentRevision}`} table="social_links" initial={links.filter((item) => !socialPlatforms.some(({ label }) => item.label.toLowerCase() === label.toLowerCase()))} notify={notify} fields={[{ key: "label", label: "Label", required: true }, { key: "url", label: "URL", required: true }, { key: "enabled", label: "Enabled", type: "checkbox" }, { key: "display_order", label: "Display order", type: "number" }]} /></div>
            </div>}
        </div>
    </div>
}

export default function Admin() {
    const [session, setSession] = useState(undefined)
    useEffect(() => { supabase.auth.getSession().then(({ data }) => setSession(data.session)); const { data: listener } = supabase.auth.onAuthStateChange((_event, next) => setSession(next)); return () => listener.subscription.unsubscribe() }, [])
    if (session === undefined) return <main className="flex min-h-screen items-center justify-center text-gray-500">Loading owner studio...</main>
    if (!session) return <AdminLogin />
    return <AdminApp onSignOut={() => supabase.auth.signOut()} />
}
