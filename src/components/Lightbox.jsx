import { useEffect, useState, useCallback } from 'react'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'

// ─────────────────────────────────────────────────────────────────────────────
// Helpers
// ─────────────────────────────────────────────────────────────────────────────

/** Returns unique category names preserving insertion order */
function getCategories(images) {
    return [...new Set(images.map((img) => img.category))]
}

// ─────────────────────────────────────────────────────────────────────────────
// Full-Screen Carousel Overlay
// ─────────────────────────────────────────────────────────────────────────────
function Carousel({ images, startIndex, onClose }) {
    const [idx, setIdx] = useState(startIndex)

    const prev = useCallback(() => setIdx((i) => (i - 1 + images.length) % images.length), [images.length])
    const next = useCallback(() => setIdx((i) => (i + 1) % images.length), [images.length])

    useEffect(() => {
        const onKey = (e) => {
            if (e.key === 'ArrowLeft') prev()
            if (e.key === 'ArrowRight') next()
            if (e.key === 'Escape') onClose()
        }
        window.addEventListener('keydown', onKey)
        return () => window.removeEventListener('keydown', onKey)
    }, [prev, next, onClose])

    const current = images[idx]

    return (
        <div className="fixed inset-0 z-[10001] bg-black/95 flex flex-col">
            {/* Top bar */}
            <div className="flex items-center justify-between px-6 py-4 flex-shrink-0">
                <button
                    onClick={onClose}
                    className="flex items-center gap-2 text-white/70 hover:text-white transition-colors font-heading text-sm"
                >
                    <ChevronLeft className="w-4 h-4" />
                    Torna alla galleria
                </button>
                <span className="font-heading text-sm text-white/40 tracking-widest">
                    {idx + 1} / {images.length}
                </span>
                <button
                    onClick={onClose}
                    className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
                >
                    <X className="w-4 h-4" />
                </button>
            </div>

            {/* Image area */}
            <div className="flex-1 flex items-center justify-center relative px-16 min-h-0">
                {/* Prev */}
                <button
                    onClick={prev}
                    className="absolute left-4 w-12 h-12 rounded-full bg-white/10 hover:bg-white/25 flex items-center justify-center text-white transition-colors z-10"
                >
                    <ChevronLeft className="w-6 h-6" />
                </button>

                {/* Image with fade transition */}
                <div className="flex-1 flex items-center justify-center h-full relative">
                    {images.map((img, i) => (
                        <img
                            key={i}
                            src={img.url}
                            alt={img.category}
                            className={`absolute max-h-[85vh] max-w-full object-contain rounded-xl transition-opacity duration-300 select-none ${i === idx ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
                        />
                    ))}
                </div>

                {/* Next */}
                <button
                    onClick={next}
                    className="absolute right-4 w-12 h-12 rounded-full bg-white/10 hover:bg-white/25 flex items-center justify-center text-white transition-colors z-10"
                >
                    <ChevronRight className="w-6 h-6" />
                </button>
            </div>

            {/* Footer caption */}
            <div className="flex-shrink-0 pb-6 pt-3 text-center">
                <p className="font-heading text-xs font-semibold tracking-[0.25em] uppercase text-white/40">
                    {current.category}
                </p>
            </div>

            {/* Dot strip */}
            <div className="flex-shrink-0 pb-8 flex justify-center gap-2">
                {images.map((_, i) => (
                    <button
                        key={i}
                        onClick={() => setIdx(i)}
                        className={`rounded-full transition-all duration-200 ${i === idx ? 'w-6 h-1.5 bg-white' : 'w-1.5 h-1.5 bg-white/30 hover:bg-white/60'}`}
                    />
                ))}
            </div>
        </div>
    )
}

// ─────────────────────────────────────────────────────────────────────────────
// Categorized Grid (primary lightbox state)
// ─────────────────────────────────────────────────────────────────────────────
function CategoryGrid({ images, name, onClose, onOpenCarousel }) {
    const categories = getCategories(images)

    return (
        <div className="fixed inset-0 z-[10000] bg-white overflow-y-auto">
            {/* Sticky header */}
            <div className="sticky top-0 z-10 flex items-center justify-between px-6 md:px-10 py-4 bg-white/95 backdrop-blur-md border-b border-[#DDE4D6]">
                <button
                    onClick={onClose}
                    className="w-9 h-9 rounded-full border border-[#DDE4D6] flex items-center justify-center text-[#1C1E1D]/60 hover:text-[#1C1E1D] hover:border-[#1C1E1D]/40 transition-colors"
                >
                    <X className="w-4 h-4" />
                </button>

                <div className="text-center">
                    <p className="font-heading text-[10px] font-semibold tracking-[0.25em] uppercase text-[#1C1E1D]/40">
                        Galleria fotografica
                    </p>
                    <h2 className="font-display-italic text-[#1C1E1D] leading-none" style={{ fontSize: '1.35rem' }}>
                        {name}
                    </h2>
                </div>

                <span className="font-heading text-xs text-[#1C1E1D]/40 tracking-wide">
                    {images.length} foto
                </span>
            </div>

            {/* Categorized image sections */}
            <div className="max-w-6xl mx-auto px-6 md:px-10 py-10 space-y-14">
                {categories.map((cat) => {
                    const catImages = images.filter((img) => img.category === cat)

                    return (
                        <section key={cat}>
                            {/* Category heading */}
                            <div className="flex items-center gap-4 mb-6">
                                <h3
                                    className="font-display-italic text-[#1C1E1D] leading-none"
                                    style={{ fontSize: 'clamp(1.8rem, 3vw, 2.5rem)' }}
                                >
                                    {cat}
                                </h3>
                                <div className="flex-1 h-px bg-[#DDE4D6]" />
                                <span className="font-heading text-xs text-[#1C1E1D]/40 tracking-widest uppercase flex-shrink-0">
                                    {catImages.length} {catImages.length === 1 ? 'foto' : 'foto'}
                                </span>
                            </div>

                            {/* Image grid */}
                            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                                {catImages.map((img) => {
                                    // Find global index across ALL images for carousel
                                    const globalIdx = images.findIndex((m) => m.url === img.url)
                                    return (
                                        <button
                                            key={img.url}
                                            className="relative aspect-video overflow-hidden rounded-lg group cursor-pointer focus:outline-none focus:ring-2 focus:ring-argilla"
                                            onClick={() => onOpenCarousel(globalIdx)}
                                        >
                                            <img
                                                src={img.url}
                                                alt={img.category}
                                                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                                                loading="lazy"
                                            />
                                            {/* Hover overlay */}
                                            <div className="absolute inset-0 bg-[#1C1E1D]/0 group-hover:bg-[#1C1E1D]/20 transition-colors duration-300 flex items-center justify-center">
                                                <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-white/90 text-[#1C1E1D] font-heading text-[10px] font-semibold tracking-widest uppercase px-3 py-1.5 rounded-full">
                                                    Apri
                                                </span>
                                            </div>
                                        </button>
                                    )
                                })}
                            </div>
                        </section>
                    )
                })}
            </div>
        </div>
    )
}

// ─────────────────────────────────────────────────────────────────────────────
// Root Lightbox — manages state + body scroll lock
// ─────────────────────────────────────────────────────────────────────────────
export default function Lightbox({ images, name, onClose }) {
    const [carouselIndex, setCarouselIndex] = useState(null) // null = grid, number = carousel

    // Lock body scroll whenever lightbox is open
    useEffect(() => {
        document.body.style.overflow = 'hidden'
        return () => { document.body.style.overflow = '' }
    }, [])

    // Escape from grid closes lightbox entirely; Carousel handles its own Escape to go back to grid
    useEffect(() => {
        if (carouselIndex !== null) return // carousel handles its own keys
        const onKey = (e) => { if (e.key === 'Escape') onClose() }
        window.addEventListener('keydown', onKey)
        return () => window.removeEventListener('keydown', onKey)
    }, [carouselIndex, onClose])

    return (
        <>
            {/* Layer 1: Categorized Grid */}
            <CategoryGrid
                images={images}
                name={name}
                onClose={onClose}
                onOpenCarousel={(idx) => setCarouselIndex(idx)}
            />

            {/* Layer 2: Carousel — mounts on top */}
            {carouselIndex !== null && (
                <Carousel
                    images={images}
                    startIndex={carouselIndex}
                    onClose={() => setCarouselIndex(null)} // ← back to grid
                />
            )}
        </>
    )
}
