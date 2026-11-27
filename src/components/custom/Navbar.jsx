import { ArrowUpRight, Menu, X } from "lucide-react"
import { useEffect, useState } from "react"
import Button from "./Button"
import meridianLogo from "../../assets/meridian-logo/logo-navbar-light.svg"

const links = [
    { number: "01.", label: "Home", href: "#" },
    { number: "02.", label: "Properties", href: "/properties" },
    { number: "03.", label: "About", href: "#about" },
    { number: "04.", label: "Services", href: "#services" },
    { number: "05.", label: "Contact", href: "#contact" },
]

function Navbar({ className = "" }) {
    const [isOpen, setIsOpen] = useState(false)

    useEffect(() => {
        document.body.style.overflow = isOpen ? "hidden" : ""

        return () => {
            document.body.style.overflow = ""
        }
    }, [isOpen])

    const navigateAndClose = (event, href) => {
        event.preventDefault()
        setIsOpen(false)

        window.setTimeout(() => {
            if (href.startsWith("/")) {
                window.location.href = href
                return
            }

            if (href === "#") {
                window.scrollTo({ top: 0, behavior: "smooth" })
                return
            }

            document.querySelector(href)?.scrollIntoView({ behavior: "smooth", block: "start" })
        }, 180)
    }

    return (
        <header className={`relative z-20 flex items-center justify-between border-b border-white py-5 lg:px-[8%] ${className}`}>
            <div className="flex h-15 w-50 items-center">
                <img src={meridianLogo} alt="Meridian Property Co. Real Estate" className="h-auto w-full" />
            </div>

            <nav className="hidden font-semibold text-white lg:block">
                <ul className="flex items-center gap-8">
                    <li><a href="#">Home</a></li>
                    <li><a href="#about">About</a></li>
                    <li><a href="/properties">Properties</a></li>
                    <li><a href="#contact">Contact</a></li>
                </ul>
            </nav>

            <div className="hidden lg:flex">
                <Button link="#contact" cta="Book an appointment" className="text-center" />
            </div>

            <button
                type="button"
                aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
                aria-expanded={isOpen}
                onClick={() => setIsOpen((open) => !open)}
                className="inline-flex size-11 items-center justify-center rounded-full border border-white/40 text-white transition-colors hover:bg-white/10 lg:hidden"
            >
                {isOpen ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>

            <div
                className={`fixed inset-y-0 right-0 z-50 w-0 overflow-hidden bg-[#0F1720] text-white transition-[width] duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] lg:hidden ${
                    isOpen ? "w-full" : ""
                }`}
                aria-hidden={!isOpen}
            >
                <div className="flex min-h-full min-w-[100vw] flex-col px-6 py-5 sm:px-10">
                    <div className="flex items-center justify-between border-b border-white/10 pb-5">
                        <a href="#" onClick={(event) => navigateAndClose(event, "#")} aria-label="Meridian Property Co. home">
                            <img src={meridianLogo} alt="Meridian Property Co. Real Estate" className="h-auto w-44" />
                        </a>
                        <button
                            type="button"
                            aria-label="Close navigation menu"
                            onClick={() => setIsOpen(false)}
                            className="inline-flex size-11 items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:border-cora-400 hover:text-cora-300"
                        >
                            <X className="size-5" />
                        </button>
                    </div>

                    <nav className="flex flex-1 items-center py-12" aria-label="Mobile navigation">
                        <ul className="w-full space-y-7">
                            {links.map((link) => (
                                <li key={link.label}>
                                    <a
                                        href={link.href}
                                        onClick={(event) => navigateAndClose(event, link.href)}
                                        className="group flex items-baseline gap-4"
                                    >
                                        <span className="text-xs font-semibold tracking-wider text-cora-400 transition-colors group-hover:text-cora-200">
                                            {link.number}
                                        </span>
                                        <span className="text-3xl font-semibold tracking-tight text-white/90 transition-transform duration-300 group-hover:translate-x-2 group-hover:text-cora-200 sm:text-4xl">
                                            {link.label}
                                        </span>
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </nav>

                    <a
                        href="#appointment"
                        onClick={(event) => navigateAndClose(event, "#appointment")}
                        className="group mb-2 inline-flex min-h-14 items-center justify-center gap-3 rounded-full bg-cora-700 px-6 py-4 font-semibold text-white transition-colors hover:bg-cora-800"
                    >
                        Book Appointment
                        <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </a>
                </div>
            </div>
        </header>
    )
}

export default Navbar
