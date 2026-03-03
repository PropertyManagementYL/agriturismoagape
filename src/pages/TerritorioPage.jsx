import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowRight } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

// ── Data ─────────────────────────────────────────────────────────────────────
const BLOCKS = [
    {
        id: 'boschi',
        label: 'Direttamente dalla struttura',
        title: 'Natura & Boschi',
        text: "Appena fuori dalla porta, sentieri tra i boschi vi invitano a perdervi nel silenzio. Passeggiate semplici e rigeneranti vi porteranno tra querce, castagni e prati selvatici, dove non e raro avvistare caprioli, volpi e rapaci in volo.",
        tags: ['Passeggiate nel bosco', 'Birdwatching', 'Osservazione della fauna', 'Raccolta erbe'],
        img: 'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1200&q=85',
        flip: false,
    },
    {
        id: 'garda',
        label: 'A soli 10 minuti',
        title: 'Lago di Garda',
        text: "Il piu grande lago d'Italia vi aspetta a pochi chilometri. Borghi pittoreschi come Malcesine, Torri del Benaco e Lazise offrono scorci da cartolina, spiagge tranquille e una tradizione gastronomica unica.",
        tags: ['Spiagge e relax', 'Piste ciclabili', 'Borghi storici', 'Navigazione'],
        img: 'https://images.unsplash.com/photo-1516483638261-f4dbaf036963?auto=format&fit=crop&w=1200&q=85',
        flip: true,
    },
    {
        id: 'baldo',
        label: 'Il giardino botanico d\'Europa',
        title: 'Monte Baldo',
        text: "Conosciuto per la sua straordinaria biodiversita, il Monte Baldo e un paradiso per gli amanti del trekking. La funivia da Malcesine vi porta in quota comodamente, regalandovi panorami mozzafiato.",
        tags: ['Trekking', 'Funivia panoramica', 'Parapendio', 'Mountain bike'],
        img: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=1200&q=85',
        flip: false,
    },
    {
        id: 'verona',
        label: 'A 30 minuti — Patrimonio UNESCO',
        title: 'Verona',
        text: "La citta di Romeo e Giulietta e un gioiello a breve distanza. L'Arena, la Casa di Giulietta, Piazza delle Erbe: un tuffo nella storia, nell'arte e nella cultura.",
        tags: ['Arena di Verona', 'Casa di Giulietta', 'Shopping', 'Gastronomia'],
        img: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=1200&q=85',
        flip: true,
    },
]

// ── Single editorial block ────────────────────────────────────────────────────
function EditorialBlock({ block }) {
    const ref = useRef(null)
    const imgRef = useRef(null)
    const textRef = useRef(null)

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Image slides in from its side
            gsap.from(imgRef.current, {
                x: block.flip ? 60 : -60,
                opacity: 0,
                duration: 1,
                ease: 'power3.out',
                scrollTrigger: { trigger: ref.current, start: 'top 78%', once: true },
            })
            // Text fades up slightly later
            gsap.from(textRef.current, {
                y: 40,
                opacity: 0,
                duration: 0.9,
                ease: 'power3.out',
                delay: 0.15,
                scrollTrigger: { trigger: ref.current, start: 'top 78%', once: true },
            })
        })
        return () => ctx.revert()
    }, [block.flip])

    return (
        <article
            ref={ref}
            className={`grid grid-cols-1 lg:grid-cols-2 gap-0 items-stretch min-h-[520px] overflow-hidden rounded-3xl shadow-sm`}
        >
            {/* Image column — conditionally ordered */}
            <div
                ref={imgRef}
                className={`relative overflow-hidden ${block.flip ? 'lg:order-2' : 'lg:order-1'}`}
                style={{ minHeight: '380px' }}
            >
                <img
                    src={block.img}
                    alt={block.title}
                    className="absolute inset-0 w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                    loading="lazy"
                />
                {/* Distance badge */}
                <div className="absolute top-5 left-5">
                    <span className="bg-white/90 backdrop-blur-sm font-heading text-[10px] font-semibold tracking-widest uppercase text-corteccia px-3.5 py-1.5 rounded-full shadow">
                        {block.label}
                    </span>
                </div>
            </div>

            {/* Text column */}
            <div
                ref={textRef}
                className={`flex flex-col justify-center px-10 py-14 bg-white ${block.flip ? 'lg:order-1' : 'lg:order-2'}`}
            >
                <h2
                    className="font-display-italic text-corteccia leading-none mb-5"
                    style={{ fontSize: 'clamp(2.8rem, 4.5vw, 4.5rem)' }}
                >
                    {block.title}
                </h2>
                <p className="font-sans text-corteccia/70 text-base md:text-lg leading-[1.8] mb-8">
                    {block.text}
                </p>
                {/* Activity pills */}
                <div className="flex flex-wrap gap-2">
                    {block.tags.map((tag) => (
                        <span
                            key={tag}
                            className="font-heading text-[10px] font-semibold tracking-[0.15em] uppercase px-3.5 py-1.5 rounded-full"
                            style={{ background: '#DDE4D6', color: '#1C1E1D' }}
                        >
                            {tag}
                        </span>
                    ))}
                </div>
            </div>
        </article>
    )
}

// ── Page ─────────────────────────────────────────────────────────────────────
export default function TerritorioPage() {
    const heroRef = useRef(null)
    const heroTextRef = useRef(null)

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

    return (
        <div className="min-h-screen bg-panna pt-24">

            {/* ── Hero ─────────────────────────────────────────────────────────── */}
            <div ref={heroRef} className="max-w-5xl mx-auto px-6 md:px-10 pt-16 pb-12 border-b border-salvia">
                <div className="flex items-center gap-4 mb-5">
                    <div className="w-10 h-px bg-argilla" />
                    <span className="font-heading text-xs font-semibold tracking-[0.25em] uppercase text-corteccia/50">
                        Esplora i dintorni
                    </span>
                </div>
                <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
                    <div>
                        <h1
                            className="font-display-italic text-corteccia leading-none mb-3"
                            style={{ fontSize: 'clamp(3rem, 6vw, 5rem)' }}
                        >
                            Il Territorio
                        </h1>
                        <p className="font-sans text-corteccia/60 text-lg max-w-md leading-relaxed">
                            Boschi, lago, montagna e cultura — tutto a portata di mano dall'agriturismo.
                        </p>
                    </div>
                    <div className="flex-shrink-0 text-right">
                        <p
                            className="font-display-italic text-oliva"
                            style={{ fontSize: 'clamp(2.5rem, 4vw, 3.5rem)', lineHeight: 1 }}
                        >
                            {BLOCKS.length}
                        </p>
                        <p className="font-heading text-xs font-semibold tracking-[0.2em] uppercase text-corteccia/40 mt-1">
                            Destinazioni
                        </p>
                    </div>
                </div>
            </div>

            {/* ── Editorial Blocks ───────────────────────────────────────────────── */}
            <div className="max-w-6xl mx-auto px-5 md:px-10 py-24 space-y-20">
                {BLOCKS.map((block) => (
                    <EditorialBlock key={block.id} block={block} />
                ))}
            </div>
        </div>
    )
}

