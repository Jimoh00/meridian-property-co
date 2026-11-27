import { MapPin, Phone } from "lucide-react"
import { usePublicContent } from "../hooks/useCmsContent"
import meridianLogo from "../assets/meridian-logo/logo-navbar-light.svg"

const emptyContent = { services: [], testimonials: [], settings: {}, links: [] }

export default function Footer() {
    const { data, error } = usePublicContent(emptyContent)
    const settings = data.settings || {}
    const links = data.links || []
    const link = (label) => {
        const url = links.find((item) => item.label.toLowerCase() === label.toLowerCase())?.url?.trim()
        return url && url !== "#" ? url : null
    }
    const whatsappLink = settings.whatsapp?.trim() || link("Whatsapp")
    const whatsappUrl = whatsappLink
        ? (/^https?:\/\//i.test(whatsappLink) ? whatsappLink : `https://wa.me/${whatsappLink.replace(/\D/g, "")}`)
        : null
    const socialPlatforms = [
        { label: "WhatsApp", url: whatsappUrl },
        { label: "Instagram", url: link("Instagram") },
        { label: "Facebook", url: link("Facebook") },
        { label: "YouTube", url: link("YouTube") },
    ]
    return (
        <footer className="bg-[#0F1720] px-3 py-12 text-white lg:px-[8vw]">
            <div className="flex flex-col lg:flex-row  gap-12 lg:gap-32 items-satrt justify-between ">
                <div>
                    <div className="w-70">
                        <img src={meridianLogo} alt="Meridian Property Co. Real Estate" className="h-auto w-full" />
                    </div>

                    <p className="mt-8 text-white ">
                        Helping you find the right place to call home.
                    </p>


                    {error && <p role="alert" className="mt-8 max-w-sm rounded-xl bg-white/10 p-3 text-sm text-red-200">Unable to load contact information: {error.message || "Please try again later."}</p>}
                    <div className="mt-12 flex flex-col">
                        {settings.address && <div className="inline-flex gap-2 text-white/70">
                            <MapPin />
                            {(settings.maps_url || link("Google Maps"))
                                ? <a href={settings.maps_url || link("Google Maps")}>{settings.address}</a>
                                : <span>{settings.address}</span>}
                        </div>}
                        {settings.phone && <div className="mt-6 inline-flex gap-2 text-white/70">
                            <Phone />
                            <a href={`tel:${settings.phone}`}>{settings.phone}</a>
                        </div>}
                        {settings.email && <a className="mt-4 text-white/70" href={`mailto:${settings.email}`}>{settings.email}</a>}
                    </div>

                </div>


                <div className="flex flex-col lg:flex-row gap-12 lg:gap-24 ">
                    <div>
                        <h2 className="uppercase font-semibold ">quick links</h2>

                        <div className="mt-4 flex flex-col gap-4 text-white/70">
                            <a href="#">Home</a>
                            <a href="/properties">Properties</a>
                            <a href="#serives">Services</a>
                            <a href="#about">About</a>
                        </div>
                    </div>

                    <div>
                        <h2 className="uppercase font-semibold ">connect</h2>
                        <div className="mt-4 flex flex-col gap-4 text-white/70">
                            {socialPlatforms.map(({ label, url }) => url
                                ? <a key={label} href={url} target="_blank" rel="noreferrer">{label}</a>
                                : <span key={label} aria-disabled="true" title="Social link not configured" className="text-white/40">{label}</span>)}
                        </div>
                    </div>

                    {link("Google Maps") && (
                        <div>
                            <h2 className="uppercase font-semibold ">Visit</h2>
                            <div className="mt-4 flex flex-col gap-4 text-white/70">
                                <a href={link("Google Maps")}>Google Maps</a>
                            </div>
                        </div>
                    )}
                </div>
            </div>

            <div className="mt-24 w-full border-t py-6 border-white/70 flex items-center justify-between">
                <p className="text-sm">
                    © 2026 Meridian Property Co. All rights reserved.
                </p>

                <p className="text-sm">
                    Privacy Policy, Ts & Cs
                </p>
            </div>
        </footer>
    )
}
