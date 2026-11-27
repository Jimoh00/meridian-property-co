import { ArrowDown, ArrowUpRight } from "lucide-react"
import CoraPreviewNav from "./CoraPreviewNav"

const scenes = [
    {
        src: "/experiments/about/about-architecture.jpg",
        alt: "Quietly detailed architectural interior",
        className: "hero-immersive__scene hero-immersive__scene--wide",
        caption: "Room to arrive",
    },
    {
        src: "/experiments/appointment/appointment-exterior.jpg",
        alt: "Modern home framed by mature trees",
        className: "hero-immersive__scene hero-immersive__scene--tall",
        caption: "A thoughtful setting",
    },
    {
        src: "/experiments/appointment/appointment-interior.jpg",
        alt: "Warm, inviting residential living room",
        className: "hero-immersive__scene hero-immersive__scene--small",
        caption: "Made for living",
    },
]

export default function CoraHeroImmersive() {
    return (
        <section className="hero-immersive">
            <CoraPreviewNav tone="light" />
            <div className="hero-immersive__layout">
                <div className="hero-immersive__copy">
                    <p className="eyebrow">Meridian Property Co. / Find your next chapter</p>
                    <h1>Life happens<br />in the spaces<br /><em>we choose.</em></h1>
                    <div className="hero-immersive__actions">
                        <a href="/properties">
                            Explore properties <ArrowUpRight size={17} aria-hidden="true" />
                        </a>
                        <span>Personal guidance, at every step.</span>
                    </div>
                </div>
                <div className="hero-immersive__gallery" aria-label="A glimpse of places to call home">
                    {scenes.map((scene, index) => (
                        <figure className={scene.className} key={scene.src} style={{ "--scene-index": index }}>
                            <img src={scene.src} alt={scene.alt} loading="lazy" />
                            <figcaption>{scene.caption}</figcaption>
                        </figure>
                    ))}
                    <div className="hero-immersive__stamp" aria-hidden="true">
                        <span>Good places</span>
                        <span>good lives</span>
                    </div>
                </div>
            </div>
            <div className="hero-immersive__footer">
                <span>Real estate, with a human point of view.</span>
                <a href="/#properties" aria-label="Continue to featured properties">
                    Scroll to discover <ArrowDown size={16} aria-hidden="true" />
                </a>
            </div>
        </section>
    )
}
