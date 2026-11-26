import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

import silenceImg from '../assets/sito/optimized/09-tramonto-dalla-terrazza.jpg'
import authenticityImg from '../assets/sito/optimized/02-entrata-agriturismo.jpg'
import natureImg from '../assets/sito/optimized/08-sentiero-nella-valle.jpg'

const VALUES = [
    {
        num: '01',
        title: 'Silenzio',
        body: 'Crediamo nel potere rigenerante del silenzio. Qui il rumore del mondo resta fuori, e il tempo trova il suo ritmo naturale.',
        image: silenceImg,
        tag: 'Quiete & Rigenerazione',
    },
    {
        num: '02',
        title: 'Autenticità',
        body: 'Ogni pietra, ogni trave racconta una storia vera. Niente artifici, solo sostanza — un luogo che esiste da prima del turismo.',
        image: authenticityImg,
        tag: 'Carattere & Storia',
    },
    {
        num: '03',
        title: 'Natura',
        body: 'Siamo ospiti del bosco, non il contrario. La natura è la nostra guida: stagioni, luce, colori — ogni giorno diverso.',
        image: natureImg,
        tag: 'Ecosistema & Vita',
    },
]

function ValueCard({ v, index }) {
    const cardRef = useRef(null)

    useEffect(() => {
        const isMobile = window.innerWidth < 768
        const ctx = gsap.context(() => {
            gsap.from(cardRef.current, {
                scrollTrigger: {
                    trigger: cardRef.current,
                    start: 'top 92%',
                    once: true,
                },
                y: isMobile ? 0 : 60,
                opacity: 0,
                duration: isMobile ? 0.5 : 1,
                delay: isMobile ? 0 : index * 0.15,
                ease: 'power2.out',
            })
        }, cardRef)

        return () => ctx.revert()
    }, [index])

    return (
        <article
            ref={cardRef}
            className="group relative overflow-hidden rounded-3xl shadow-md hover:shadow-2xl transition-shadow duration-700 bg-white"
        >
            {/* Image area */}
            <div className="relative aspect-[4/5] overflow-hidden">
                <img
                    src={v.image}
                    alt={v.title}
                    className="w-full h-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.06]"
                    loading="lazy"
                />
                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-corteccia/90 via-corteccia/30 to-transparent" />

                {/* Num in alto */}
                <span
                    className="absolute top-6 left-6 font-display-italic text-panna/85 leading-none select-none"
                    style={{ fontSize: 'clamp(2.8rem, 4vw, 4rem)' }}
                >
                    {v.num}
                </span>

                {/* Titolo in basso sulla foto */}
                <div className="absolute left-6 right-6 bottom-6">
                    <span className="block font-heading text-[10px] font-semibold tracking-[0.3em] uppercase text-argilla mb-2">
                        {v.tag}
                    </span>
                    <h3
                        className="font-display-italic text-panna leading-none"
                        style={{ fontSize: 'clamp(2.2rem, 3.2vw, 3.2rem)' }}
                    >
                        {v.title}
                    </h3>
                </div>
            </div>

            {/* Body text */}
            <div className="p-7 md:p-8">
                <p className="font-sans text-corteccia/70 text-sm md:text-base leading-relaxed">
                    {v.body}
                </p>
            </div>
        </article>
    )
}

export default function Values() {
    const sectionRef = useRef(null)
    const headerRef = useRef(null)

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from(headerRef.current, {
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: 'top 82%',
                    once: true,
                },
                y: 30,
                opacity: 0,
                duration: 1,
                ease: 'power3.out',
            })
        }, sectionRef)

        return () => ctx.revert()
    }, [])

    return (
        <section ref={sectionRef} className="w-full bg-panna py-24 md:py-32">
            <div className="max-w-6xl mx-auto px-6 md:px-10">

                {/* Header editoriale */}
                <div ref={headerRef} className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16">
                    <div>
                        <div className="flex items-center gap-4 mb-5">
                            <div className="w-10 h-px bg-argilla" />
                            <span className="font-heading text-xs font-semibold tracking-[0.3em] uppercase text-corteccia/40">
                                Manifesto
                            </span>
                        </div>
                        <h2
                            className="font-heading font-bold text-corteccia leading-none tracking-tight"
                            style={{ fontSize: 'clamp(2.5rem, 5vw, 5rem)' }}
                        >
                            I Nostri{' '}
                            <span className="font-display-italic font-normal text-oliva">
                                Valori
                            </span>
                        </h2>
                    </div>
                    <p className="font-sans text-corteccia/40 text-sm md:text-base leading-relaxed max-w-xs md:text-right">
                        Quello in cui crediamo, ogni giorno,<br />in ogni scelta che facciamo.
                    </p>
                </div>

                {/* Griglia card */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
                    {VALUES.map((v, i) => (
                        <ValueCard key={v.num} v={v} index={i} />
                    ))}
                </div>

            </div>
        </section>
    )
}
