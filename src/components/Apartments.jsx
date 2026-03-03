import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowRight } from 'lucide-react'
import { APARTMENTS } from '../data/apartments'

function ApartmentCard({ apt, index }) {
    const cardRef = useRef(null)

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from(cardRef.current, {
                scrollTrigger: {
                    trigger: cardRef.current,
                    start: 'top 88%',
                    once: true,
                },
                y: 50,
                opacity: 0,
                duration: 0.8,
                delay: (index % 3) * 0.12,
                ease: 'power3.out',
            })
        }, cardRef)
        return () => ctx.revert()
    }, [index])

    return (
        <div ref={cardRef} className="group flex flex-col bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-500">
            {/* Image */}
            <Link
                to={`/appartamenti/${apt.id}`}
                className="relative overflow-hidden block"
                style={{ aspectRatio: '4/3' }}
            >
                <img
                    src={apt.images[0].url}
                    alt={apt.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                    loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-corteccia/30 to-transparent" />

                {/* Type badge */}
                <span className="absolute top-4 left-4 font-heading text-[10px] font-semibold tracking-[0.2em] uppercase bg-white/90 backdrop-blur text-corteccia px-3 py-1.5 rounded-full">
                    {apt.type}
                </span>

                {/* Hover overlay */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <span className="bg-white/90 backdrop-blur text-corteccia font-heading text-xs font-semibold tracking-widest uppercase px-5 py-3 rounded-full shadow">
                        Vedi dettagli
                    </span>
                </div>
            </Link>

            {/* Content */}
            <div className="flex flex-col flex-1 p-6 gap-4">
                {/* Name + pax */}
                <div className="flex items-start justify-between gap-3">
                    <h3
                        className="font-display-italic text-corteccia leading-none"
                        style={{ fontSize: 'clamp(1.5rem, 2.5vw, 2.2rem)' }}
                    >
                        {apt.name}
                    </h3>
                    <p className="font-heading text-xs font-bold tracking-widest uppercase text-corteccia/50 pt-1 flex-shrink-0">
                        {apt.pax}
                    </p>
                </div>

                {/* Description */}
                <p className="font-sans text-corteccia/60 text-sm leading-relaxed line-clamp-2 flex-1">
                    {apt.desc}
                </p>

                {/* Badges + CTA */}
                <div className="flex items-end justify-between gap-3 flex-wrap">
                    <div className="flex flex-wrap gap-1.5">
                        {apt.plus.slice(0, 3).map((tag) => (
                            <span
                                key={tag}
                                className="font-heading text-[10px] font-semibold tracking-wide uppercase px-2.5 py-1 rounded-full"
                                style={{ background: '#DDE4D6', color: '#1C1E1D' }}
                            >
                                {tag}
                            </span>
                        ))}
                    </div>

                    <a
                        href="https://www.booking.com/hotel/it/agriturismo-agape.html"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="magnetic-btn flex-shrink-0 inline-flex items-center gap-2 bg-argilla text-white font-heading text-xs font-semibold px-5 py-3 rounded-full shadow-lg hover:bg-[#24472f] transition-colors duration-300 whitespace-nowrap"
                    >
                        Prenota
                        <ArrowRight className="w-3.5 h-3.5" strokeWidth={2.5} />
                    </a>
                </div>
            </div>
        </div>
    )
}

export default function Apartments() {
    const headerRef = useRef(null)

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from(headerRef.current, {
                scrollTrigger: {
                    trigger: headerRef.current,
                    start: 'top 85%',
                    once: true,
                },
                y: 40,
                opacity: 0,
                duration: 1,
                ease: 'power3.out',
            })
        }, headerRef)

        // Forza il ricalcolo di tutti gli ScrollTrigger dopo che le immagini
        // lazy hanno espanso il layout — senza questo Experiences.jsx calcola
        // il proprio pin.start prima che Apartments abbia la sua altezza finale.
        const t = setTimeout(() => ScrollTrigger.refresh(), 200)

        return () => {
            ctx.revert()
            clearTimeout(t)
        }
    }, [])

    return (
        <section id="appartamenti" className="bg-panna py-24">
            {/* Header */}
            <div ref={headerRef} className="max-w-7xl mx-auto px-8 mb-14">
                <div className="flex items-end justify-between gap-8 flex-wrap">
                    <div>
                        <div className="flex items-center gap-4 mb-4">
                            <div className="w-10 h-px bg-argilla" />
                            <span className="font-heading text-xs font-semibold tracking-[0.25em] uppercase text-corteccia/50">
                                La Collezione
                            </span>
                        </div>
                        <h2
                            className="font-heading font-bold text-corteccia leading-none tracking-tight"
                            style={{ fontSize: 'clamp(2.2rem, 5vw, 4.5rem)' }}
                        >
                            Gli{' '}
                            <span className="font-display-italic font-normal text-oliva">
                                Appartamenti
                            </span>
                        </h2>
                    </div>
                    <Link
                        to="/appartamenti"
                        className="magnetic-btn inline-flex items-center gap-2 font-heading text-sm font-semibold text-corteccia/60 hover:text-argilla transition-colors duration-300"
                    >
                        Vedi tutti
                        <ArrowRight className="w-4 h-4" strokeWidth={2.5} />
                    </Link>
                </div>
            </div>

            {/* Grid */}
            <div className="max-w-7xl mx-auto px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                    {APARTMENTS.map((apt, i) => (
                        <ApartmentCard key={apt.id} apt={apt} index={i} />
                    ))}
                </div>
            </div>
        </section>
    )
}
