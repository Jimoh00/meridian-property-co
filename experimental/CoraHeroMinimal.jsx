import { ArrowUpRight } from "lucide-react"
import CoraPreviewNav from "./CoraPreviewNav"

export default function CoraHeroMinimal() {
    return (
        <section className="hero-minimal">
            <CoraPreviewNav />
            <div className="hero-minimal__layout">
                <div className="hero-minimal__copy">
                    <p className="eyebrow">Meridian Property Co. / Real estate</p>
                    <h1>Good moves<br />begin with<br /><em>good counsel.</em></h1>
                    <p className="hero-minimal__description">
                        Property advice shaped around you — clear, considered and personal
                        from the very first conversation.
                    </p>
                    <a className="hero-minimal__link" href="/properties">
                        Explore properties <ArrowUpRight size={17} aria-hidden="true" />
                    </a>
                    <span className="hero-minimal__note">Buying · Selling · Renting · Managing</span>
                </div>
                <figure className="hero-minimal__figure">
                    <img
                        src="/experiments/appointment/appointment-interior.jpg"
                        alt="Light-filled living room with warm natural finishes"
                        fetchPriority="high"
                    />
                    <figcaption>
                        <span>Spaces shaped around living</span>
                        <span>01 / Meridian Property Co.</span>
                    </figcaption>
                    <span className="hero-minimal__marker" aria-hidden="true">C</span>
                </figure>
            </div>
            <div className="hero-minimal__footer">
                <span>Personal, by design.</span>
                <a href="/#about">Get to know Meridian Property Co. <span aria-hidden="true">↗</span></a>
            </div>
        </section>
    )
}
