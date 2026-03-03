import { useEffect, useRef, useState, useCallback } from 'react'
import { gsap } from 'gsap'
import Lightbox from '../components/Lightbox'

// ── Gallery data ─────────────────────────────────────────────────────────────
const ALL_IMAGES = [
    // Esterni
    { url: 'https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&w=900&q=80', category: 'Esterni' },
    { url: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=900&q=80', category: 'Esterni' },
    { url: 'https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=900&q=80', category: 'Esterni' },
    { url: 'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=900&q=80', category: 'Natura' },
    { url: 'https://images.unsplash.com/photo-1629140727571-9b5c6f6267b4?auto=format&fit=crop&w=900&q=80', category: 'Esterni' },
    { url: 'https://images.unsplash.com/photo-1612965607446-25e1332775ae?auto=format&fit=crop&w=900&q=80', category: 'Esterni' },
    // Interni
    { url: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=900&q=80', category: 'Interni' },
    { url: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=900&q=80', category: 'Interni' },
    { url: 'https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=900&q=80', category: 'Interni' },
    { url: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=900&q=80', category: 'Interni' },
    { url: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=900&q=80', category: 'Interni' },
    { url: 'https://images.unsplash.com/photo-1560185007-cde436f6a4d0?auto=format&fit=crop&w=900&q=80', category: 'Interni' },
    { url: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=80', category: 'Interni' },
    // Natura
    { url: 'https://images.unsplash.com/photo-1516483638261-f4dbaf036963?auto=format&fit=crop&w=900&q=80', category: 'Natura' },
    { url: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=900&q=80', category: 'Natura' },
    { url: 'https://images.unsplash.com/photo-1583500557469-1fe1ad82a0f6?auto=format&fit=crop&w=900&q=80', category: 'Natura' },
    { url: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=900&q=80', category: 'Natura' },
    // Cucina / Sapori
    { url: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=900&q=80', category: 'Sapori' },
    { url: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=900&q=80', category: 'Sapori' },
    { url: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=900&q=80', category: 'Sapori' },
]

const FILTERS = ['Tutti', 'Esterni', 'Interni', 'Natura', 'Sapori']

// Column heights for masonry — approximate distribution
const COLUMNS = 3

function splitIntoColumns(images, cols) {
    const result = Array.from({ length: cols }, () => [])
    images.forEach((img, i) => result[i % cols].push({ img, globalIdx: i }))
    return result
}

export default function GalleryPage() {
    const [activeFilter, setActiveFilter] = useState('Tutti')
    const [lightboxImages, setLightboxImages] = useState(null) // null = closed
    const [lightboxStart, setLightboxStart] = useState(0)
    const heroRef = useRef(null)
    const gridRef = useRef(null)

    const filtered = activeFilter === 'Tutti'
        ? ALL_IMAGES
        : ALL_IMAGES.filter((img) => img.category === activeFilter)

    // Re-index for lightbox (lightbox needs its own list = filtered list)
    const openLightbox = useCallback((idx) => {
        setLightboxImages(filtered)
        setLightboxStart(idx)
    }, [filtered])

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from(heroRef.current, { y: 40, opacity: 0, duration: 0.9, ease: 'power3.out', delay: 0.1 })
        })
        return () => ctx.revert()
    }, [])

    // Animate grid when filter changes
    useEffect(() => {
        if (!gridRef.current) return
        gsap.fromTo(
            gridRef.current.querySelectorAll('.gallery-thumb'),
            { opacity: 0, scale: 0.96 },
            { opacity: 1, scale: 1, duration: 0.4, ease: 'power2.out', stagger: 0.04 }
        )
    }, [activeFilter])

    const columns = splitIntoColumns(filtered, COLUMNS)

    return (
        <div className="min-h-screen bg-panna pt-24">

            {/* Lightbox */}
            {lightboxImages && (
                <Lightbox
                    images={lightboxImages}
                    name="Galleria Agape"
                    onClose={() => setLightboxImages(null)}
                />
            )}

            {/* ── Hero ────────────────────────────────────────────────────────────── */}
            <div ref={heroRef} className="max-w-5xl mx-auto px-6 md:px-10 pt-16 pb-12 border-b border-salvia">
                <div className="flex items-center gap-4 mb-5">
                    <div className="w-10 h-px bg-argilla" />
                    <span className="font-heading text-xs font-semibold tracking-[0.25em] uppercase text-corteccia/50">
                        Fotografie
                    </span>
                </div>
                <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
                    <div>
                        <h1
                            className="font-display-italic text-corteccia leading-none mb-3"
                            style={{ fontSize: 'clamp(3rem, 6vw, 5rem)' }}
                        >
                            Galleria
                        </h1>
                        <p className="font-sans text-corteccia/60 text-lg max-w-md leading-relaxed">
                            L'essenza di Agape in immagini. Esplora ogni angolo.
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
                            {filtered.length === 1 ? 'Fotografia' : 'Fotografie'}
                        </p>
                    </div>
                </div>
            </div>

            {/* ── Filter bar ─────────────────────────────────────────────────────── */}
            <div className="max-w-6xl mx-auto px-6 md:px-10 pt-10 pb-4 flex flex-wrap gap-2">
                {FILTERS.map((f) => (
                    <button
                        key={f}
                        onClick={() => setActiveFilter(f)}
                        className={`font-heading text-xs font-semibold tracking-[0.15em] uppercase px-5 py-2.5 rounded-full transition-all duration-200 ${activeFilter === f
                            ? 'bg-corteccia text-white shadow'
                            : 'bg-salvia/60 text-corteccia hover:bg-salvia'
                            }`}
                    >
                        {f}
                    </button>
                ))}
                <span className="ml-auto font-heading text-xs text-corteccia/40 self-center">
                    {filtered.length} foto
                </span>
            </div>

            {/* ── Masonry Grid ────────────────────────────────────────────────────── */}
            <div ref={gridRef} className="max-w-6xl mx-auto px-6 md:px-10 pb-20">
                <div className="grid grid-cols-2 lg:grid-cols-3 gap-3">
                    {columns.map((col, ci) => (
                        <div key={ci} className="flex flex-col gap-3">
                            {col.map(({ img, globalIdx }) => (
                                <button
                                    key={img.url}
                                    className="gallery-thumb relative overflow-hidden rounded-xl group focus:outline-none focus:ring-2 focus:ring-argilla cursor-pointer"
                                    style={{ aspectRatio: globalIdx % 3 === 0 ? '4/5' : '4/3' }}
                                    onClick={() => openLightbox(globalIdx)}
                                >
                                    <img
                                        src={img.url}
                                        alt={img.category}
                                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                                        loading="lazy"
                                    />
                                    {/* Hover overlay */}
                                    <div className="absolute inset-0 bg-corteccia/0 group-hover:bg-corteccia/20 transition-colors duration-300 flex items-end p-3">
                                        <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 font-heading text-[10px] font-semibold tracking-widest uppercase text-white bg-black/50 px-2.5 py-1 rounded-full backdrop-blur-sm">
                                            {img.category}
                                        </span>
                                    </div>
                                </button>
                            ))}
                        </div>
                    ))}
                </div>
            </div>

        </div>
    )
}
