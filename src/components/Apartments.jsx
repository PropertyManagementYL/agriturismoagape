import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowRight, Users, Bath } from 'lucide-react'
import { APARTMENTS } from '../data/apartments'

function formatItalianDate(isoDate) {
    const d = new Date(isoDate)
    return d.toLocaleDateString('it-IT', { day: 'numeric', month: 'long', year: 'numeric' })
}

function ApartmentCard({ apt, index }) {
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
                duration: isMobile ? 0.5 : 0.9,
                delay: isMobile ? 0 : index * 0.18,
                ease: 'power2.out',
            })
        }, cardRef)
        return () => ctx.revert()
    }, [index])

    return (
        <div
            ref={cardRef}
            className="group flex flex-col lg:flex-row bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-2xl transition-shadow duration-500"
        >
            {/* Image — occupa metà larghezza su desktop */}
            <Link
                to={`/appartamenti/${apt.id}`}
                className="relative overflow-hidden block flex-shrink-0 lg:w-1/2 h-64 sm:h-80 lg:h-auto lg:min-h-[340px]"
            >
                <img
                    src={apt.images[0].url}
                    alt={apt.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                    loading="lazy"
                    decoding="async"
                    style={{ position: 'absolute', inset: 0 }}
                />
                <div className="absolute inset-0 bg-gradient-to-r from-transparent to-corteccia/10" />

                {/* Type badge */}
                <span className="absolute top-5 left-5 font-heading text-[10px] font-semibold tracking-[0.2em] uppercase bg-white/90 backdrop-blur text-corteccia px-3 py-1.5 rounded-full">
                    {apt.type}
                </span>

                {/* Availability badge */}
                {apt.availability?.status === 'closed' && (
                    <span className="absolute top-5 right-5 font-heading text-[10px] font-semibold tracking-[0.2em] uppercase bg-corteccia/90 backdrop-blur text-white px-3 py-1.5 rounded-full">
                        Non disponibile
                    </span>
                )}
                {apt.availability?.status === 'available_from' && (
                    <span className="absolute top-5 right-5 font-heading text-[10px] font-semibold tracking-[0.2em] uppercase bg-oliva/90 backdrop-blur text-white px-3 py-1.5 rounded-full">
                        Libero dal {formatItalianDate(apt.availability.date)}
                    </span>
                )}

                {/* Hover overlay */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <span className="bg-white/90 backdrop-blur text-corteccia font-heading text-xs font-semibold tracking-widest uppercase px-5 py-3 rounded-full shadow">
                        Vedi dettagli
                    </span>
                </div>
            </Link>

            {/* Content */}
            <div className="flex flex-col flex-1 p-6 sm:p-8 lg:p-10 gap-5 sm:gap-6 justify-center">
                {/* Name + meta */}
                <div>
                    <h3
                        className="font-display-italic text-corteccia leading-none mb-3"
                        style={{ fontSize: 'clamp(2rem, 3vw, 2.8rem)' }}
                    >
                        {apt.name}
                    </h3>
                    <div className="flex items-center gap-4">
                        <span className="flex items-center gap-1.5 font-heading text-xs text-corteccia/50 font-semibold tracking-wide uppercase">
                            <Users className="w-3.5 h-3.5" strokeWidth={2} />
                            {apt.pax}
                        </span>
                        <span className="flex items-center gap-1.5 font-heading text-xs text-corteccia/50 font-semibold tracking-wide uppercase">
                            <Bath className="w-3.5 h-3.5" strokeWidth={2} />
                            {apt.bathrooms} {apt.bathrooms === 1 ? 'bagno' : 'bagni'}
                        </span>
                    </div>
                </div>

                {/* Description — completa, no line-clamp */}
                <p className="font-sans text-corteccia/60 text-base leading-relaxed">
                    {apt.desc}
                </p>

                {/* All badges */}
                <div className="flex flex-wrap gap-2">
                    {apt.plus.map((tag) => (
                        <span
                            key={tag}
                            className="font-heading text-[10px] font-semibold tracking-wide uppercase px-3 py-1.5 rounded-full"
                            style={{ background: '#DDE4D6', color: '#1C1E1D' }}
                        >
                            {tag}
                        </span>
                    ))}
                </div>

                {/* CTAs */}
                <div className="flex items-center gap-4 flex-wrap">
                    <Link
                        to={`/appartamenti/${apt.id}`}
                        className="inline-flex items-center gap-2 font-heading text-sm font-semibold text-corteccia/60 hover:text-argilla transition-colors duration-300"
                    >
                        Scopri di più
                        <ArrowRight className="w-4 h-4" strokeWidth={2.5} />
                    </Link>
                    {apt.availability?.status === 'closed' ? (
                        <span className="inline-flex items-center gap-2 bg-corteccia/10 text-corteccia/60 font-heading text-sm font-semibold px-6 py-3 rounded-full cursor-not-allowed">
                            In allestimento
                        </span>
                    ) : (
                        <a
                            href="https://www.booking.com/hotel/it/agriturismo-agape.html"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="magnetic-btn inline-flex items-center gap-2 bg-argilla text-white font-heading text-sm font-semibold px-6 py-3 rounded-full shadow-lg hover:bg-[#24472f] transition-colors duration-300"
                        >
                            {apt.availability?.status === 'available_from'
                                ? `Prenota dal ${formatItalianDate(apt.availability.date)}`
                                : 'Prenota ora'}
                            <ArrowRight className="w-3.5 h-3.5" strokeWidth={2.5} />
                        </a>
                    )}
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

        const t = setTimeout(() => ScrollTrigger.refresh(), 200)

        return () => {
            ctx.revert()
            clearTimeout(t)
        }
    }, [])

    return (
        <section id="appartamenti" className="bg-panna py-20 sm:py-24">
            {/* Header */}
            <div ref={headerRef} className="max-w-6xl mx-auto px-6 sm:px-8 mb-12 sm:mb-14">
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

            {/* Stack verticale delle card */}
            <div className="max-w-6xl mx-auto px-6 sm:px-8 flex flex-col gap-6 sm:gap-8">
                {APARTMENTS.map((apt, i) => (
                    <ApartmentCard key={apt.id} apt={apt} index={i} />
                ))}
            </div>
        </section>
    )
}
