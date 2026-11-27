import { ArrowUpRight } from "lucide-react"
import darkLogo from "../src/assets/meridian-logo/logo-navbar-dark.svg"
import lightLogo from "../src/assets/meridian-logo/logo-navbar-light.svg"

export default function CoraPreviewNav({ tone = "dark" }) {
    const logo = tone === "light" ? lightLogo : darkLogo

    return (
        <header className={`cora-preview-nav cora-preview-nav--${tone}`}>
            <a href="/" aria-label="Meridian Property Co. home">
                <img src={logo} alt="Meridian Property Co. Real Estate" />
            </a>
            <nav aria-label="Main navigation">
                <a href="/#about">About</a>
                <a href="/#services">Services</a>
                <a href="/properties">Properties</a>
            </nav>
            <a className="cora-preview-nav__cta" href="/#contact">
                Let&apos;s talk <ArrowUpRight size={16} aria-hidden="true" />
            </a>
        </header>
    )
}
