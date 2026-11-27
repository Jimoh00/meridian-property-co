import { ArrowUpRight } from "lucide-react"
import { useState } from "react"

const Appointment = ({ property }) => {
    const [submissionState, setSubmissionState] = useState("idle")
    const [contactMethod, setContactMethod] = useState("")

    const handleSubmit = async (event) => {
        event.preventDefault()
        const form = event.currentTarget
        setSubmissionState("submitting")

        try {
            const response = await fetch(form.action, {
                method: "POST",
                body: new FormData(form),
                headers: { Accept: "application/json" },
            })

            if (!response.ok) {
                throw new Error("Formspree rejected the appointment request.")
            }

            form.reset()
            const message = form.elements.namedItem("message")
            if (message) message.value = ""
            setContactMethod("")
            setSubmissionState("success")
        } catch (error) {
            console.error("Unable to submit appointment request.", error)
            setSubmissionState("error")
        }
    }

    return (
        <section id="appointment" className="bg-white px-3 py-24 lg:px-[8%] lg:py-32">
            <div className="flex flex-col items-end justify-between gap-6 lg:flex-row lg:gap-12">
                <div>
                    <p className="eyebrow text-cora-700">appointment — studio</p>
                    <h1 className="mt-3 max-w-2xl text-4xl font-semibold tracking-[-0.06em] sm:text-5xl lg:text-7xl lg:leading-[0.95]">
                        A warm welcome,
                        <br />
                        with room to talk.
                    </h1>
                </div>
                <p className="max-w-xs text-sm leading-7 text-gray-600">
                    Bring us your questions. We&apos;ll bring a clearer way forward.
                </p>
            </div>

            <div className="mt-14 grid min-h-150 grid-cols-1 lg:grid-cols-[0.9fr_1.1fr]">
                <div className="group relative min-h-90 overflow-hidden lg:min-h-150">
                    <img
                        src="/experiments/appointment/appointment-interior.jpg"
                        alt="Warm, modern residential living room"
                        className="absolute inset-0 h-full w-full object-cover brightness-75 transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                    />
                    <div className="absolute inset-x-6 bottom-7 text-white sm:inset-x-8 sm:bottom-9">
                        <strong className="block max-w-sm text-2xl font-medium tracking-[-0.06em] sm:text-3xl sm:leading-tight">
                            Bring us your questions. We&apos;ll bring a clearer way forward.
                        </strong>
                        <span className="mt-4 block text-xs text-white/75">
                            Appointments available in person or by phone.
                        </span>
                    </div>
                </div>

                <form
                    action="https://formspree.io/f/xaenawea"
                    method="POST"
                    onSubmit={handleSubmit}
                    className="border border-black/15 p-6 sm:p-10 lg:border-l-0 lg:p-14"
                >
                    <h2 className="text-2xl font-medium tracking-[-0.06em] sm:text-3xl">
                        Book an appointment
                    </h2>
                    {property && (
                        <>
                            <input type="hidden" name="property" value={property.title} />
                            <input type="hidden" name="property_location" value={property.location} />
                        </>
                    )}
                    {property && (
                        <p className="mt-3 border-l-2 border-cora-500 pl-3 text-sm text-gray-600">
                            You&apos;re enquiring about <strong>{property.title}</strong> at {property.location}.
                        </p>
                    )}

                    <div className="mt-9 grid grid-cols-1 gap-x-6 gap-y-6 sm:grid-cols-2">
                        <div>
                            <label htmlFor="appointment-name" className="text-xs font-semibold">Full name</label>
                            <input id="appointment-name" name="name" type="text" autoComplete="name" placeholder="Your full name" required className="mt-1 w-full border-0 border-b border-black/15 bg-transparent px-0 py-3 text-sm outline-none transition-colors placeholder:text-gray-400 focus:border-cora-500" />
                        </div>
                        <div>
                            <label htmlFor="appointment-email" className="text-xs font-semibold">Email address</label>
                            <input id="appointment-email" name="email" type="email" autoComplete="email" placeholder="you@example.com" required={contactMethod === "email"} className="mt-1 w-full border-0 border-b border-black/15 bg-transparent px-0 py-3 text-sm outline-none transition-colors placeholder:text-gray-400 focus:border-cora-500" />
                        </div>
                        <div>
                            <label htmlFor="appointment-interest" className="text-xs font-semibold">I&apos;m interested in</label>
                            <select id="appointment-interest" name="interest" required className="mt-1 w-full border-0 border-b border-black/15 bg-transparent px-0 py-3 text-sm outline-none focus:border-cora-500">
                                <option>Buying a property</option>
                                <option>Selling a property</option>
                                <option>Finding a rental</option>
                                <option>Property management</option>
                            </select>
                        </div>
                        <div>
                            <label htmlFor="appointment-phone" className="text-xs font-semibold">Phone number</label>
                            <input id="appointment-phone" name="phone" type="tel" autoComplete="tel" placeholder="+234" required={contactMethod === "whatsapp" || contactMethod === "phone"} className="mt-1 w-full border-0 border-b border-black/15 bg-transparent px-0 py-3 text-sm outline-none transition-colors placeholder:text-gray-400 focus:border-cora-500" />
                        </div>
                        <div className="sm:col-span-2">
                            <label htmlFor="appointment-contact-method" className="text-xs font-semibold">How should we get back to you?</label>
                            <select
                                id="appointment-contact-method"
                                name="contact_method"
                                value={contactMethod}
                                onChange={(event) => setContactMethod(event.target.value)}
                                required
                                className="mt-1 w-full border-0 border-b border-black/15 bg-transparent px-0 py-3 text-sm outline-none focus:border-cora-500"
                            >
                                <option value="">Choose a contact method</option>
                                <option value="whatsapp">WhatsApp</option>
                                <option value="email">Email</option>
                                <option value="phone">Phone call</option>
                            </select>
                        </div>
                        <div className="sm:col-span-2">
                            <label htmlFor="appointment-message" className="text-xs font-semibold">How can we help?</label>
                            <textarea id="appointment-message" name="message" rows="3" defaultValue={property ? `I would like to arrange a viewing for ${property.title}.` : ""} placeholder="Tell us a little about your next move" className="mt-1 w-full resize-none border-0 border-b border-black/15 bg-transparent px-0 py-3 text-sm outline-none transition-colors placeholder:text-gray-400 focus:border-cora-500" />
                        </div>
                    </div>

                    <div className="mt-9 flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-center">
                        <p className="max-w-xs text-xs leading-5 text-gray-500">
                            We&apos;ll get back to you to confirm a time that works.
                        </p>
                        <button type="submit" disabled={submissionState === "submitting"} className="inline-flex items-center gap-2 rounded-full bg-cora-700 px-6 py-4 font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-cora-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cora-500">
                            {submissionState === "submitting" ? "Sending..." : "Request a time"}
                            {submissionState !== "submitting" && <ArrowUpRight size={16} aria-hidden="true" />}
                        </button>
                    </div>
                    {submissionState === "success" && (
                        <p role="status" className="mt-5 text-sm text-green-700">
                            Your appointment request was sent successfully.
                        </p>
                    )}
                    {submissionState === "error" && (
                        <p role="alert" className="mt-5 text-sm text-red-700">
                            We couldn&apos;t send your request. Please try again.
                        </p>
                    )}
                </form>
            </div>
        </section>
    )
}

export default Appointment
