import { ArrowDown, ArrowUpRight } from "lucide-react"
import Navbar from "../src/components/custom/Navbar"
import CoraPreviewNav from "./CoraPreviewNav"

export default function CoraHeroEditorial({ production = false }) {
    return (
        <section className={`hero-editorial${production ? " hero-editorial--production" : ""}`}>
            <div className="hero-editorial__image">
                <img
                    src="/experiments/about/about-exterior.jpg"
                    alt="A contemporary home set within a leafy landscape"
                    fetchPriority="high"
                />
                <span className="hero-editorial__image-index">A considered point of view / 01</span>
            </div>
            <div className="hero-editorial__shade" aria-hidden="true" />
            <div className="hero-editorial__content">
                {production ? <Navbar /> : <CoraPreviewNav tone="light" />}
                <div className="hero-editorial__copy">
                    <p className="eyebrow">Property, made personal</p>
                    <h1>A place to<br />feel <em>at home.</em></h1>
                    <div className="hero-editorial__bottom">
                        <p>
                            Thoughtful guidance for finding, selling and caring for the places
                            that matter.
                        </p>
                    </div>
                    <a href="/properties" className="hero-editorial__link">
                        View properties <ArrowUpRight size={18} aria-hidden="true" />
                    </a>
                </div>
                <div className="hero-editorial__rail">
                    <span>01 — A more personal move</span>
                    <span>Real estate / Meridian Property Co.</span>
                    <a href="/#properties" aria-label="Continue to featured properties">
                        <ArrowDown size={18} aria-hidden="true" />
                    </a>
                </div>
            </div>
        </section>
    )
}
