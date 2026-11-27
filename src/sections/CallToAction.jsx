import { ArrowUpRight } from "lucide-react"
// import AnimatedGradient from "../components/custom/AnimatedGradient"
import Gradient from "../components/reactbits/Gradient"
import DirectionalButton from "../components/custom/DirectionalButton"

export default function CallToAction() {
    return (
        <section
            id="contact"
            className="relative isolate overflow-hidden bg-white py-5 text-[#14202B] sm:py-7 lg:px-[8vw] lg:py-9"
        >
            <div className="relative overflow-hidden rounded-[1.5rem] bg-[#1A9DD9] px-5 py-18 sm:rounded-[2rem] sm:px-8 lg:py-36">
                {/* <AnimatedGradient /> */}
                <Gradient 
                    color1="#1A9DD9"
                    color2="#3DB9F0"
                    color3="#1A9DD9"
                    timeSpeed={0.35}
                    colorBalance={0.1}
                    warpStrength={1}
                    warpFrequency={5}
                    warpSpeed={2}
                    warpAmplitude={50}
                    blendAngle={0}
                    blendSoftness={0.05}
                    rotationAmount={500}
                    noiseScale={2}
                    grainAmount={0.1}
                    grainScale={2}
                    grainAnimated={false}
                    contrast={1.5}
                    gamma={1}
                    saturation={1}
                    centerX={0}
                    centerY={0}
                    zoom={0.9}
                />

                <div className="relative mx-auto max-w-2xl text-center">
                    <p className="eyebrow text-[#14202B]/90">let&apos;s connect</p>
                    <h2 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
                        Ready to find your next place?
                    </h2>
                    <p className="mx-auto mt-6 max-w-md text-base leading-7 text-[#14202B]/85 sm:text-lg">
                        Let&apos;s make your next move simple.
                    </p>
                    <DirectionalButton
                        href="#appointment"
                        className="mt-9 inline-flex min-h-14 items-center gap-3 rounded-full bg-white px-7 py-4 font-semibold text-[#14202B] shadow-sm transition-transform duration-300 hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                    >
                        <span className="inline-flex items-center gap-3">
                            Book an Appointment
                            <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </span>
                    </DirectionalButton>
                </div>
            </div>
        </section>
    )
}
