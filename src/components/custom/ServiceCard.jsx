import { ArrowUpRight } from "lucide-react"

function ServiceCard({ cards }) {
    return (
        <div className="border-t border-black/15">
            {cards.map((item, index) => (
                <a
                    key={item.title}
                    href="#appointment"
                    className="group grid min-h-40 grid-cols-[40px_minmax(0,1fr)_34px] items-center gap-3 border-b border-black/15 py-6 transition-[padding,background-color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-white sm:grid-cols-[56px_minmax(180px,0.7fr)_minmax(220px,1fr)_220px_34px] sm:gap-5 sm:px-0 sm:hover:px-6"
                >
                    <span className="self-start pt-1 text-xs font-semibold text-cora-700">
                        {String(index + 1).padStart(2, "0")}
                    </span>

                    <h3 className="text-2xl font-medium tracking-[-0.06em] sm:text-4xl">
                        {item.title}
                    </h3>

                    <p className="hidden max-w-70 text-sm leading-6 text-gray-600 sm:block">
                        {item.description}
                    </p>

                    <span className="hidden h-28 overflow-hidden opacity-0 transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0 group-hover:opacity-100 sm:block sm:translate-x-4">
                        <img
                            src={item.image}
                            alt=""
                            className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                        />
                    </span>

                    <ArrowUpRight
                        aria-hidden="true"
                        className="justify-self-end text-cora-700 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                    />
                </a>
            ))}
        </div>
    )
}

export default ServiceCard