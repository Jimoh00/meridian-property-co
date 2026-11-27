import ServiceCard from "../components/custom/ServiceCard";
import { usePublicContent } from "../hooks/useCmsContent"

const emptyContent = { services: [], testimonials: [], settings: {}, links: [] }

function Services () {
    const { data, error } = usePublicContent(emptyContent)
    const cards = data.services
    return (
        <section id="services" className="px-3 lg:px-[8%] py-24 bg-gray-100/20">
            <div className="flex flex-col lg:flex-row items-end justify-between">
                <div>
                    <p className="eyebrow">02 / what we do</p>
                    <h1 className="title mt-2">
                        Making your next move <br className="hidden lg:inline-flex" />  feel simple.
                    </h1>
                </div>

                <div>
                    <p className="mt-3 lg:w-170 text-gray-600">
                        Whether you're buying, selling or renting,
                        we're here to make the process clear and straightforward.
                        From finding the right property to navigating the details,
                        we provide a personal approach and practical guidance every step 
                        of the way
                    </p>
                </div>
            </div>


            <div className="mt-20 lg:mt-24">
                {error && <p role="alert" className="mb-6 rounded-xl bg-red-50 p-4 text-sm text-red-800">Unable to load services: {error.message || "Please try again later."}</p>}
                {cards.length ? <ServiceCard cards={cards}/> : !error && <p className="text-gray-500">No services are published yet.</p>}
            </div>
        </section>
    )
}

export default Services;