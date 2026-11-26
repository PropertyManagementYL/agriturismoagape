import { useEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Hero from '../components/Hero'
import Philosophy from '../components/Philosophy'
import Values from '../components/Values'
import Agricoltura from '../components/Agricoltura'
import Apartments from '../components/Apartments'
import Experiences from '../components/Experiences'

export default function HomePage() {
    useEffect(() => {
        // Un solo refresh dopo il primo paint, evita refresh multipli che causano jank
        const timer = setTimeout(() => ScrollTrigger.refresh(), 400)
        return () => {
            clearTimeout(timer)
            ScrollTrigger.getAll().forEach((st) => st.kill())
        }
    }, [])

    return (
        <main>
            <Hero />
            <Philosophy />
            <Values />
            <Agricoltura />
            <Apartments />
            <Experiences />
        </main>
    )
}
