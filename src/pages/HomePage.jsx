import { useEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Hero from '../components/Hero'
import Philosophy from '../components/Philosophy'
import Values from '../components/Values'
import Apartments from '../components/Apartments'
import Experiences from '../components/Experiences'

export default function HomePage() {
    useEffect(() => {
        const timers = [
            setTimeout(() => ScrollTrigger.refresh(), 200),
            setTimeout(() => ScrollTrigger.refresh(), 800),
        ]
        const onLoad = () => ScrollTrigger.refresh()
        if (document.readyState === 'complete') {
            ScrollTrigger.refresh()
        } else {
            window.addEventListener('load', onLoad)
        }
        return () => {
            timers.forEach(clearTimeout)
            window.removeEventListener('load', onLoad)
            ScrollTrigger.getAll().forEach((st) => st.kill())
        }
    }, [])

    return (
        <main>
            <Hero />
            <Philosophy />
            <Values />
            <Apartments />
            <Experiences />
        </main>
    )
}
