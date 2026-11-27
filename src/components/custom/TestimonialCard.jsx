import { Star } from "lucide-react"

const TestimonialCard = ({ name, state, text, rating }) => {
    return (
        <article className="w-[min(82vw,24rem)] rounded-2xl border border-gray-200/80 bg-white p-5 shadow-sm sm:w-full sm:p-6">
            <div className="mb-5 flex items-start justify-between gap-4">
                <div>
                    <p className="font-semibold text-gray-950">{name}</p>
                    <p className="mt-1 text-sm text-gray-500">{state}</p>
                </div>
                <div
                    className="flex shrink-0 items-center gap-1 text-amber-500"
                    aria-label={`${rating} out of 5 stars`}
                    role="img"
                >
                    <Star className="size-4 fill-current" aria-hidden="true" />
                    <span className="text-sm font-semibold text-gray-700">{rating}/5</span>
                </div>
            </div>
            <p className="text-base leading-7 text-gray-700">"{text}"</p>
        </article>
    )
}

export default TestimonialCard
