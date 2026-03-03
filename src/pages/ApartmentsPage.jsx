import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { gsap } from 'gsap'
import { ArrowRight, Users, Bath, SlidersHorizontal, X } from 'lucide-react'
import { APARTMENTS } from '../data/apartments'

// ── Filter config ─────────────────────────────────────────────────────────────
const TYPE_FILTERS = ['Tutti', 'Monolocale', 'Appartamento', 'Su 2 Livelli']
const GUEST_FILTERS = [
    { label: 'Qualsiasi', value: 0 },
    { label: '2+', value: 2 },
    { label: '4+', value: 4 },
    { label: '5+', value: 5 },
    { label: '6+', value: 6 },
]

// ── Single card ───────────────────────────────────────────────────────────────
function ApartmentCard({ apt, index }) {
    const cardRef = useRef(null)

    useEffect(() => {
        gsap.fromTo(
            cardRef.current,
            { opacity: 0, y: 40 },
            {
                opacity: 1,
                y: 0,
                duration: 0.7,
                ease: 'power3.out',
                delay: index * 0.08,
                clearProps: 'all',
            }
        )
    }, [apt.id, index])

    return (
        <article
            ref={cardRef}
            className="group flex flex-col bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-500"
        >
            {/* Image */}
            <Link
                to={`/appartamenti/${apt.id}`}
                className="relative overflow-hidden block"
                style={{ height: '240px' }}
            >
                <img
                    src={apt.images[0].url}
                    alt={apt.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-corteccia/40 via-transparent to-transparent" />

                {/* Type badge */}
                <span className="absolute top-4 left-4 font-heading text-[10px] font-semibold tracking-[0.2em] uppercase bg-white/90 backdrop-blur-sm text-corteccia px-3 py-1.5 rounded-full">
                    {apt.type}
                </span>

                {/* Hover pill */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <span className="font-heading text-xs font-semibold tracking-widest uppercase bg-white/90 backdrop-blur text-corteccia px-5 py-3 rounded-full shadow">
                        Vedi dettagli
                    </span>
                </div>
            </Link>

            {/* Content */}
            <div className="flex flex-col flex-1 p-6 gap-4">

                {/* Title row */}
                <div className="flex items-start justify-between gap-3">
                    <h2
                        className="font-display-italic text-corteccia leading-tight"
                        style={{ fontSize: 'clamp(1.5rem, 2.5vw, 2rem)' }}
                    >
                        {apt.name}
                    </h2>
                    <div className="flex items-center gap-3 flex-shrink-0 pt-1">
                        <span className="flex items-center gap-1 font-heading text-xs text-corteccia/60 font-medium">
                            <Users className="w-3.5 h-3.5" strokeWidth={2} />
                            {apt.guests}
                        </span>
                        <span className="flex items-center gap-1 font-heading text-xs text-corteccia/60 font-medium">
                            <Bath className="w-3.5 h-3.5" strokeWidth={2} />
                            {apt.bathrooms}
                        </span>
                    </div>
                </div>

                {/* Description */}
                <p className="font-sans text-corteccia/60 text-sm leading-relaxed line-clamp-3 flex-1">
                    {apt.desc}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5">
                    {apt.plus.slice(0, 3).map((tag) => (
                        <span
                            key={tag}
                            className="font-heading text-[10px] font-semibold tracking-wide uppercase px-3 py-1 rounded-full bg-salvia text-corteccia/70"
                        >
                            {tag}
                        </span>
                    ))}
                </div>

                {/* CTA row */}
                <div className="flex items-center justify-between gap-3 pt-2 border-t border-salvia">
                    <Link
                        to={`/appartamenti/${apt.id}`}
                        className="inline-flex items-center gap-1.5 font-heading text-xs font-semibold tracking-wide text-oliva hover:text-argilla transition-colors duration-200"
                    >
                        Scopri di più
                        <ArrowRight className="w-3.5 h-3.5" strokeWidth={2.5} />
                    </Link>
                    <a
                        href="https://www.booking.com/hotel/it/agriturismo-agape.html"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="magnetic-btn inline-flex items-center gap-1.5 bg-argilla text-white font-heading text-xs font-semibold px-4 py-2.5 rounded-full shadow hover:bg-[#24472f] transition-colors duration-300"
                    >
                        Prenota
                        <ArrowRight className="w-3 h-3" strokeWidth={2.5} />
                    </a>
                </div>
            </div>
        </article>
    )
}

// ── Main page ─────────────────────────────────────────────────────────────────
export default function ApartmentsPage() {
    const [typeFilter, setTypeFilter] = useState('Tutti')
    const [guestFilter, setGuestFilter] = useState(0)
    const heroRef = useRef(null)
    const gridRef = useRef(null)

    // Compute filtered list
    const filtered = APARTMENTS.filter((apt) => {
        const typeMatch = typeFilter === 'Tutti' || apt.type === typeFilter
        const guestMatch = guestFilter === 0 || apt.guests >= guestFilter
        return typeMatch && guestMatch
    })

    const hasActiveFilters = typeFilter !== 'Tutti' || guestFilter !== 0

    function resetFilters() {
        setTypeFilter('Tutti')
        setGuestFilter(0)
    }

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

    // Grid re-animate on filter change
    useEffect(() => {
        if (!gridRef.current) return
        const cards = gridRef.current.querySelectorAll('article')
        gsap.fromTo(
            cards,
            { opacity: 0, y: 24 },
            { opacity: 1, y: 0, duration: 0.45, ease: 'power2.out', stagger: 0.07, clearProps: 'all' }
        )
    }, [typeFilter, guestFilter])

    return (
        <div className="min-h-screen bg-panna pt-24">

            {/* ── Hero ─────────────────────────────────────────────────────── */}
            <div ref={heroRef} className="max-w-5xl mx-auto px-6 md:px-10 pt-16 pb-12 border-b border-salvia">
                <div className="flex items-center gap-4 mb-5">
                    <div className="w-10 h-px bg-argilla" />
                    <span className="font-heading text-xs font-semibold tracking-[0.25em] uppercase text-corteccia/50">
                        La Collezione
                    </span>
                </div>
                <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
                    <div>
                        <h1
                            className="font-display-italic text-corteccia leading-none mb-3"
                            style={{ fontSize: 'clamp(3rem, 6vw, 5rem)' }}
                        >
                            Gli Appartamenti
                        </h1>
                        <p className="font-sans text-corteccia/60 text-lg max-w-md leading-relaxed">
                            Sette spazi unici nel cuore della natura veronese. Trova quello che fa per te.
                        </p>
                    </div>
                    <div className="flex-shrink-0 text-right">
                        <p
                            className="font-display-italic text-oliva"
                            style={{ fontSize: 'clamp(2.5rem, 4vw, 3.5rem)', lineHeight: 1 }}
                        >
                            {filtered.length}
                        </p>
                        <p className="font-heading text-xs font-semibold tracking-[0.2em] uppercase text-corteccia/40 mt-1">
                            {filtered.length === 1 ? 'Appartamento' : 'Appartamenti'}
                        </p>
                    </div>
                </div>
            </div>

            {/* ── Filter bar ───────────────────────────────────────────────── */}
            <div className="max-w-5xl mx-auto px-6 md:px-10 pt-8 pb-2">
                <div className="flex flex-col gap-4">
                    {/* Row 1: Type */}
                    <div className="flex flex-wrap items-center gap-2">
                        <span className="flex items-center gap-1.5 font-heading text-[10px] font-semibold tracking-[0.2em] uppercase text-corteccia/40 mr-2">
                            <SlidersHorizontal className="w-3 h-3" />
                            Tipologia
                        </span>
                        {TYPE_FILTERS.map((f) => (
                            <button
                                key={f}
                                onClick={() => setTypeFilter(f)}
                                className={`font-heading text-xs font-semibold tracking-[0.12em] uppercase px-4 py-2 rounded-full transition-all duration-200 ${typeFilter === f
                                    ? 'bg-corteccia text-white shadow-sm'
                                    : 'bg-salvia/70 text-corteccia hover:bg-salvia'
                                    }`}
                            >
                                {f}
                            </button>
                        ))}
                    </div>

                    {/* Row 2: Guests */}
                    <div className="flex flex-wrap items-center gap-2">
                        <span className="flex items-center gap-1.5 font-heading text-[10px] font-semibold tracking-[0.2em] uppercase text-corteccia/40 mr-2">
                            <Users className="w-3 h-3" />
                            Ospiti
                        </span>
                        {GUEST_FILTERS.map(({ label, value }) => (
                            <button
                                key={value}
                                onClick={() => setGuestFilter(value)}
                                className={`font-heading text-xs font-semibold tracking-[0.12em] uppercase px-4 py-2 rounded-full transition-all duration-200 ${guestFilter === value
                                    ? 'bg-oliva text-white shadow-sm'
                                    : 'bg-salvia/70 text-corteccia hover:bg-salvia'
                                    }`}
                            >
                                {label}
                            </button>
                        ))}

                        {/* Reset */}
                        {hasActiveFilters && (
                            <button
                                onClick={resetFilters}
                                className="inline-flex items-center gap-1.5 font-heading text-[10px] font-semibold tracking-wide uppercase text-corteccia/50 hover:text-argilla transition-colors duration-200 ml-2"
                            >
                                <X className="w-3 h-3" />
                                Reimposta
                            </button>
                        )}
                    </div>
                </div>
            </div>

            {/* ── Grid ─────────────────────────────────────────────────────── */}
            <div className="max-w-5xl mx-auto px-6 md:px-10 py-10">
                {filtered.length > 0 ? (
                    <div
                        ref={gridRef}
                        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                    >
                        {filtered.map((apt, i) => (
                            <ApartmentCard key={apt.id} apt={apt} index={i} />
                        ))}
                    </div>
                ) : (
                    /* ── Empty state ─────────────────────────────────────── */
                    <div className="flex flex-col items-center justify-center py-24 text-center gap-4 animate-fadein">
                        <p
                            className="font-display-italic text-corteccia/20 select-none"
                            style={{ fontSize: 'clamp(4rem, 10vw, 8rem)', lineHeight: 1 }}
                        >
                            0
                        </p>
                        <p className="font-heading text-sm font-semibold text-corteccia/50 tracking-wide">
                            Nessun appartamento corrisponde ai filtri selezionati.
                        </p>
                        <button
                            onClick={resetFilters}
                            className="magnetic-btn mt-2 font-heading text-xs font-semibold tracking-[0.15em] uppercase px-6 py-3 rounded-full bg-corteccia text-white hover:bg-oliva transition-colors duration-200"
                        >
                            Reimposta filtri
                        </button>
                    </div>
                )}
            </div>

        </div>
    )
}
