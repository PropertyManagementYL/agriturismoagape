import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

const MANIFESTO = `Benvenuti all’Agriturismo Agape, un luogo autentico dove rallentare e riscoprire il piacere della natura. Immerso nella tranquillità della campagna, offre alloggi accoglienti all’interno della nostra azienda agricola a conduzione familiare. Da generazioni accogliamo ogni ospite con calore, trasformando ogni soggiorno in un ricordo speciale.`

export default function Philosophy() {
    const sectionRef = useRef(null)
    const textRef = useRef(null)
    const labelRef = useRef(null)

    useEffect(() => {
        const isMobile = window.innerWidth < 768
        const ctx = gsap.context(() => {
            if (isMobile) {
                gsap.from(sectionRef.current, {
                    scrollTrigger: { trigger: sectionRef.current, start: 'top 92%', once: true },
                    opacity: 0,
                    duration: 0.6,
                    ease: 'power2.out',
                })
                return
            }
            gsap.from(labelRef.current, {
                scrollTrigger: { trigger: sectionRef.current, start: 'top 80%', once: true },
                x: -40,
                opacity: 0,
                duration: 1,
                ease: 'power3.out',
            })
            gsap.from(textRef.current, {
                scrollTrigger: { trigger: sectionRef.current, start: 'top 70%', once: true },
                y: 50,
                opacity: 0,
                duration: 1.2,
                ease: 'power3.out',
                delay: 0.2,
            })
        }, sectionRef)

        return () => ctx.revert()
    }, [])

    return (
        <section
            id="filosofia"
            ref={sectionRef}
            className="w-full bg-oliva text-panna py-20 sm:py-28 md:py-40 px-6"
        >
            <div className="max-w-5xl mx-auto grid md:grid-cols-12 gap-6 md:gap-12 items-start">
                {/* Left column — label */}
                <div ref={labelRef} className="md:col-span-3 flex flex-col gap-4">
                    <span className="font-heading text-xs font-semibold tracking-[0.25em] uppercase text-panna/50">
                        Il Manifesto
                    </span>
                    <div className="w-12 h-px bg-argilla" />
                    <span
                        className="font-display-italic text-argilla leading-tight"
                        style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)' }}
                    >
                        Agape.
                    </span>
                </div>

                {/* Right column — text */}
                <div ref={textRef} className="md:col-span-9">
                    <p
                        className="font-sans leading-relaxed text-panna/80"
                        style={{ fontSize: 'clamp(1rem, 2vw, 1.25rem)' }}
                    >
                        {MANIFESTO}
                    </p>
                </div>
            </div>
        </section>
    )
}
