import { useState } from "react"
import { createRoot } from "react-dom/client"
import "../src/index.css"
import "./experimental.css"
import CoraHeroEditorial from "./CoraHeroEditorial"
import CoraHeroMinimal from "./CoraHeroMinimal"
import CoraHeroImmersive from "./CoraHeroImmersive"

const variations = [
    { id: "editorial", label: "01 / Editorial", Component: CoraHeroEditorial },
    { id: "minimal", label: "02 / Minimal", Component: CoraHeroMinimal },
    { id: "immersive", label: "03 / Immersive", Component: CoraHeroImmersive },
]

export function ExperimentalHome() {
    const initialVariation = new URLSearchParams(window.location.search).get("variation")
    const [activeVariation, setActiveVariation] = useState(
        variations.some(({ id }) => id === initialVariation) ? initialVariation : "editorial",
    )
    const selected = variations.find(({ id }) => id === activeVariation) || variations[0]
    const Hero = selected.Component

    const selectVariation = (id) => {
        setActiveVariation(id)
        window.history.replaceState(null, "", `?variation=${id}`)
        window.scrollTo({ top: 0, behavior: "smooth" })
    }

    return (
        <main className="cora-preview">
            <nav className="preview-switcher" aria-label="Choose a home concept">
                <span className="preview-switcher__label">Meridian Property Co. / Home concepts</span>
                <div className="preview-switcher__links">
                    {variations.map(({ id, label }) => (
                        <button
                            key={id}
                            type="button"
                            aria-pressed={activeVariation === id}
                            onClick={() => selectVariation(id)}
                        >
                            {label}
                        </button>
                    ))}
                </div>
            </nav>
            <Hero />
            <section className="preview-follow-on" aria-label="Preview of the following section">
                <div>
                    <span className="eyebrow">01 / featured properties</span>
                    <h2>Spaces worth coming home to.</h2>
                </div>
                <a href="/#properties">Explore the collection <span aria-hidden="true">↗</span></a>
            </section>
        </main>
    )
}

createRoot(document.getElementById("root")).render(<ExperimentalHome />)
