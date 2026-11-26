import { useEffect, useRef, useState, useCallback } from 'react'
import { gsap } from 'gsap'
import Lightbox from '../components/Lightbox'

import w1_17_05_36 from '../assets/webp/ChatGPT Image 1 mar 2026, 17_05_36.webp';
import w1_17_15_50 from '../assets/webp/ChatGPT Image 1 mar 2026, 17_15_50.webp';
import w1_17_16_03 from '../assets/webp/ChatGPT Image 1 mar 2026, 17_16_03.webp';
import w1_17_19_04 from '../assets/webp/ChatGPT Image 1 mar 2026, 17_19_04.webp';
import w1_17_21_34 from '../assets/webp/ChatGPT Image 1 mar 2026, 17_21_34.webp';
import w1_17_29_01 from '../assets/webp/ChatGPT Image 1 mar 2026, 17_29_01.webp';
import w1_17_34_46 from '../assets/webp/ChatGPT Image 1 mar 2026, 17_34_46.webp';
import w1_17_37_13 from '../assets/webp/ChatGPT Image 1 mar 2026, 17_37_13.webp';
import w1_17_42_34 from '../assets/webp/ChatGPT Image 1 mar 2026, 17_42_34.webp';
import w1_18_02_36 from '../assets/webp/ChatGPT Image 1 mar 2026, 18_02_36.webp';
import w1_18_14_46 from '../assets/webp/ChatGPT Image 1 mar 2026, 18_14_46.webp';
import w1_18_15_56 from '../assets/webp/ChatGPT Image 1 mar 2026, 18_15_56.webp';
import w1_18_21_40 from '../assets/webp/ChatGPT Image 1 mar 2026, 18_21_40.webp';
import w1_18_23_53 from '../assets/webp/ChatGPT Image 1 mar 2026, 18_23_53.webp';

import w2_18_29_49 from '../assets/webp2/ChatGPT-Image-1-mar-2026_-18_29_49.webp';
import w2_18_31_54 from '../assets/webp2/ChatGPT-Image-1-mar-2026_-18_31_54.webp';
import w2_18_46_41 from '../assets/webp2/ChatGPT-Image-1-mar-2026_-18_46_41.webp';
import w2_18_51_15 from '../assets/webp2/ChatGPT-Image-1-mar-2026_-18_51_15.webp';
import w2_20_28_40 from '../assets/webp2/ChatGPT-Image-1-mar-2026_-20_28_40.webp';
import w2_20_31_58 from '../assets/webp2/ChatGPT-Image-1-mar-2026_-20_31_58.webp';
import w2_20_34_48 from '../assets/webp2/ChatGPT-Image-1-mar-2026_-20_34_48.webp';
import w2_20_41_07 from '../assets/webp2/ChatGPT-Image-1-mar-2026_-20_41_07.webp';

import w3_14_03_06 from '../assets/webp3/ChatGPT Image 3 mar 2026, 14_03_06.webp';
import w3_14_00_55 from '../assets/webp3/ChatGPT Image 3 mar 2026, 14_00_55.webp';
// ── Gallery data ─────────────────────────────────────────────────────────────
const ALL_IMAGES = [
    // Esterni
    { url: w1_17_05_36, category: 'Esterni' },
    { url: w1_18_21_40, category: 'Esterni' },
    { url: w1_18_23_53, category: 'Esterni' },
    { url: w2_20_34_48, category: 'Esterni' },
    // Interni
    { url: w1_17_15_50, category: 'Interni' },
    { url: w1_17_16_03, category: 'Interni' },
    { url: w1_17_19_04, category: 'Interni' },
    { url: w1_17_21_34, category: 'Interni' },
    { url: w1_17_29_01, category: 'Interni' },
    { url: w1_17_34_46, category: 'Interni' },
    { url: w1_17_37_13, category: 'Interni' },
    { url: w1_17_42_34, category: 'Interni' },
    { url: w1_18_02_36, category: 'Interni' },
    { url: w1_18_14_46, category: 'Interni' },
    { url: w1_18_15_56, category: 'Interni' },
    { url: w2_18_29_49, category: 'Interni' },
    { url: w2_18_31_54, category: 'Interni' },
    { url: w2_18_46_41, category: 'Interni' },
    { url: w2_18_51_15, category: 'Interni' },
    { url: w2_20_28_40, category: 'Interni' },
    { url: w2_20_31_58, category: 'Interni' },
    // Natura
    { url: w2_20_41_07, category: 'Natura' },
    { url: w3_14_03_06, category: 'Natura' },
    { url: w3_14_00_55, category: 'Natura' },
]

const FILTERS = ['Tutti', 'Esterni', 'Interni', 'Natura']

function splitIntoColumns(images, cols) {
    const result = Array.from({ length: cols }, () => [])
    images.forEach((img, i) => result[i % cols].push({ img, globalIdx: i }))
    return result
}

function useColumnCount() {
    const [cols, setCols] = useState(() => {
        if (typeof window === 'undefined') return 3
        const w = window.innerWidth
        if (w >= 1024) return 3
        if (w >= 640) return 2
        return 1
    })
    useEffect(() => {
        const update = () => {
            const w = window.innerWidth
            if (w >= 1024) setCols(3)
            else if (w >= 640) setCols(2)
            else setCols(1)
        }
        window.addEventListener('resize', update)
        return () => window.removeEventListener('resize', update)
    }, [])
    return cols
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

    const cols = useColumnCount()
    const columns = splitIntoColumns(filtered, cols)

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
            <div ref={heroRef} className="max-w-5xl mx-auto px-5 sm:px-6 md:px-10 pt-12 sm:pt-16 pb-10 sm:pb-12 border-b border-salvia">
                <div className="flex items-center gap-4 mb-5">
                    <div className="w-10 h-px bg-argilla" />
                    <span className="font-heading text-xs font-semibold tracking-[0.25em] uppercase text-corteccia/50">
                        Fotografie
                    </span>
                </div>
                <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
                    <div>
                        <h1
                            className="font-display-italic text-corteccia leading-[0.95] mb-3"
                            style={{ fontSize: 'clamp(2.4rem, 8vw, 5rem)' }}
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
            <div ref={gridRef} className="max-w-6xl mx-auto px-4 sm:px-6 md:px-10 pb-20">
                <div
                    className="grid gap-3"
                    style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}
                >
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
