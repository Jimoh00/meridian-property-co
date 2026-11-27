import { ArrowLeft, ArrowUpRight } from "lucide-react"
import PropertyCard from "../components/custom/PropertyCard"
import Footer from "../sections/Footer"
import { usePublishedProperties } from "../hooks/useCmsContent"
import meridianLogo from "../assets/meridian-logo/logo-navbar-light.svg"

const Properties = () => {
    const { data: properties, loading, error } = usePublishedProperties()
    return (
        <main className="min-h-screen bg-white text-[#14202B]">
            <header className="bg-[#14202B] px-5 text-white sm:px-8 lg:px-[8%]">
                <div className="mx-auto flex items-center justify-between border-b border-white/15 py-5">
                    <a href="/" className="inline-flex items-center gap-3 text-sm font-semibold text-white/75 transition-colors hover:text-cora-300">
                        <span className="inline-flex size-9 items-center justify-center rounded-full border border-white/25">
                            <ArrowLeft size={16} />
                        </span>
                        Back home
                    </a>
                    <a href="/" aria-label="Meridian Property Co. home">
                        <img src={meridianLogo} alt="Meridian Property Co. Real Estate" className="h-auto w-36 sm:w-44" />
                    </a>
                    <a href="/#appointment" className="hidden items-center gap-2 text-sm font-semibold text-cora-300 transition-colors hover:text-cora-200 sm:inline-flex">
                        Book a viewing <ArrowUpRight size={16} />
                    </a>
                </div>
                <div className="py-16 sm:py-20 lg:py-24">
                    <p className="eyebrow text-cora-300">01 / all properties</p>
                    <div className="mt-5 flex flex-col justify-between gap-7 lg:flex-row lg:items-end">
                        <h1 className="max-w-3xl text-5xl font-semibold leading-[0.92] tracking-[-0.08em] sm:text-7xl">
                            Find the place<br />that fits your life.
                        </h1>
                        <p className="max-w-xs text-sm leading-7 text-white/60">
                            Explore available homes, each selected with care and ready for a closer look.
                        </p>
                    </div>
                </div>
            </header>

            <section className="px-3 py-14 lg:px-[8%] lg:py-20">
                <div className="mb-10 flex items-end justify-between border-b border-black/15 pb-5">
                    <p className="text-sm text-gray-500">{loading ? "Loading homes..." : `${properties.length} homes available`}</p>
                    <p className="hidden text-xs uppercase tracking-[0.14em] text-gray-400 sm:block">Updated regularly</p>
                </div>
                {error && <p role="alert" className="mb-6 rounded-xl bg-red-50 p-4 text-sm text-red-800">Unable to load published properties: {error.message || "Please try again later."}</p>}
                {!loading && properties.length ? <PropertyCard cards={properties} /> : !loading && <p className="text-gray-500">No published homes are available yet.</p>}
            </section>

            <Footer />
        </main>
    )
}

export default Properties
