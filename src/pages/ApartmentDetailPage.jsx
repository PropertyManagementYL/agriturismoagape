import { useEffect, useRef, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { gsap } from 'gsap'
import {
    ChevronLeft, ChevronRight, Users, LayoutGrid,
    Wifi, Mountain, Utensils, Thermometer, Bath, Coffee, Wind, Tv, ArrowUpRight,
} from 'lucide-react'
import { APARTMENTS } from '../data/apartments'
import Lightbox from '../components/Lightbox'

const ICON_MAP = { Wifi, Mountain, Utensils, Thermometer, Bath, Coffee, Wind, Tv }
const BOOK_URL = 'https://www.booking.com/hotel/it/agriturismo-agape.html' // ← replace with real URL

function formatItalianDate(isoDate) {
    const d = new Date(isoDate)
    return d.toLocaleDateString('it-IT', { day: 'numeric', month: 'long', year: 'numeric' })
}

// ── Bento Image Grid (desktop) ───────────────────────────────────────────────
function BentoGrid({ images, name, onShowAll }) {
    return (
        <div className="relative">
            <div className="grid grid-cols-[2fr_1fr_1fr] grid-rows-2 gap-2 h-[52vh] rounded-2xl overflow-hidden">
                <div className="row-span-2 overflow-hidden cursor-pointer" onClick={onShowAll}>
                    <img src={images[0].url} alt={name} className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
                </div>
                {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="overflow-hidden cursor-pointer" onClick={onShowAll}>
                        <img src={(images[i] ?? images[0]).url} alt={`${name} ${i}`} className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
                    </div>
                ))}
            </div>
            <button
                onClick={onShowAll}
                className="magnetic-btn absolute bottom-4 right-4 flex items-center gap-2 bg-white text-corteccia font-heading text-xs font-semibold px-4 py-2.5 rounded-full shadow-lg border border-salvia/50 hover:bg-panna transition-colors"
            >
                <LayoutGrid className="w-3.5 h-3.5" strokeWidth={2} />
                Mostra tutte le foto
            </button>
        </div>
    )
}

