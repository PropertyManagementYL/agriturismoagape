import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { gsap } from 'gsap'
import { ArrowRight, Users, Bath } from 'lucide-react'
import { APARTMENTS } from '../data/apartments'

function formatItalianDate(isoDate) {
    const d = new Date(isoDate)
    return d.toLocaleDateString('it-IT', { day: 'numeric', month: 'long', year: 'numeric' })
}

// ── Single card ───────────────────────────────────────────────────────────────
function ApartmentCard({ apt, index }) {
    const cardRef = useRef(null)

    useEffect(() => {
        const isMobile = window.innerWidth < 768
        gsap.fromTo(
            cardRef.current,
            { opacity: 0, y: isMobile ? 0 : 40 },
            {
                opacity: 1,
                y: 0,
                duration: isMobile ? 0.4 : 0.7,
                ease: 'power2.out',
                delay: isMobile ? 0 : index * 0.12,
                clearProps: 'all',
            }
        )
    }, [apt.id, index])

    return (
        <article
            ref={cardRef}
            className="group flex flex-col lg:flex-row bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-2xl transition-shadow duration-500"
        >
            {/* Image */}
            <Link
                to={`/appartamenti/${apt.id}`}
                className="relative overflow-hidden block flex-shrink-0 lg:w-[45%] h-64 sm:h-80 lg:h-auto lg:min-h-[360px]"
            >
                <img
                    src={apt.images[0].url}
                    alt={apt.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                    decoding="async"
                    style={{ position: 'absolute', inset: 0 }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-corteccia/40 via-transparent to-transparent" />

                {/* Type badge */}
                <span className="absolute top-5 left-5 font-heading text-[10px] font-semibold tracking-[0.2em] uppercase bg-white/90 backdrop-blur-sm text-corteccia px-3 py-1.5 rounded-full">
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

                {/* Hover pill */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <span className="font-heading text-xs font-semibold tracking-widest uppercase bg-white/90 backdrop-blur text-corteccia px-5 py-3 rounded-full shadow">
                        Vedi dettagli
                    </span>
                </div>
            </Link>

            {/* Content */}
            <div className="flex flex-col flex-1 p-6 sm:p-8 lg:p-12 gap-5 sm:gap-6 justify-center">
                {/* Title + meta */}
                <div>
                    <h2
                        className="font-display-italic text-corteccia leading-none mb-3"
                        style={{ fontSize: 'clamp(2rem, 3vw, 2.8rem)' }}
                    >
                        {apt.name}
                    </h2>
                    <div className="flex items-center gap-5">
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

                {/* Description — completa, nessun troncamento */}
                <p className="font-sans text-corteccia/60 text-base leading-relaxed">
                    {apt.desc}
                </p>

                {/* All plus tags */}
                <div className="flex flex-wrap gap-2">
                    {apt.plus.map((tag) => (
                        <span
                            key={tag}
                            className="font-heading text-[10px] font-semibold tracking-wide uppercase px-3 py-1.5 rounded-full bg-salvia text-corteccia/70"
                        >
                            {tag}
                        </span>
                    ))}
                </div>

                {/* CTAs */}
                <div className="flex items-center gap-4 flex-wrap pt-4 border-t border-salvia">
                    <Link
                        to={`/appartamenti/${apt.id}`}
                        className="inline-flex items-center gap-1.5 font-heading text-sm font-semibold tracking-wide text-oliva hover:text-argilla transition-colors duration-200"
                    >
                        Scopri di più
                        <ArrowRight className="w-3.5 h-3.5" strokeWidth={2.5} />
                    </Link>
                    {apt.availability?.status === 'closed' ? (
                        <span className="inline-flex items-center gap-1.5 bg-corteccia/10 text-corteccia/60 font-heading text-sm font-semibold px-6 py-3 rounded-full cursor-not-allowed">
                            In allestimento
                        </span>
                    ) : (
                        <a
                            href="https://www.booking.com/hotel/it/agriturismo-agape.html"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="magnetic-btn inline-flex items-center gap-1.5 bg-argilla text-white font-heading text-sm font-semibold px-6 py-3 rounded-full shadow hover:bg-[#24472f] transition-colors duration-300"
                        >
                            {apt.availability?.status === 'available_from'
                                ? `Prenota dal ${formatItalianDate(apt.availability.date)}`
                                : 'Prenota ora'}
                            <ArrowRight className="w-3.5 h-3.5" strokeWidth={2.5} />
                        </a>
                    )}
                </div>
            </div>
        </article>
    )
}

// ── Main page ─────────────────────────────────────────────────────────────────
export default function ApartmentsPage() {
    const heroRef = useRef(null)
    const listRef = useRef(null)

    // Hero entrance
    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from(heroRef.current.children, {
                y: 30,
                opacity: 0,
                duration: 0.8,
                ease: 'power3.out',
                stagger: 0.12,
                delay: 0.1,
            })
        }, heroRef)
        return () => ctx.revert()
    }, [])

    // List entrance
    useEffect(() => {
        if (!listRef.current) return
        const cards = listRef.current.querySelectorAll('article')
        gsap.fromTo(
            cards,
            { opacity: 0, y: 30 },
            { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out', stagger: 0.15, clearProps: 'all' }
        )
    }, [])

    return (
        <div className="min-h-screen bg-panna pt-24">

            {/* ── Hero ─────────────────────────────────────────────────────── */}
            <div ref={heroRef} className="max-w-5xl mx-auto px-5 sm:px-6 md:px-10 pt-12 sm:pt-16 pb-10 sm:pb-12 border-b border-salvia">
                <div className="flex items-center gap-4 mb-5">
                    <div className="w-10 h-px bg-argilla" />
                    <span className="font-heading text-xs font-semibold tracking-[0.25em] uppercase text-corteccia/50">
                        La Collezione
                    </span>
                </div>
                <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
                    <div>
                        <h1
                            className="font-display-italic text-corteccia leading-[0.95] mb-3"
                            style={{ fontSize: 'clamp(2.4rem, 8vw, 5rem)' }}
                        >
                            Gli Appartamenti
                        </h1>
                        <p className="font-sans text-corteccia/60 text-lg max-w-md leading-relaxed">
                            Spazi unici nel cuore della natura veronese, pensati per rigenerarti davvero.
                        </p>
                    </div>
                    <div className="flex-shrink-0 text-right">
                        <p
                            className="font-display-italic text-oliva"
                            style={{ fontSize: 'clamp(2.5rem, 4vw, 3.5rem)', lineHeight: 1 }}
                        >
                            {APARTMENTS.length}
                        </p>
                        <p className="font-heading text-xs font-semibold tracking-[0.2em] uppercase text-corteccia/40 mt-1">
                            Appartamenti
                        </p>
                    </div>
                </div>
            </div>

            {/* ── List ─────────────────────────────────────────────────────── */}
            <div ref={listRef} className="max-w-5xl mx-auto px-5 sm:px-6 md:px-10 py-10 sm:py-14 flex flex-col gap-8 sm:gap-10">
                {APARTMENTS.map((apt, i) => (
                    <ApartmentCard key={apt.id} apt={apt} index={i} />
                ))}
            </div>

        </div>
    )
}
