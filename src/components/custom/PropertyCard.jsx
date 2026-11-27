import MorphSlider from "../reactbits/MorphSlider"
import { BedDouble, Bath, MapPin } from "lucide-react"
import { formatCardPrice } from "../../lib/price"

const PropertyCard = ({
    cards,
}) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
        {cards.map((property, index) => (
            <a
                key={property.id || property.slug || index}
                href={`/properties/${property.slug}`}
                className="group block overflow-hidden rounded-3xl bg-white p-3 shadow-lg shadow-black/10 transition-transform duration-300 hover:-translate-y-1 hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cora-500"
            >
                <MorphSlider 
                    items={property.items}
                    className="aspect-4/3"
                    showControls = {false}
                    loop
                    autoplay={true}
                    autoplayDelay={4}
                />

                <div className="mt-3">
                    <div className="flex items-center justify-between">
                        <p className="font-semibold text-lg [word-spacing:0.075em]">{property.title}</p>
                        <p className="font-semibold text-lg">
                            {formatCardPrice(property.price)}{property.listingType === "rent" && property.freq ? ` / ${property.freq}` : ""}
                        </p>
                    </div>

                    <div className="mt-3 flex flex-wrap items-center gap-2">
                        <span className={`inline-block rounded-full px-2.5 py-1 text-xs font-semibold ${
                            property.listingType === "sale"
                                ? "bg-cora-100 text-cora-700"
                                : "bg-cora-700 text-white"
                        }`}>
                            {String(property.listingType).toLowerCase() === "sale" ? "For Sale" : "For Rent"}
                        </span>
                        <span className="text-xs text-gray-400">{property.posted}</span>
                    </div>

                    <p className="mt-3 flex items-center gap-1.5 text-gray-400">
                        <MapPin size={16} aria-hidden="true" />
                        {property.location}
                    </p>

                    <div className="mt-4 flex items-center gap-4">
                        <div className="flex gap-2 items-center">
                            <p className="flex items-center gap-2 text-gray-400">
                                <BedDouble />
                                Beds:
                            </p>
                            <p>{property.rooms}</p>
                        </div>
                        <div className="flex gap-2 items-center">
                            <p className="flex items-center gap-2 text-gray-400">
                                <Bath />
                                Baths:
                            </p>
                            <p>{property.baths}</p>
                        </div>
                        <div className="flex gap-2 items-center">
                            <p className="flex items-center gap-2 text-gray-400">
                                sqft:
                            </p>
                            <p>{property.sqft}</p>
                        </div>
                        
                    </div>


                </div>
            </a>
        ))}
    </div>
  )
}

export default PropertyCard