// ── Mobile Swipeable Carousel ────────────────────────────────────────────────
function MobileCarousel({ images, name, onShowAll }) {
    const [current, setCurrent] = useState(0)
    return (
        <div className="relative h-[55vw] min-h-[240px] max-h-[380px] rounded-2xl overflow-hidden">
            {images.map((img, i) => (
                <img key={i} src={img.url} alt={`${name} ${i + 1}`}
                    className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${i === current ? 'opacity-100' : 'opacity-0'}`}
                />
            ))}
            <button onClick={() => setCurrent((c) => (c === 0 ? images.length - 1 : c - 1))}
                className="absolute left-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/80 backdrop-blur flex items-center justify-center shadow">
                <ChevronLeft className="w-4 h-4 text-corteccia" />
            </button>
            <button onClick={() => setCurrent((c) => (c === images.length - 1 ? 0 : c + 1))}
                className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/80 backdrop-blur flex items-center justify-center shadow">
                <ChevronRight className="w-4 h-4 text-corteccia" />
            </button>
            <button onClick={onShowAll}
                className="absolute bottom-3 right-3 flex items-center gap-1.5 bg-white/80 backdrop-blur text-corteccia font-heading text-[10px] font-semibold px-3 py-1.5 rounded-full shadow">
                <LayoutGrid className="w-3 h-3" /> Tutte le foto
            </button>
            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5">
                {images.map((_, i) => (
                    <div key={i} className={`rounded-full transition-all ${i === current ? 'w-5 h-1.5 bg-white' : 'w-1.5 h-1.5 bg-white/50'}`} />
                ))}
            </div>
        </div>
    )
}

// ── Booking CTA (shared style) ───────────────────────────────────────────────
function BookingCTA({ label = 'Verifica disponibilita', className = '' }) {
    return (
        <a
            href={BOOK_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={`magnetic-btn inline-flex items-center gap-2 bg-argilla text-white font-heading font-semibold rounded-full shadow-lg hover:bg-[#24472f] transition-colors duration-300 ${className}`}
        >
            {label}
            <ArrowUpRight className="w-4 h-4 flex-shrink-0" strokeWidth={2.5} />
        </a>
    )
}

// ── Page ─────────────────────────────────────────────────────────────────────
export default function ApartmentDetailPage() {
    const { slug } = useParams()
    const apartment = APARTMENTS.find((a) => a.id === slug)

    const pageRef = useRef(null)
    const gridRef = useRef(null)
    const contentRef = useRef(null)

    const [lightboxOpen, setLightboxOpen] = useState(false)

    useEffect(() => { window.scrollTo(0, 0) }, [])

    // GSAP entrance stagger
    useEffect(() => {
        if (!apartment) return
        const ctx = gsap.context(() => {
            gsap.timeline()
                .from(gridRef.current, { y: 40, opacity: 0, duration: 0.8, ease: 'power3.out', delay: 0.1 })
                .from(contentRef.current, { y: 30, opacity: 0, duration: 0.7, ease: 'power3.out' }, '-=0.4')
        }, pageRef)
        return () => ctx.revert()
    }, [apartment])

    if (!apartment) {
        return (
            <div className="min-h-screen bg-panna flex flex-col items-center justify-center gap-4">
                <p className="font-heading text-corteccia text-lg">Appartamento non trovato.</p>
                <Link to="/" className="font-heading text-sm text-argilla hover:underline">Torna alla home</Link>
            </div>
        )
    }

    const { name, type, guests, bathrooms, desc, plus, amenities, images, availability } = apartment
    const isClosed = availability?.status === 'closed'
    const availableFrom = availability?.status === 'available_from' ? availability.date : null

    return (
        <div ref={pageRef} className="min-h-screen bg-panna">

            {/* Lightbox */}
            {lightboxOpen && (
                <Lightbox images={images} name={name} onClose={() => setLightboxOpen(false)} />
            )}

            {/* ── Main Content ──────────────────────────────────────────────────── */}
            {/* Extra bottom padding so content isn't hidden behind the sticky bar */}
            {/* pt-28 clears the fixed global Navbar */}
            <div className="max-w-4xl mx-auto w-full px-5 md:px-8 pt-28 pb-36">

                {/* Image grid */}
                <div ref={gridRef} className="mb-10">
                    <div className="hidden md:block">
                        <BentoGrid images={images} name={name} onShowAll={() => setLightboxOpen(true)} />
                    </div>
                    <div className="md:hidden">
                        <MobileCarousel images={images} name={name} onShowAll={() => setLightboxOpen(true)} />
                    </div>
                </div>

                {/* ── Editorial content column ───────────────────────────────────── */}
                <div ref={contentRef}>

                    {/* Title block */}
                    <div className="mb-8">
                        <h1
                            className="font-display-italic text-corteccia leading-[0.95] mb-3"
                            style={{ fontSize: 'clamp(2.4rem, 8vw, 5.5rem)' }}
                        >
                            {name}
                        </h1>
                        {/* Subtitle meta */}
                        <div className="flex flex-wrap items-center gap-3 mb-6">
                            <span className="font-heading text-xs font-semibold tracking-[0.2em] uppercase text-corteccia/50 bg-salvia px-3 py-1.5 rounded-full">
                                {type}
                            </span>
                            <span className="flex items-center gap-1.5 font-heading text-xs font-semibold text-corteccia/60">
                                <Users className="w-3.5 h-3.5" />
                                Fino a {guests} ospiti
                            </span>
                            <span className="font-heading text-xs font-semibold text-corteccia/60">
                                {bathrooms} {bathrooms === 1 ? 'bagno' : 'bagni'}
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

                    <div className="border-t border-[#DDE4D6] mb-10" />

                    {/* Description */}
                    <div className="mb-10">
                        <h2 className="font-heading text-[10px] font-semibold tracking-[0.25em] uppercase text-corteccia/40 mb-4">
                            L'appartamento
                        </h2>
                        <p className="font-sans text-corteccia/75 text-lg leading-[1.8]">{desc}</p>
                    </div>

                    <div className="border-t border-[#DDE4D6] mb-10" />

                    {/* Amenities */}
                    <div className="mb-10">
                        <h2 className="font-heading text-[10px] font-semibold tracking-[0.25em] uppercase text-corteccia/40 mb-7">
                            Cosa troverai
                        </h2>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                            {amenities.map(({ icon, label }) => {
                                const Icon = ICON_MAP[icon]
                                return (
                                    <div key={label} className="flex items-center gap-3.5">
                                        {Icon && <Icon className="w-5 h-5 text-oliva flex-shrink-0" strokeWidth={1.5} />}
                                        <span className="font-sans text-base text-corteccia/80">{label}</span>
                                    </div>
                                )
                            })}
                        </div>
                    </div>

                    <div className="border-t border-[#DDE4D6] mb-10" />

                    {/* Plus highlights */}
                    <div className="mb-4">
                        <h2 className="font-heading text-[10px] font-semibold tracking-[0.25em] uppercase text-corteccia/40 mb-5">
                            I punti di forza
                        </h2>
                        <div className="p-5 sm:p-7 rounded-2xl" style={{ background: 'linear-gradient(135deg,#DDE4D6 0%,#e8ede2 100%)' }}>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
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
            </div>

            {/* ── Sticky Bottom Bar ─────────────────────────────────────────────── */}
            <div
                className="fixed bottom-0 left-0 w-full z-50 border-t border-[#DDE4D6] shadow-[0_-4px_32px_rgba(0,0,0,0.07)]"
                style={{ background: 'rgba(247,245,240,0.92)', backdropFilter: 'blur(12px)' }}
            >
                <div className="max-w-4xl mx-auto flex items-center justify-between gap-4 px-5 md:px-8 py-4">
                    {/* Left: name + sub */}
                    <div className="min-w-0">
                        <p className="font-heading font-bold text-corteccia text-sm sm:text-base leading-tight truncate">{name}</p>
                        <p className="hidden sm:block font-heading text-xs text-corteccia/50 tracking-wide mt-0.5">
                            {isClosed
                                ? 'Appartamento non prenotabile'
                                : availableFrom
                                    ? `Disponibile dal ${formatItalianDate(availableFrom)}`
                                    : 'Verifica disponibilita per le tue date'}
                        </p>
                    </div>
                    {/* Right: primary CTA */}
                    {isClosed ? (
                        <span className="flex-shrink-0 bg-corteccia/10 text-corteccia/60 font-heading font-semibold text-sm px-5 sm:px-7 py-3 sm:py-3.5 rounded-full cursor-not-allowed">
                            In allestimento
                        </span>
                    ) : (
                        <BookingCTA
                            label={availableFrom ? `Prenota dal ${formatItalianDate(availableFrom)}` : 'Prenota Ora'}
                            className="text-xs sm:text-sm px-5 sm:px-7 py-3 sm:py-3.5 flex-shrink-0"
                        />
                    )}
                </div>
            </div>
        </div>
    )
}
