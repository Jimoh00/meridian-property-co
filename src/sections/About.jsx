import { ArrowUpRight } from "lucide-react"
import { useEffect, useRef, useState } from "react"

const About = () => {
    const sectionRef = useRef(null)
    const [hasEntered, setHasEntered] = useState(
        () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    )

    useEffect(() => {
        const section = sectionRef.current
        if (!section) return undefined

        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            return undefined
        }

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setHasEntered(true)
                    observer.disconnect()
                }
            },
            { threshold: 0.28, rootMargin: "0px 0px -8% 0px" },
        )

        observer.observe(section)
        return () => observer.disconnect()
    }, [])

    return (
        <section
            ref={sectionRef}
            id="about"
            className={`px-3 py-24 transition-[transform,opacity] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] lg:px-[8%] lg:py-32 ${
                hasEntered ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
            }`}
        >
            <div className="flex flex-col items-end justify-between gap-6 lg:flex-row lg:gap-12">
                <div>
                    <p className="eyebrow text-cora-700">about — statement</p>
                    <h1 className="mt-3 max-w-2xl text-4xl font-semibold tracking-[-0.06em] sm:text-5xl lg:text-7xl lg:leading-[0.95]">
                        Personal guidance.
                        <br />
                        Properly considered.
                    </h1>
                </div>
                <p className="max-w-xs text-sm leading-7 text-gray-600">
                    A clear, personal approach to finding the place that fits your life.
                </p>
            </div>

            <div className="mt-14 grid grid-cols-1 gap-3 lg:grid-cols-[1.08fr_0.92fr]">
                <div className="group relative min-h-105 overflow-hidden sm:min-h-135">
                    <img
                        src="/experiments/about/about-exterior.jpg"
                        alt="Contemporary residential property surrounded by trees"
                        className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                    />
                    <span className="absolute bottom-5 left-5 bg-white px-4 py-3 text-[11px] uppercase tracking-[0.08em]">
                        Personal property guidance
                    </span>
                </div>

                <div className="flex flex-col justify-between border-y border-black/15 px-1 py-8 sm:px-8 lg:py-10">
                    <div>
                        <h2 className="max-w-xl text-3xl font-medium tracking-[-0.06em] sm:text-4xl lg:text-5xl lg:leading-[1.02]">
                            Property decisions should feel{" "}
                            <span className="text-cora-700">clear, not complicated.</span>
                        </h2>
                        <p className="mt-7 max-w-md leading-7 text-gray-600">
                            Meridian Property Co. brings a personal approach to buying, selling, renting, and managing property.
                            We listen carefully, understand the details, and stay close to the process so every next
                            step feels considered.
                        </p>
                    </div>

                    <div className="mt-10 grid grid-cols-3 gap-3 border-t border-black/15 pt-5">
                        <div>
                            <strong className="block text-2xl font-medium tracking-[-0.06em]">Personal</strong>
                            <span className="mt-1 block text-[10px] leading-4 text-gray-500">guidance at<br />every step</span>
                        </div>
                        <div>
                            <strong className="block text-2xl font-medium tracking-[-0.06em]">Clear</strong>
                            <span className="mt-1 block text-[10px] leading-4 text-gray-500">advice you can<br />act on</span>
                        </div>
                        <div>
                            <strong className="block text-2xl font-medium tracking-[-0.06em]">Care</strong>
                            <span className="mt-1 block text-[10px] leading-4 text-gray-500">beyond the<br />next move</span>
                        </div>
                    </div>
                </div>
            </div>

            <div className="mt-10 flex flex-col items-start gap-4 sm:flex-row sm:gap-12">
                <a href="#properties" className="inline-flex items-center gap-2 text-base font-semibold text-gray-400 transition-colors hover:text-cora-700">
                    Browse Properties <ArrowUpRight size={17} aria-hidden="true" />
                </a>
                <a href="#appointment" className="inline-flex items-center gap-2 text-base font-semibold text-gray-400 transition-colors hover:text-cora-700">
                    Start a conversation <ArrowUpRight size={17} aria-hidden="true" />
                </a>
            </div>
        </section>
    )
}

export default About