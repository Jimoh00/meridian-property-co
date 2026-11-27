import { useEffect, useState } from "react"
import { getPublishedProperties, getPublicContent } from "../lib/cms"

export function usePublishedProperties() {
    const [state, setState] = useState({ data: [], loading: true, error: null })
    useEffect(() => {
        let active = true
        getPublishedProperties()
            .then((data) => active && setState({ data, loading: false, error: null }))
            .catch((error) => active && setState({ data: [], loading: false, error }))
        return () => { active = false }
    }, [])
    return state
}

export function usePublicContent(fallback) {
    const [state, setState] = useState({ data: fallback, loading: true, error: null })
    useEffect(() => {
        let active = true
        getPublicContent()
            .then((data) => active && setState({ data: { ...fallback, ...data }, loading: false, error: data.error }))
            .catch((error) => {
                console.error("Unable to load public CMS content.", error)
                active && setState({ data: fallback, loading: false, error })
            })
        return () => { active = false }
    }, [fallback])
    return state
}
