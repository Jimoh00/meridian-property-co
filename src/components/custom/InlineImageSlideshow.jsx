import { useEffect, useRef, useState } from "react"

const InlineImageSlideshow = ({ images, alt = "" }) => {
    const [currentIndex, setCurrentIndex] = useState(0)
    const [previousIndex, setPreviousIndex] = useState(0)
    const [isTransitioning, setIsTransitioning] = useState(false)
    const currentIndexRef = useRef(0)

    useEffect(() => {
        if (images.length < 2) {
            return undefined
        }

        const interval = window.setInterval(() => {
            const nextIndex = (currentIndexRef.current + 1) % images.length
            setPreviousIndex(currentIndexRef.current)
            currentIndexRef.current = nextIndex
            setCurrentIndex(nextIndex)
            setIsTransitioning(true)
            window.requestAnimationFrame(() => setIsTransitioning(false))
        }, 3000)

        return () => window.clearInterval(interval)
    }, [images.length])

    if (!images.length) {
        return null
    }

    return (
        <span
            className="relative mx-1 inline-block h-[0.8em] w-[1.55em] translate-y-[0.08em] overflow-hidden rounded-[0.2em] align-middle sm:mx-2 sm:w-[1.7em]"
            role={alt ? "img" : undefined}
            aria-label={alt || undefined}
        >
            <img
                src={images[previousIndex]}
                alt=""
                className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ease-out ${isTransitioning ? "opacity-100" : "opacity-0"}`}
            />
            <img
                src={images[currentIndex]}
                alt=""
                className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ease-out ${isTransitioning ? "opacity-0" : "opacity-100"}`}
            />
        </span>
    )
}

export default InlineImageSlideshow
