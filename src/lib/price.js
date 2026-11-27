const numericPricePattern = /^\s*(?:₦|N|NGN)?\s*([\d,]+(?:\.\d+)?)\s*$/i

const parseNumericPrice = (value) => {
    const match = String(value ?? "").match(numericPricePattern)
    if (!match) return null
    const number = Number(match[1].replace(/,/g, ""))
    return Number.isFinite(number) ? number : null
}

const trimDecimal = (value) => value.toFixed(2).replace(/\.?0+$/, "")

export function formatPropertyPrice(value, compact = false) {
    const numericValue = parseNumericPrice(value)
    if (numericValue === null) return String(value ?? "")

    if (compact) {
        if (numericValue >= 1_000_000) return `₦${trimDecimal(numericValue / 1_000_000)}m`
        if (numericValue >= 1_000) return `₦${trimDecimal(numericValue / 1_000)}k`
    }

    return `₦${numericValue.toLocaleString("en-NG", { maximumFractionDigits: 2 })}`
}

export const formatCardPrice = (value) => formatPropertyPrice(value, true)
export const formatDetailPrice = (value) => formatPropertyPrice(value)
