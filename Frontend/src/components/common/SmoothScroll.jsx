import Lenis from 'lenis'
import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router'

const SmoothScroll = () => {
    const { pathname } = useLocation()
    const lenisRef = useRef(null)

    useEffect(() => {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            return undefined
        }

        const lenis = new Lenis({
            duration: 1.1,
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
            smoothWheel: true,
        })
        lenisRef.current = lenis

        let frameId
        const raf = (time) => {
            lenis.raf(time)
            frameId = requestAnimationFrame(raf)
        }
        frameId = requestAnimationFrame(raf)

        return () => {
            cancelAnimationFrame(frameId)
            lenis.destroy()
            lenisRef.current = null
        }
    }, [])

    useEffect(() => {
        if (lenisRef.current) {
            lenisRef.current.scrollTo(0, { immediate: true })
        } else {
            window.scrollTo(0, 0)
        }
    }, [pathname])

    return null
}

export default SmoothScroll
