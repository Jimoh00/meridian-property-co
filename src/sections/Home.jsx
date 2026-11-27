import { ArrowDown, ArrowUpRight } from "lucide-react"
import Button from "../components/custom/Button"
import Navbar from "../components/custom/Navbar"

function Home() {
    return (
        <section className="relative min-h-[min(820px,84svh)] min-[761px]:min-h-[min(790px,88vh)] overflow-hidden bg-[#0f1720] text-white">
            <div className="absolute inset-0">
                <img
                    src="/experiments/about/about-exterior.jpg"
                    alt="A contemporary home set within a leafy landscape"
                    fetchPriority="high"
                    className="size-full object-cover object-[center_48%] max-[760px]:object-[58%_center]"
                />
                <span className="absolute right-[clamp(18px,4vw,56px)] top-1/2 [writing-mode:vertical-rl] text-[10px] uppercase tracking-[0.16em] text-white/70 max-[380px]:hidden">
                    A considered point of view / 01
                </span>
            </div>
            <div
                className="absolute inset-0 bg-gradient-to-r from-[#0f1720]/90 via-[#0f1720]/60 to-[#0f1720]/10 max-[760px]:from-[#0f1720]/75 max-[760px]:via-[#0f1720]/25"
                aria-hidden="true"
            />
            <div
                className="absolute inset-0 bg-gradient-to-t from-[#0f1720]/70 to-transparent max-[760px]:from-[#0f1720]/90 max-[760px]:via-[#0f1720]/10"
                aria-hidden="true"
            />
            <div className="absolute inset-0 flex flex-col justify-between px-3 pb-[26px] max-[760px]:pb-[18px] lg:px-[8%]">
                <Navbar className="lg:!px-0 [word-spacing:0.075em]" />
                <div className="w-full max-w-[760px] py-[52px] sm:py-[46px] max-[760px]:py-[30px]">
                    <p className="eyebrow text-[#3db9f0]">Property, made personal</p>
                    <h1 className="mt-5 text-[clamp(54px,15vw,88px)] font-semibold leading-[0.88] tracking-[-0.085em] [word-spacing:0.075em] min-[761px]:text-[clamp(58px,8.4vw,118px)]">
                        A place to<br />feel <em className="not-italic text-[#3db9f0]">at home.</em>
                    </h1>
                    <p className="mt-[22px] max-w-[360px] text-sm leading-[1.8] text-white/80 min-[761px]:mt-8">
                        Thoughtful guidance for finding, selling and caring for the places
                        that matter.
                    </p>
                    <Button
                        link="/properties"
                        cta={(
                            <span className="inline-flex items-center gap-3">
                                View properties
                                <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                            </span>
                        )}
                        className="mt-6 inline-flex min-h-12 items-center justify-center text-sm shadow-sm transition-transform duration-300 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:mt-8"
                    />
                </div>
                <div className="flex items-center justify-between gap-[18px] border-t border-white/30 pt-4 text-[10px] uppercase tracking-[0.1em] text-white/70 max-[760px]:text-[8px] max-[760px]:tracking-[0.06em]">
                    <span className="max-[380px]:max-w-[205px]">01 — A more personal move</span>
                    <span className="max-[760px]:hidden">Real estate / Meridian Property Co.</span>
                    <a
                        href="#properties"
                        aria-label="Continue to featured properties"
                        className="grid size-[38px] shrink-0 place-items-center rounded-full border border-white/45 text-[#3db9f0] transition-colors hover:bg-white/10 motion-reduce:transition-none"
                    >
                        <ArrowDown size={18} aria-hidden="true" />
                    </a>
                </div>
            </div>
        </section>
    )
}

export default Home
