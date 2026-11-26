import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowRight } from 'lucide-react'

import espImg1 from '../assets/webp3/ChatGPT Image 3 mar 2026, 14_03_06.webp';
import espImg2 from '../assets/webp3/hf_20260120_174717_4917f349-8fec-4c0e-8f76-a8420e6b9888 (2) (1).webp';
import espImg3 from '../assets/webp3/ChatGPT Image 3 mar 2026, 14_01_57.webp';
import espImg4 from '../assets/webp3/ChatGPT Image 3 mar 2026, 14_00_55.webp';

gsap.registerPlugin(ScrollTrigger)

// ── Data ─────────────────────────────────────────────────────────────────────
const BLOCKS = [
    {
        id: 'incontri',
        label: 'principali distanze',
        title: 'INCONTRI EMOZIONANTI',
        text: "Goditi una rilassante passeggiata nei nostri boschi, caratterizzati da una grande varietà di fauna selvatica: potrai incontrare caprioli, scoiattoli e la nostra simpatica volpe.",
        tags: ['Passeggiate nel bosco', 'Birdwatching', 'Osservazione della fauna', 'Natura'],
        img: espImg1,
        flip: false,
    },
    {
        id: 'verona',
        label: 'principali distanze',
        title: 'ALLA SCOPERTA DI VERONA',
        text: "Verona è una città di storia, cultura e mondanità, dichiarata Patrimonio Mondiale dell'UNESCO. È famosa in tutto il mondo come patria di Romeo e Giulietta, ma ha anche molto da offrire: dalla vivace scena operistica all'enogastronomia tradizionale, i suoi territori urbani ed extraurbani sono ricchi di tesori culturali. È un luogo di grandi tradizioni che non si può perdere.",
        tags: ['Storia e Cultura', 'Patrimonio UNESCO', 'Enogastronomia', 'Opera'],
        img: espImg2,
        flip: true,
    },
    {
        id: 'garda',
        label: 'principali distanze',
        title: 'PAESAGGI DEL LAGO DI GARDA',
        text: "Tra le sue sponde sorgono innumerevoli città interessanti e borghi con maestosi castelli. Non mancano i punti panoramici con vista sul lago raggiungibili con percorsi a piedi o in bici. Poi come dimenticare i parchi della sponda veronese, un’area di divertimento per tutti, grandi e piccini.",
        tags: ['Borghi e Castelli', 'Punti Panoramici', 'Bici e Trekking', 'Parchi Divertimento'],
        img: espImg3,
        flip: false,
    },
    {
        id: 'boschi',
        label: 'principali distanze',
        title: 'PASSEGGIATE NEI BOSCHI',
        text: "Immergiti nei fitti boschi del Parco Naturale del Monte Baldo. Un vero paradiso per gli amanti delle escursioni, del trekking e delle passeggiate da fare su sentieri panoramici con vista sul lago di Garda. Un'escursione giornaliera ti darà l'opportunità di godere del panorama in una delle caratteristiche malghe, degustando i prodotti tipici locali.",
        tags: ['Escursioni', 'Trekking panoramico', 'Monte Baldo', 'Malghe e Degustazioni'],
        img: espImg4,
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
            className={`grid grid-cols-1 lg:grid-cols-2 gap-0 items-stretch lg:min-h-[520px] overflow-hidden rounded-3xl shadow-sm`}
        >
            {/* Image column — conditionally ordered */}
            <div
                ref={imgRef}
                className={`relative overflow-hidden h-64 sm:h-80 lg:h-auto lg:min-h-[380px] ${block.flip ? 'lg:order-2' : 'lg:order-1'}`}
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
            <div ref={heroRef} className="max-w-5xl mx-auto px-5 sm:px-6 md:px-10 pt-12 sm:pt-16 pb-10 sm:pb-12 border-b border-salvia">
                <div className="flex items-center gap-4 mb-5">
                    <div className="w-10 h-px bg-argilla" />
                    <span className="font-heading text-xs font-semibold tracking-[0.25em] uppercase text-corteccia/50">
                        SCOPRI
                    </span>
                </div>
                <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
                    <div>
                        <h1
                            className="font-display-italic text-corteccia leading-[0.95] mb-3"
                            style={{ fontSize: 'clamp(2.4rem, 8vw, 5rem)' }}
                        >
                            ESPERIENZE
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

