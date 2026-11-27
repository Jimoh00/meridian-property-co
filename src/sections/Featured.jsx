import PropertyCard from "../components/custom/PropertyCard"
import { ArrowRight } from "lucide-react"
import { usePublishedProperties } from "../hooks/useCmsContent"

const Featured = () => {
  const { data: properties, loading, error } = usePublishedProperties()
  return (
    <section id="properties" className="lg:px-[8%] px-3 py-12">
        <div>
            <p className="eyebrow text-gray-700">01 / featured properties</p>
            <h1 className="title mt-1">Spaces worth coming home to.</h1>
        </div>

        <div className="mt-12 pb-24">
            {loading ? <p className="text-gray-500">Loading featured homes...</p> : error ? <p role="alert" className="rounded-xl bg-red-50 p-4 text-sm text-red-800">Unable to load published properties: {error.message || "Please try again later."}</p> : properties.length ? <PropertyCard cards={properties.filter((property) => property.featured).slice(0, 3).length ? properties.filter((property) => property.featured).slice(0, 3) : properties.slice(0, 3)} /> : <p className="text-gray-500">New homes will appear here soon.</p>}
        </div>


        <div className="flex justify-center text-lg">
            <a href="/properties" className="inline-flex items-center gap-2 text-cora-700 underline underline-offset-2">
                More Properties
                <ArrowRight size={18} aria-hidden="true" />
            </a>
        </div>
    </section>
  )
}

export default Featured