import { Marquee } from "../components/magicui/marquee"
import TestimonialCard from "../components/custom/TestimonialCard"
import { usePublicContent } from "../hooks/useCmsContent"

const fallbackContent = { services: [], testimonials: [], settings: {}, links: [] }

const TestimonialsMarquee = ({ items, reverse = false, className = "" }) => (
    <div
        className={`h-[15rem] min-w-0 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)] sm:h-[29rem] sm:[mask-image:linear-gradient(to_bottom,transparent,black_10%,black_90%,transparent)] ${className}`}
    >
        <Marquee
            vertical
            horizontalOnMobile
            reverse={reverse}
            pauseOnHover
            repeat={2}
            className="h-full p-2 [--duration:32s] [--gap:1rem] sm:flex-col"
        >
            {items.map((testimonial) => (
                <TestimonialCard key={testimonial.name} {...testimonial} />
            ))}
        </Marquee>
    </div>
)

export default function Testimonials() {
    const { data, error } = usePublicContent(fallbackContent)
    const activeTestimonials = data.testimonials
    const testimonialColumns = [
        activeTestimonials.slice(0, Math.ceil(activeTestimonials.length / 3)),
        activeTestimonials.slice(Math.ceil(activeTestimonials.length / 3), Math.ceil(activeTestimonials.length / 3) * 2),
        activeTestimonials.slice(Math.ceil(activeTestimonials.length / 3) * 2),
    ]
    return (
        <section className="bg-gray-100/20 px-3 py-24 lg:px-[8%]">
            <div className="mx-auto max-w-3xl text-center">
                <p className="eyebrow text-gray-600">03 / client stories</p>
                <h1 className="title mt-2">Trusted by the people we serve.</h1>
                <p className="mx-auto mt-3 max-w-xl text-gray-600">
                    Real experiences from people who found a clearer path to their next move.
                </p>
            </div>

            {error && <p role="alert" className="mx-auto mt-8 max-w-3xl rounded-xl bg-red-50 p-4 text-sm text-red-800">Unable to load testimonials: {error.message || "Please try again later."}</p>}
            {activeTestimonials.length ? <div className="mx-auto mt-16 grid max-w-7xl grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
                <TestimonialsMarquee items={testimonialColumns[0]} />
                <TestimonialsMarquee items={testimonialColumns[1]} reverse />
                <TestimonialsMarquee items={testimonialColumns[2]} className="hidden sm:block" />
            </div> : !error && <p className="mt-10 text-center text-gray-500">No client stories are published yet.</p>}
        </section>
    )
}
