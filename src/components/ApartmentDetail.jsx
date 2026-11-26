import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { X, Grid, Wifi, Mountain, Utensils, Thermometer, Bath, Coffee, Wind, Tv, ChevronLeft, ChevronRight, Users, LayoutGrid } from 'lucide-react'
import { AMENITY_ICONS } from '../data/apartments'

const ICON_MAP = { Wifi, Mountain, Utensils, Thermometer, Bath, Coffee, Wind, Tv }

function formatItalianDate(isoDate) {
    const d = new Date(isoDate)
    return d.toLocaleDateString('it-IT', { day: 'numeric', month: 'long', year: 'numeric' })
}

// ── Bento Image Grid (desktop) ───────────────────────────────────────────────
function BentoGrid({ images, name }) {
    const [featured, setFeatured] = useState(0)
    const [showAll, setShowAll] = useState(false)

    return (
        <div className="relative">
            <div className="grid grid-cols-[2fr_1fr_1fr] grid-rows-2 gap-2 h-[52vh] rounded-2xl overflow-hidden">
                {/* Main large image */}
                <div
                    className="row-span-2 overflow-hidden cursor-pointer"
                    onClick={() => setShowAll(true)}
                >
                    <img
                        src={images[0]}
                        alt={name}
                        className="w-full h-full object-cover scale-100 hover:scale-105 transition-transform duration-700"
                    />
                </div>
                {/* 4 small images */}
                {[1, 2, 3, 4].map((idx) => (
                    <div
                        key={idx}
                        className="overflow-hidden cursor-pointer"
                        onClick={() => setShowAll(true)}
                    >
                        <img
                            src={images[idx] || images[0]}
                            alt={`${name} ${idx}`}
                            className="w-full h-full object-cover scale-100 hover:scale-105 transition-transform duration-700"
                        />
                    </div>
                ))}
            </div>

            {/* "Mostra tutte le foto" overlay button */}
            <button
                onClick={() => setShowAll(true)}
                className="magnetic-btn absolute bottom-4 right-4 flex items-center gap-2 bg-white text-corteccia font-heading text-xs font-semibold px-4 py-2.5 rounded-full shadow-lg border border-salvia/50 hover:bg-panna transition-colors duration-300"
            >
                <LayoutGrid className="w-3.5 h-3.5" strokeWidth={2} />
                Mostra tutte le foto
            </button>

            {/* Full-screen photo viewer */}
            {showAll && (
                <div
                    className="fixed inset-0 bg-corteccia/95 z-[20000] flex items-center justify-center p-4"
                    onClick={() => setShowAll(false)}
                >
                    <button
                        className="absolute top-6 right-6 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
                        onClick={() => setShowAll(false)}
                    >
                        <X className="w-5 h-5" />
                    </button>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-3 max-w-5xl w-full max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
                        {images.map((img, i) => (
                            <div key={i} className="aspect-[4/3] overflow-hidden rounded-xl">
                                <img src={img} alt={`${name} ${i + 1}`} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    )
}

// ── Mobile Swipeable Carousel ────────────────────────────────────────────────
function MobileCarousel({ images, name }) {
    const [current, setCurrent] = useState(0)
    const prev = () => setCurrent((c) => (c === 0 ? images.length - 1 : c - 1))
    const next = () => setCurrent((c) => (c === images.length - 1 ? 0 : c + 1))

    return (
        <div className="relative h-[55vw] min-h-[240px] max-h-[380px] rounded-2xl overflow-hidden">
            {images.map((img, i) => (
                <img
                    key={i}
                    src={img}
                    alt={`${name} ${i + 1}`}
                    className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${i === current ? 'opacity-100' : 'opacity-0'}`}
                />
            ))}
            <button onClick={prev} className="absolute left-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/80 backdrop-blur flex items-center justify-center shadow">
                <ChevronLeft className="w-4 h-4 text-corteccia" />
            </button>
            <button onClick={next} className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/80 backdrop-blur flex items-center justify-center shadow">
                <ChevronRight className="w-4 h-4 text-corteccia" />
            </button>
            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5">
                {images.map((_, i) => (
                    <div key={i} className={`rounded-full transition-all duration-300 ${i === current ? 'w-5 h-1.5 bg-white' : 'w-1.5 h-1.5 bg-white/50'}`} />
                ))}
            </div>
        </div>
    )
}

// ── Main ApartmentDetail Component ───────────────────────────────────────────
export default function ApartmentDetail({ apartment, onClose }) {
    const overlayRef = useRef(null)
    const gridRef = useRef(null)
    const leftRef = useRef(null)
    const rightRef = useRef(null)

    // GSAP entrance
    useEffect(() => {
        const ctx = gsap.context(() => {
            const tl = gsap.timeline()
            tl.from(overlayRef.current, { opacity: 0, duration: 0.4, ease: 'power2.out' })
                .from(gridRef.current, { y: 40, opacity: 0, duration: 0.7, ease: 'power3.out' }, '-=0.1')
                .from(leftRef.current, { y: 30, opacity: 0, duration: 0.7, ease: 'power3.out' }, '-=0.4')
                .from(rightRef.current, { y: 30, opacity: 0, duration: 0.7, ease: 'power3.out' }, '-=0.5')
        })
        // Lock body scroll
        document.body.style.overflow = 'hidden'
        return () => {
            ctx.revert()
            document.body.style.overflow = ''
        }
    }, [])

    // Escape key handler
    useEffect(() => {
        const handler = (e) => { if (e.key === 'Escape') onClose() }
        window.addEventListener('keydown', handler)
        return () => window.removeEventListener('keydown', handler)
    }, [onClose])

    const { name, type, pax, guests, bathrooms, desc, plus, amenities, images, availability } = apartment
    const isClosed = availability?.status === 'closed'
    const availableFrom = availability?.status === 'available_from' ? availability.date : null

    return (
        <div
            ref={overlayRef}
            className="fixed inset-0 bg-panna overflow-y-auto"
            style={{ zIndex: 10000 }}
        >
            {/* Sticky top bar */}
            <div
                className="sticky top-0 z-10 flex items-center justify-between px-6 md:px-10 py-4 bg-panna/90 backdrop-blur-md border-b border-salvia"
            >
                <button
                    onClick={onClose}
                    className="flex items-center gap-2 font-heading text-sm font-semibold text-corteccia/70 hover:text-corteccia transition-colors duration-200"
                >
                    <ChevronLeft className="w-4 h-4" />
                    Torna alla collezione
                </button>
                <span className="font-heading text-sm font-semibold text-corteccia/50 tracking-wide hidden md:block">
                    Agriturismo Agape
                </span>
                <button
                    onClick={onClose}
                    className="w-9 h-9 rounded-full border border-salvia/60 flex items-center justify-center text-corteccia/60 hover:text-corteccia hover:border-corteccia/40 transition-colors"
                >
                    <X className="w-4 h-4" />
                </button>
            </div>

            {/* Page content */}
            <div className="max-w-6xl mx-auto px-6 md:px-10 py-8 md:py-10 pb-32 md:pb-16">

                {/* Apartment name (mobile top) */}
                <div className="mb-6 md:hidden">
                    <h1 className="font-display-italic text-corteccia leading-none" style={{ fontSize: 'clamp(2.8rem, 10vw, 4rem)' }}>
                        {name}
                    </h1>
                    <p className="font-heading text-sm text-corteccia/50 tracking-widest uppercase mt-2">
                        {type} · {guests} Ospiti · {bathrooms} {bathrooms === 1 ? 'Bagno' : 'Bagni'}
                    </p>
                    {isClosed && (
                        <span className="inline-block mt-3 font-heading text-[10px] font-semibold tracking-[0.2em] uppercase bg-corteccia text-white px-3 py-1.5 rounded-full">
                            Non disponibile
                        </span>
                    )}
                    {availableFrom && (
                        <span className="inline-block mt-3 font-heading text-[10px] font-semibold tracking-[0.2em] uppercase bg-oliva text-white px-3 py-1.5 rounded-full">
                            Libero dal {formatItalianDate(availableFrom)}
                        </span>
                    )}
                </div>

                {/* Image Grid */}
                <div ref={gridRef}>
                    <div className="hidden md:block">
                        <BentoGrid images={images} name={name} />
                    </div>
                    <div className="md:hidden">
                        <MobileCarousel images={images} name={name} />
                    </div>
                </div>

                {/* Two-column layout */}
                <div className="mt-10 flex flex-col md:flex-row gap-10 md:gap-14">

                    {/* ── LEFT: 65% ─────────────────────────────────────────────────── */}
                    <div ref={leftRef} className="flex-1 min-w-0">

                        {/* Apartment name (desktop) */}
                        <div className="hidden md:block mb-6">
                            <h1
                                className="font-display-italic text-corteccia leading-none"
                                style={{ fontSize: 'clamp(3rem, 5vw, 5rem)' }}
                            >
                                {name}
                            </h1>
                            <div className="flex items-center gap-4 mt-3 flex-wrap">
                                <span className="font-heading text-xs font-semibold tracking-[0.2em] uppercase text-corteccia/50 bg-salvia px-3 py-1.5 rounded-full">
                                    {type}
                                </span>
                                <span className="flex items-center gap-1.5 font-heading text-xs font-semibold text-corteccia/60">
                                    <Users className="w-3.5 h-3.5" />
                                    Fino a {guests} ospiti
                                </span>
                                <span className="font-heading text-xs font-semibold text-corteccia/60">
                                    {bathrooms} {bathrooms === 1 ? 'Bagno' : 'Bagni'}
                                </span>
                                {isClosed && (
                                    <span className="font-heading text-xs font-semibold tracking-[0.2em] uppercase bg-corteccia text-white px-3 py-1.5 rounded-full">
                                        Non disponibile
                                    </span>
                                )}
                                {availableFrom && (
                                    <span className="font-heading text-xs font-semibold tracking-[0.2em] uppercase bg-oliva text-white px-3 py-1.5 rounded-full">
                                        Libero dal {formatItalianDate(availableFrom)}
                                    </span>
                                )}
                            </div>
                        </div>

                        {/* Divider */}
                        <div className="border-t border-[#DDE4D6] mb-8" />

                        {/* Description */}
                        <div className="mb-10">
                            <h2 className="font-heading text-xs font-semibold tracking-[0.2em] uppercase text-corteccia/40 mb-4">
                                L'appartamento
                            </h2>
                            <p className="font-sans text-corteccia/75 text-base md:text-lg leading-relaxed">
                                {desc}
                            </p>
                        </div>

                        {/* Divider */}
                        <div className="border-t border-[#DDE4D6] mb-8" />

                        {/* Amenities */}
                        <div className="mb-10">
                            <h2 className="font-heading text-xs font-semibold tracking-[0.2em] uppercase text-corteccia/40 mb-6">
                                Cosa troverai
                            </h2>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                {amenities.map(({ icon, label }) => {
                                    const Icon = ICON_MAP[icon]
                                    return (
                                        <div key={label} className="flex items-center gap-3">
                                            {Icon && <Icon className="w-5 h-5 text-oliva flex-shrink-0" strokeWidth={1.5} />}
                                            <span className="font-sans text-sm text-corteccia/80">{label}</span>
                                        </div>
                                    )
                                })}
                            </div>
                        </div>

                        {/* Divider */}
                        <div className="border-t border-[#DDE4D6] mb-8" />

                        {/* Plus highlights */}
                        <div className="mb-8">
                            <h2 className="font-heading text-xs font-semibold tracking-[0.2em] uppercase text-corteccia/40 mb-4">
                                I punti di forza
                            </h2>
                            <div
                                className="p-6 rounded-2xl"
                                style={{ background: 'linear-gradient(135deg, #DDE4D6 0%, #e8ede2 100%)' }}
                            >
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                    {plus.map((item) => (
                                        <div key={item} className="flex items-center gap-3">
                                            <span className="w-1.5 h-1.5 rounded-full bg-argilla flex-shrink-0" />
                                            <span className="font-sans text-sm font-medium text-corteccia">{item}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* ── RIGHT: 35% — Sticky Booking Card ──────────────────────────── */}
                    <div ref={rightRef} className="hidden md:block w-full md:w-80 lg:w-96 flex-shrink-0">
                        <div className="sticky top-24">
                            <div className="bg-white rounded-2xl shadow-xl border border-salvia/60 overflow-hidden">
                                {/* Price header */}
                                <div className="px-6 pt-6 pb-4 border-b border-salvia/40">
                                    <p className="font-heading text-xs font-semibold tracking-widest uppercase text-corteccia/40 mb-1">
                                        A partire da
                                    </p>
                                    <div className="flex items-baseline gap-1.5">
                                        <span className="font-heading font-bold text-3xl text-corteccia">€ —</span>
                                        <span className="font-sans text-sm text-corteccia/50">/ notte</span>
                                    </div>
                                </div>

                                {/* Date mock UI */}
                                <div className="px-6 py-4">
                                    <div className="grid grid-cols-2 gap-px rounded-xl border border-salvia/60 overflow-hidden mb-3">
                                        <div className="bg-white px-4 py-3 border-r border-salvia/40">
                                            <p className="font-heading text-[10px] font-bold tracking-widest uppercase text-corteccia/40 mb-0.5">Check-in</p>
                                            <p className="font-sans text-sm text-corteccia/50">Aggiungi data</p>
                                        </div>
                                        <div className="bg-white px-4 py-3">
                                            <p className="font-heading text-[10px] font-bold tracking-widest uppercase text-corteccia/40 mb-0.5">Check-out</p>
                                            <p className="font-sans text-sm text-corteccia/50">Aggiungi data</p>
                                        </div>
                                    </div>

                                    {/* Guests selector */}
                                    <div className="rounded-xl border border-salvia/60 px-4 py-3 mb-5">
                                        <p className="font-heading text-[10px] font-bold tracking-widest uppercase text-corteccia/40 mb-0.5">Ospiti</p>
                                        <p className="font-sans text-sm text-corteccia/50">1 ospite</p>
                                    </div>

                                    {/* CTA */}
                                    {isClosed ? (
                                        <div className="block w-full text-center bg-corteccia/10 text-corteccia/60 font-heading font-semibold text-sm py-4 rounded-xl mb-4 cursor-not-allowed">
                                            Appartamento in allestimento
                                        </div>
                                    ) : (
                                        <a
                                            href={`mailto:info@yurisperi.it?subject=Richiesta%20disponibilità%20${encodeURIComponent(name)}`}
                                            className="magnetic-btn block w-full text-center bg-oliva text-panna font-heading font-semibold text-sm py-4 rounded-xl shadow-lg hover:bg-[#24472f] transition-colors duration-300 mb-4"
                                        >
                                            Verifica Disponibilità
                                        </a>
                                    )}

                                    <p className="font-sans text-[11px] text-corteccia/40 text-center leading-relaxed">
                                        {isClosed
                                            ? 'Questo appartamento non è attualmente prenotabile. Torna a trovarci presto.'
                                            : availableFrom
                                                ? `Disponibile dal ${formatItalianDate(availableFrom)}. Scrivici per prenotare le prime date.`
                                                : 'Nessun addebito in questa fase. Verrai reindirizzato al nostro booking sicuro.'}
                                    </p>
                                </div>
                            </div>

                            {/* Trust badges */}
                            <div className="mt-4 flex items-center justify-center gap-4 text-corteccia/40">
                                <span className="font-heading text-xs tracking-wide">✦ Risposta entro 24h</span>
                                <span className="font-heading text-xs tracking-wide">✦ Prenotazione sicura</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* ── Mobile: Sticky bottom CTA bar ────────────────────────────────── */}
            <div className="md:hidden fixed bottom-0 left-0 right-0 z-20 bg-white border-t border-salvia/60 px-5 py-4 flex items-center justify-between gap-4 shadow-[0_-4px_24px_rgba(0,0,0,0.08)]">
                <div>
                    <p className="font-heading text-[10px] font-bold tracking-widest uppercase text-corteccia/40">
                        {isClosed ? 'Stato' : availableFrom ? 'Apertura' : 'A partire da'}
                    </p>
                    <p className="font-heading font-bold text-xl text-corteccia">
                        {isClosed ? 'Chiuso' : availableFrom ? formatItalianDate(availableFrom) : 'Richiedi prezzo'}
                    </p>
                </div>
                {isClosed ? (
                    <span className="flex-shrink-0 bg-corteccia/10 text-corteccia/60 font-heading font-semibold text-sm px-6 py-3 rounded-full cursor-not-allowed">
                        In allestimento
                    </span>
                ) : (
                    <a
                        href={`mailto:info@yurisperi.it?subject=Richiesta%20disponibilità%20${encodeURIComponent(name)}`}
                        className="magnetic-btn flex-shrink-0 bg-oliva text-panna font-heading font-semibold text-sm px-6 py-3 rounded-full shadow-lg hover:bg-[#24472f] transition-colors duration-300"
                    >
                        Verifica Disponibilità
                    </a>
                )}
            </div>
        </div>
    )
}
