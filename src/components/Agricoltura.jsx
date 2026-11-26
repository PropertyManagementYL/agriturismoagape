import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import caprette from '../assets/sito/chi-siamo/01-le-caprette.jpg'
import cavallo from '../assets/sito/chi-siamo/02-cavallo.jpg'
import cascatella from '../assets/sito/home/06-cascatella-al-torrente.jpg'

const INTRO = `L'Agape è prima di tutto un'azienda agricola a conduzione familiare. Coltiviamo la terra con rispetto, curiamo gli animali con pazienza e trasformiamo i frutti del nostro lavoro in prodotti genuini: olio, miele, confetture e ortaggi di stagione. Passeggiare fra i nostri campi, incontrare le caprette e i cavalli dei vicini, ascoltare il torrente nella valle — ogni gesto è parte di un'esperienza agricola vera, a chilometro zero e a tempo lento.`

const PILLARS = [
    {
        title: 'Campi e orto',
        text: 'Coltiviamo ortaggi di stagione, olivi e piante aromatiche con metodi rispettosi della terra.',
    },
    {
        title: 'Animali della fattoria',
        text: 'Le caprette, le galline e i cavalli dei vicini raccontano un rapporto quotidiano con la natura.',
    },
    {
        title: 'Km zero e stagionalità',
        text: 'Quello che nasce qui finisce in tavola qui: ogni stagione porta sapori e ritmi diversi.',
    },
]

export default function Agricoltura() {
    const sectionRef = useRef(null)
    const labelRef = useRef(null)
    const textRef = useRef(null)
    const gridRef = useRef(null)
    const pillarsRef = useRef(null)

    useEffect(() => {
        const isMobile = window.innerWidth < 768
        const ctx = gsap.context(() => {
            // Su mobile semplifica: una sola opacity-only animation sull'intera sezione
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
                scrollTrigger: { trigger: sectionRef.current, start: 'top 85%', once: true },
                x: -40,
                opacity: 0,
                duration: 1,
                ease: 'power3.out',
            })
            gsap.from(textRef.current, {
                scrollTrigger: { trigger: sectionRef.current, start: 'top 75%', once: true },
                y: 40,
                opacity: 0,
                duration: 1.1,
                ease: 'power3.out',
                delay: 0.15,
            })
            gsap.from(gridRef.current?.children || [], {
                scrollTrigger: { trigger: gridRef.current, start: 'top 85%', once: true },
                y: 50,
                opacity: 0,
                duration: 1,
                ease: 'power3.out',
                stagger: 0.15,
            })
            gsap.from(pillarsRef.current?.children || [], {
                scrollTrigger: { trigger: pillarsRef.current, start: 'top 88%', once: true },
                y: 30,
                opacity: 0,
                duration: 0.8,
                ease: 'power3.out',
                stagger: 0.12,
            })
        }, sectionRef)

        return () => ctx.revert()
    }, [])

    return (
        <section
            id="agricoltura"
            ref={sectionRef}
            className="w-full bg-panna text-corteccia py-24 md:py-32 px-6"
        >
            <div className="max-w-6xl mx-auto">
                {/* Header */}
                <div ref={labelRef} className="flex items-center gap-4 mb-4">
                    <div className="w-10 h-px bg-oliva" />
                    <span className="font-heading text-xs font-semibold tracking-[0.25em] uppercase text-corteccia/50">
                        La Nostra Terra
                    </span>
                </div>
                <h2
                    className="font-heading font-bold text-corteccia leading-none tracking-tight mb-8"
                    style={{ fontSize: 'clamp(2.2rem, 5vw, 4.5rem)' }}
                >
                    L'
                    <span className="font-display-italic font-normal text-oliva">
                        Agricoltura
                    </span>
                </h2>

                {/* Intro text */}
                <p
                    ref={textRef}
                    className="font-sans leading-relaxed text-corteccia/75 max-w-3xl mb-16"
                    style={{ fontSize: 'clamp(1rem, 1.6vw, 1.2rem)' }}
                >
                    {INTRO}
                </p>

                {/* Image grid */}
                <div
                    ref={gridRef}
                    className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-16"
                >
                    <div className="relative overflow-hidden rounded-2xl aspect-[4/5] md:aspect-[3/4]">
                        <img
                            src={caprette}
                            alt="Le caprette dell'Agriturismo Agape"
                            className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-700"
                            loading="lazy"
                        />
                    </div>
                    <div className="relative overflow-hidden rounded-2xl aspect-[4/5] md:aspect-[3/4]">
                        <img
                            src={cavallo}
                            alt="Il cavallo della fattoria"
                            className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-700"
                            loading="lazy"
                        />
                    </div>
                    <div className="relative overflow-hidden rounded-2xl aspect-[4/5] md:aspect-[3/4]">
                        <img
                            src={cascatella}
                            alt="Cascatella al torrente nella valle"
                            className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-700"
                            loading="lazy"
                        />
                    </div>
                </div>

                {/* Pillars */}
                <div
                    ref={pillarsRef}
                    className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10"
                >
                    {PILLARS.map((p) => (
                        <div key={p.title} className="flex flex-col gap-3">
                            <span className="font-heading text-xs font-semibold tracking-[0.2em] uppercase text-oliva">
                                {p.title}
                            </span>
                            <div className="w-8 h-px bg-argilla" />
                            <p className="font-sans text-sm text-corteccia/70 leading-relaxed">
                                {p.text}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
