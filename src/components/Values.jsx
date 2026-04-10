import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

import silenceImg from '../assets/webp2/ChatGPT-Image-1-mar-2026_-20_34_48.webp';
import authenticityImg from '../assets/webp/ChatGPT Image 1 mar 2026, 17_05_36.webp';
import natureImg from '../assets/webp2/ChatGPT-Image-1-mar-2026_-20_41_07.webp';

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

function ValueRow({ v, index }) {
    const rowRef = useRef(null)
    const numRef = useRef(null)
    const contentRef = useRef(null)
    const imgRef = useRef(null)
    const [hovered, setHovered] = useState(false)

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Riga intera slide-in
            gsap.from(rowRef.current, {
                scrollTrigger: {
                    trigger: rowRef.current,
                    start: 'top 88%',
                    once: true,
                },
                y: 40,
                opacity: 0,
                duration: 0.9,
                delay: index * 0.1,
                ease: 'power3.out',
            })

            // Numero decorativo: slide da sinistra
            gsap.from(numRef.current, {
                scrollTrigger: {
                    trigger: rowRef.current,
                    start: 'top 88%',
                    once: true,
                },
                x: -30,
                opacity: 0,
                duration: 1.1,
                delay: index * 0.1 + 0.1,
                ease: 'power3.out',
            })
        }, rowRef)

        return () => ctx.revert()
    }, [index])

    return (
        <div
            ref={rowRef}
            className="group relative"
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
        >
            {/* Top divider */}
            <div
                className="w-full h-px mb-10 transition-colors duration-700"
                style={{ background: hovered ? '#7A9E7C' : 'rgba(26,43,28,0.10)' }}
            />

            <div className="grid grid-cols-[auto_1fr_auto] items-start gap-10 md:gap-16 pb-12">

                {/* Numero decorativo */}
                <div
                    ref={numRef}
                    className="font-display-italic leading-none select-none transition-all duration-500"
                    style={{
                        fontSize: 'clamp(4rem, 8vw, 7rem)',
                        color: hovered ? 'rgba(45,90,61,0.70)' : 'rgba(26,43,28,0.22)',
                        minWidth: '5rem',
                    }}
                >
                    {v.num}
                </div>

                {/* Contenuto centrale */}
                <div ref={contentRef} className="pt-2">
                    {/* Tag */}
                    <span className="font-heading text-[10px] font-semibold tracking-[0.3em] uppercase text-argilla/70 block mb-4">
                        {v.tag}
                    </span>

                    {/* Titolo */}
                    <h3
                        className="font-heading font-bold text-corteccia leading-none tracking-tight mb-5 transition-colors duration-500"
                        style={{
                            fontSize: 'clamp(2.2rem, 4.5vw, 4rem)',
                            color: hovered ? '#1C1E1D' : '#1C1E1D',
                        }}
                    >
                        {v.title}
                    </h3>

                    {/* Corpo */}
                    <p
                        className="font-sans text-corteccia/55 leading-relaxed max-w-md transition-colors duration-500"
                        style={{ fontSize: 'clamp(0.85rem, 1.2vw, 1rem)' }}
                    >
                        {v.body}
                    </p>
                </div>

                {/* Immagine quadrata */}
                <div
                    ref={imgRef}
                    className="flex-shrink-0 overflow-hidden rounded-2xl"
                    style={{
                        width: 'clamp(100px, 14vw, 200px)',
                        aspectRatio: '1/1',
                    }}
                >
                    <img
                        src={v.image}
                        alt={v.title}
                        className="w-full h-full object-cover transition-transform duration-700"
                        style={{ transform: hovered ? 'scale(1.08)' : 'scale(1.0)' }}
                        loading="lazy"
                    />
                </div>
            </div>
        </div>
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
        <section ref={sectionRef} className="w-full bg-panna py-28 md:py-40">
            <div className="max-w-6xl mx-auto px-8 md:px-12">

                {/* Header editoriale */}
                <div ref={headerRef} className="flex items-end justify-between gap-6 mb-20">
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
                    <p className="hidden md:block font-sans text-corteccia/40 text-sm leading-relaxed max-w-xs text-right">
                        Quello in cui crediamo, ogni giorno,<br />in ogni scelta che facciamo.
                    </p>
                </div>

                {/* Righe valoriali */}
                <div>
                    {VALUES.map((v, i) => (
                        <ValueRow key={v.num} v={v} index={i} />
                    ))}
                    {/* Bottom divider */}
                    <div className="w-full h-px" style={{ background: 'rgba(28,30,29,0.10)' }} />
                </div>

            </div>
        </section>
    )
}
