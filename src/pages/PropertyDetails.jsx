import { useEffect, useState } from "react"
import {
    ArrowLeft,
    ArrowRight,
    ArrowUpRight,
    Bath,
    BedDouble,
    CarFront,
    Check,
    MapPin,
    Maximize2,
} from "lucide-react"
import Appointment from "../sections/Appointment"
import Footer from "../sections/Footer"
import PropertyCard from "../components/custom/PropertyCard"
import { usePublishedProperties } from "../hooks/useCmsContent"
import { formatDetailPrice } from "../lib/price"
import meridianLogo from "../assets/meridian-logo/logo-navbar-light.svg"

const PropertyDetails = ({ property, error }) => {
    const [activeImage, setActiveImage] = useState(0)
    const { data: publishedProperties } = usePublishedProperties()

    useEffect(() => {
        window.scrollTo({ top: 0, behavior: "instant" })
    }, [property?.slug])

    if (!property) {
        return (
            <main className="flex min-h-screen flex-col items-center justify-center bg-white px-6 text-center text-[#14202B]">
                <p className="eyebrow text-cora-700">Property unavailable</p>
                <h1 className="mt-3 text-4xl font-semibold">We couldn&apos;t find that home.</h1>
                {error && <p role="alert" className="mt-3 max-w-lg text-sm text-red-700">The listing could not be loaded: {error.message || "Please try again later."}</p>}
                <a href="/properties" className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#14202B] px-6 py-4 font-semibold text-white">
                    <ArrowLeft size={18} /> Back to properties
                </a>
            </main>
        )
    }

    const relatedProperties = publishedProperties.filter((item) => item.id !== property.id && item.slug !== property.slug)
    const items = property.items?.length ? property.items : [{ image: "/real-estate-bg.jpg", caption: "Property" }]
    const currentImage = items[activeImage]
    const amenities = property.amenities || []
    const facts = [
        { label: "Bedrooms", value: property.rooms, icon: BedDouble },
        { label: "Bathrooms", value: property.baths, icon: Bath },
        { label: "Floor area", value: `${property.sqft} sqft`, icon: Maximize2 },
        { label: "Parking", value: property.parking, icon: CarFront },
    ]

    const changeImage = (direction) => {
        setActiveImage((current) => (current + direction + items.length) % items.length)
    }

    return (
        <main className="overflow-hidden bg-white text-[#14202B]">
            {error && <p role="alert" className="bg-red-50 px-5 py-3 text-center text-sm text-red-800">The live listing could not be loaded: {error.message || "Please try again later."} Showing saved preview data instead.</p>}
            <section className="bg-[#14202B] text-white">
                <header className="relative z-10 mx-auto flex items-center justify-between border-b border-white/15 px-5 py-5 lg:px-[8%]">
                    <a href="/properties" className="group inline-flex items-center gap-3 text-sm font-semibold text-white/75 transition-colors hover:text-cora-300">
                        <span className="inline-flex size-9 items-center justify-center rounded-full border border-white/25 transition-transform group-hover:-translate-x-1">
                            <ArrowLeft size={16} />
                        </span>
                        All properties
                    </a>
                    <a href="/" aria-label="Meridian Property Co. home">
                        <img src={meridianLogo} alt="Meridian Property Co. Real Estate" className="h-auto w-36 sm:w-44" />
                    </a>
                    <a href="#appointment" className="hidden items-center gap-2 text-sm font-semibold text-cora-300 transition-colors hover:text-cora-200 sm:inline-flex">
                        Book a viewing <ArrowUpRight size={16} />
                    </a>
                </header>

                <div className="mx-auto grid max-w-[1500px] gap-10 px-5 pb-18 pt-10 sm:px-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16 lg:px-[6%] lg:pb-28 lg:pt-16">
                    <div className="property-reveal">
                        <div className="group relative aspect-[0.95] overflow-hidden bg-[#14202B] sm:aspect-[1.1] lg:aspect-[1.08]">
                            <img
                                src={currentImage.image}
                                alt={`${property.title} — ${currentImage.caption}`}
                                className="absolute inset-0 h-full w-full object-cover transition duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.025]"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-[#14202B]/45 via-transparent to-transparent" />
                            <div className="absolute inset-x-5 bottom-5 flex items-end justify-between text-xs text-white/80 sm:inset-x-7 sm:bottom-7">
                                <span className="uppercase tracking-[0.18em]">{currentImage.caption}</span>
                                <span>{String(activeImage + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}</span>
                            </div>
                            <button
                                type="button"
                                aria-label="View larger image"
                                className="absolute right-5 top-5 inline-flex size-10 items-center justify-center rounded-full border border-white/40 bg-black/10 text-white backdrop-blur-sm transition-colors hover:bg-white hover:text-[#14202B]"
                            >
                                <Maximize2 size={16} />
                            </button>
                            <div className="absolute right-5 top-18 flex gap-2 sm:right-7">
                                <button
                                    type="button"
                                    onClick={() => changeImage(-1)}
                                    aria-label="Previous property image"
                                    className="inline-flex size-9 items-center justify-center border border-white/40 bg-black/10 text-white backdrop-blur-sm transition-colors hover:bg-white hover:text-[#14202B]"
                                >
                                    <ArrowLeft size={16} />
                                </button>
                                <button
                                    type="button"
                                    onClick={() => changeImage(1)}
                                    aria-label="Next property image"
                                    className="inline-flex size-9 items-center justify-center border border-white/40 bg-black/10 text-white backdrop-blur-sm transition-colors hover:bg-white hover:text-[#14202B]"
                                >
                                    <ArrowRight size={16} />
                                </button>
                            </div>
                        </div>

                        <div className="mt-3 grid grid-cols-4 gap-2 sm:gap-3">
                            {items.map((item, index) => (
                                <button
                                    type="button"
                                    key={item.caption}
                                    onClick={() => setActiveImage(index)}
                                    aria-label={`Show ${item.caption}`}
                                    className={`group relative aspect-[1.35] overflow-hidden transition-opacity ${activeImage === index ? "opacity-100 ring-2 ring-cora-400 ring-offset-2 ring-offset-[#14202B]" : "opacity-55 hover:opacity-100"}`}
                                >
                                    <img src={item.image} alt="" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="flex flex-col justify-between py-2 lg:py-8">
                        <div>
                            <p className="eyebrow text-cora-300">Property details / {property.type}</p>
                            <h1 className="mt-6 max-w-xl text-[clamp(3.4rem,7vw,7.5rem)] font-semibold leading-[0.88] tracking-[-0.08em]">
                                {property.title}
                            </h1>
                            <p className="mt-8 flex items-center gap-2 text-sm text-white/60">
                                <MapPin size={17} className="text-cora-300" /> {property.location}
                            </p>
                        </div>

                        <div className="mt-14 border-t border-white/20 pt-5">
                            <div className="flex items-end justify-between gap-5">
                                <div>
                                    <p className="text-xs uppercase tracking-[0.16em] text-white/50">Available for {property.listingType}</p>
                                    <p className="mt-2 text-4xl font-medium tracking-[-0.06em] sm:text-5xl">
                                        {formatDetailPrice(property.price)}{property.listingType === "rent" && property.freq ? <span className="text-base text-white/50"> / {property.freq}</span> : null}
                                    </p>
                                </div>
                                <span className="mb-1 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-cora-300">
                                    <span className="size-2 rounded-full bg-cora-400" /> Taking viewings
                                </span>
                            </div>
                            <a href="#appointment" className="mt-7 inline-flex w-full items-center justify-between border border-cora-400 bg-cora-700 px-5 py-4 font-semibold text-white transition-all hover:bg-cora-800 sm:w-auto sm:min-w-64">
                                Arrange a private viewing <ArrowUpRight size={18} />
                            </a>
                        </div>
                    </div>
                </div>
            </section>

            <section className="mx-auto grid max-w-7xl gap-14 px-5 py-20 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24 lg:px-10 lg:py-28">
                <div className="property-reveal">
                    <p className="eyebrow text-cora-700">01 / the brief</p>
                    <h2 className="mt-5 max-w-sm text-4xl font-medium leading-[0.98] tracking-[-0.07em] sm:text-5xl">
                        A place with a point of view.
                    </h2>
                    <p className="mt-7 max-w-sm text-sm leading-7 text-gray-600">
                        {property.description} Every part of this home has been considered for the way life is actually lived.
                    </p>
                </div>

                <div>
                    <div className="grid grid-cols-2 border-y border-black/15 sm:grid-cols-4">
                        {facts.map(({ label, value, icon: Icon }) => (
                            <div key={label} className="border-b border-black/15 px-1 py-5 sm:border-b-0 sm:border-r sm:px-5 sm:last:border-r-0">
                                <Icon size={19} strokeWidth={1.5} className="text-cora-700" />
                                <p className="mt-8 text-[11px] uppercase tracking-[0.12em] text-gray-500">{label}</p>
                                <p className="mt-2 text-sm font-semibold">{value}</p>
                            </div>
                        ))}
                    </div>
                    <div className="mt-14 grid gap-10 sm:grid-cols-2">
                        {amenities.length > 0 && <div>
                            <p className="eyebrow text-gray-500">Why it stands out</p>
                            <ul className="mt-5 space-y-4">
                                {amenities.map((amenity) => (
                                    <li key={amenity} className="flex items-start gap-3 border-b border-black/10 pb-4 text-sm">
                                        <Check size={16} className="mt-0.5 shrink-0 text-cora-700" /> {amenity}
                                    </li>
                                ))}
                            </ul>
                        </div>}
                        <div className="border-t border-black/15 pt-5 sm:border-t-0 sm:border-l sm:pl-8">
                            <p className="eyebrow text-gray-500">At a glance</p>
                            <dl className="mt-5 space-y-4 text-sm">
                                {property.type && <div className="flex justify-between gap-4 border-b border-black/10 pb-4"><dt className="text-gray-500">Property type</dt><dd className="font-semibold text-right">{property.type}</dd></div>}
                                {property.yearBuilt && <div className="flex justify-between gap-4 border-b border-black/10 pb-4"><dt className="text-gray-500">Year built</dt><dd className="font-semibold">{property.yearBuilt}</dd></div>}
                                <div className="flex justify-between gap-4 border-b border-black/10 pb-4"><dt className="text-gray-500">Availability</dt><dd className="font-semibold capitalize">{property.listingType}</dd></div>
                            </dl>
                        </div>
                    </div>
                </div>
            </section>

            <section className="bg-white px-5 py-16 sm:px-8 lg:px-[8%] lg:py-24">
                <div className="mx-auto max-w-7xl">
                    <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
                        <div>
                            <p className="eyebrow text-cora-700">02 / the wider edit</p>
                            <h2 className="mt-3 text-4xl font-medium tracking-[-0.07em] sm:text-5xl">You may also like.</h2>
                        </div>
                        <a href="/#properties" className="inline-flex items-center gap-2 text-sm font-semibold text-gray-500 transition-colors hover:text-cora-700">View all properties <ArrowRight size={16} /></a>
                    </div>
                    <div className="mt-10">
                        {relatedProperties.length > 0 && <PropertyCard cards={relatedProperties} />}
                    </div>
                </div>
            </section>

            <Appointment property={property} />
            <Footer />
        </main>
    )
}

export default PropertyDetails
