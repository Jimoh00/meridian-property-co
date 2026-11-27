import { useEffect, useRef, useState } from "react"

const collapsedClipPaths = {
    left: "inset(0 100% 0 0)",
    right: "inset(0 0 0 100%)",
    top: "inset(0 0 100% 0)",
    bottom: "inset(100% 0 0 0)",
}

function getClosestEdge(event) {
    const rect = event.currentTarget.getBoundingClientRect()
    const distances = {
        left: event.clientX - rect.left,
        right: rect.right - event.clientX,
        top: event.clientY - rect.top,
        bottom: rect.bottom - event.clientY,
    }

    return Object.entries(distances).sort(([, first], [, second]) => first - second)[0][0]
}

export default function DirectionalButton({
    children,
    href,
    type = "button",
    variant = "filled",
    className = "",
    onClick,
}) {
    const [clipPath, setClipPath] = useState(collapsedClipPaths.left)
    const frameRef = useRef(null)

    useEffect(() => () => {
        if (frameRef.current) cancelAnimationFrame(frameRef.current)
    }, [])

    const handleEnter = (event) => {
        const edge = getClosestEdge(event)
        setClipPath(collapsedClipPaths[edge])

        frameRef.current = requestAnimationFrame(() => {
            setClipPath("inset(0)")
        })
    }

    const handleLeave = (event) => {
        const edge = getClosestEdge(event)
        setClipPath(collapsedClipPaths[edge])
    }

    const Component = href ? "a" : "button"
    const fillClass = variant === "outline" ? "bg-white" : "bg-cora-700"

    return (
        <Component
            href={href}
            type={href ? undefined : type}
            onClick={onClick}
            onMouseEnter={handleEnter}
            onMouseLeave={handleLeave}
            className={`group relative isolate overflow-hidden ${className}`}
        >
            <span
                aria-hidden="true"
                className={`pointer-events-none absolute inset-0 z-0 transition-[clip-path] duration-400 ease-out ${fillClass}`}
                style={{ clipPath }}
            />
            <span
                className={`relative z-10 transition-colors duration-300 ${
                    variant === "outline"
                        ? "text-white group-hover:text-black"
                        : variant === "accent"
                            ? "text-white"
                            : "text-black group-hover:text-white"
                }`}
            >
                {children}
            </span>
        </Component>
    )
}
