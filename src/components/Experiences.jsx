import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { MapPin } from 'lucide-react'

import espBoschi from '../assets/webp3/ChatGPT Image 3 mar 2026, 14_00_55.webp';
import espGarda from '../assets/webp3/ChatGPT Image 3 mar 2026, 14_01_57.webp';
import espBaldo from '../assets/webp4/Hortus Europae.webp';
import espVerona from '../assets/webp3/hf_20260120_174717_4917f349-8fec-4c0e-8f76-a8420e6b9888 (2) (1).webp';

const EXPERIENCES = [
    {
        id: 'natura',
        num: '01',
        title: 'Natura & Boschi',
        subtitle: 'A portata di mano',
        desc: 'Direttamente dalla struttura. Passeggiate semplici e rigeneranti tra querce e castagni. Birdwatching, raccolta erbe.',
        image: espBoschi,
        bg: '#2d3e2f',
    },
    {
        id: 'garda',
        num: '02',
        title: 'Lago di Garda',
        subtitle: 'A soli 10 minuti',
        desc: "Borghi pittoreschi come Malcesine, spiagge e relax, navigazione sul lago più grande d'Italia.",
        image: espGarda,
        bg: '#1e2e3e',
    },
    {
        id: 'baldo',
        num: '03',
        title: 'Monte Baldo',
        subtitle: "Il giardino botanico d'Europa",
        desc: "Paradiso del trekking, funivia panoramica, parapendio. Un'esperienza da cartolina sopra le nuvole.",
        image: espBaldo,
        bg: '#2d3828',
    },
    {
        id: 'verona',
        num: '04',
        title: 'Verona',
        subtitle: 'A 30 minuti — Patrimonio UNESCO',
        desc: "La città di Romeo e Giulietta, l'Arena, storia e cultura millenaria. Un salto nel cuore della romanità.",
        image: espVerona,
        bg: '#3a2218',
    },
]

const TOTAL = EXPERIENCES.length
const STEPS = TOTAL - 1   // number of transitions

// ── Mobile: card statica full-height senza pin/scroll trigger ──
function ExperienceMobileCard({ exp, index }) {
    const ref = useRef(null)

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from(ref.current, {
                scrollTrigger: {
                    trigger: ref.current,
                    start: 'top 80%',
                    once: true,
                },
                y: 40,
                opacity: 0,
                duration: 0.9,
                ease: 'power3.out',
            })
        }, ref)
        return () => ctx.revert()
    }, [])

    return (
        <div
            ref={ref}
            className="relative w-full overflow-hidden"
            style={{ height: '90dvh', minHeight: '520px', backgroundColor: exp.bg }}
        >
            <img
                src={exp.image}
                alt={exp.title}
                className="absolute inset-0 w-full h-full object-cover"
                loading={index === 0 ? 'eager' : 'lazy'}
            />
            <div className="absolute inset-0 bg-corteccia/55" />
            <div className="absolute inset-0 bg-gradient-to-t from-corteccia/80 via-transparent to-transparent" />

            <div className="absolute inset-0 flex flex-col justify-end p-6 sm:p-8 pb-16 z-10">
                <span
                    className="font-display-italic text-white/15 select-none block mb-2 leading-none"
                    style={{ fontSize: 'clamp(3rem, 14vw, 6rem)' }}
                >
                    {exp.num}
                </span>
                <div className="flex items-center gap-2 mb-3">
                    <MapPin className="w-4 h-4 text-argilla flex-shrink-0" strokeWidth={2} />
                    <span className="font-heading text-[10px] font-semibold tracking-[0.2em] uppercase text-white/70">
                        {exp.subtitle}
                    </span>
                </div>
                <h2
                    className="font-heading font-bold text-white leading-[0.95] tracking-tight mb-4"
                    style={{ fontSize: 'clamp(2rem, 9vw, 3.5rem)' }}
                >
                    {exp.title}
                </h2>
                <p className="font-sans text-white/80 text-sm leading-relaxed max-w-xl">
                    {exp.desc}
                </p>
            </div>
        </div>
    )
}

export default function Experiences() {
    const wrapperRef = useRef(null)
    const cardsRef = useRef([])
    const isMobile = typeof window !== 'undefined' && window.innerWidth < 768

    useEffect(() => {
        // Su mobile niente pin scroll: ogni card è una sezione full-height in stack
        if (isMobile) return

        // Set all cards (except first) below viewport initially
        cardsRef.current.forEach((card, i) => {
            if (i > 0 && card) gsap.set(card, { yPercent: 100 })
        })

        // Single ScrollTrigger: pin the wrapper and drive all card animations
        // from its progress (0 → 1 over STEPS * 100vh of scroll).
        const st = ScrollTrigger.create({
            trigger: wrapperRef.current,
            pin: true,
            start: 'top top',
            end: `+=${STEPS * 600}vh`,
            invalidateOnRefresh: true,
            onUpdate(self) {
                const progress = self.progress       // 0..1 over the full pinned scroll
                const step = progress * STEPS        // 0..STEPS (float)

                cardsRef.current.forEach((card, i) => {
                    if (i === 0 || !card) return
                    // Card i slides in from yPercent 100→0 during step (i-1)→i
                    const cardProgress = Math.max(0, Math.min(1, step - (i - 1)))
                    gsap.set(card, { yPercent: 100 - cardProgress * 100 })
                })
            },
        })

        // Un solo refresh dopo il primo paint (era 3 timer + listener load)
        const timer = setTimeout(() => ScrollTrigger.refresh(), 300)

        return () => {
            st.kill()
            clearTimeout(timer)
        }
    }, [isMobile])

    // ── Mobile: stack di 4 sezioni full-height senza pin ──
    if (isMobile) {
        return (
            <section id="esperienze">
                {EXPERIENCES.map((exp, i) => (
                    <ExperienceMobileCard key={exp.id} exp={exp} index={i} />
                ))}
            </section>
        )
    }

    return (
        <section id="esperienze">
            <div
                ref={wrapperRef}
                className="relative overflow-hidden"
                style={{ height: '100dvh' }}
            >
                {EXPERIENCES.map((exp, i) => (
                    <div
                        key={exp.id}
                        ref={(el) => (cardsRef.current[i] = el)}
                        className="absolute inset-0 w-full h-full"
                        style={{ zIndex: i + 1, backgroundColor: exp.bg }}
                    >
                        {/* Image — bg color shows while it loads */}
                        <img
                            src={exp.image}
                            alt={exp.title}
                            className="absolute inset-0 w-full h-full object-cover"
                            loading={i === 0 ? 'eager' : 'lazy'}
                        />
                        <div className="absolute inset-0 bg-corteccia/60" />
                        <div className="absolute inset-0 bg-gradient-to-t from-corteccia/70 via-transparent to-transparent" />

                        {/* Content */}
                        <div className="absolute inset-0 flex flex-col justify-end p-6 sm:p-8 md:p-16 pb-20 md:pb-24 z-10">
                            <div className="max-w-3xl">
                                <span
                                    className="font-display-italic text-white/15 select-none block mb-2"
                                    style={{ fontSize: 'clamp(3rem, 12vw, 9rem)', lineHeight: 1 }}
                                >
                                    {exp.num}
                                </span>

                                <div className="flex items-center gap-2 mb-3 sm:mb-4">
                                    <MapPin className="w-4 h-4 text-argilla flex-shrink-0" strokeWidth={2} />
                                    <span className="font-heading text-[10px] sm:text-xs font-semibold tracking-[0.2em] uppercase text-white/70">
                                        {exp.subtitle}
                                    </span>
                                </div>

                                <h2
                                    className="font-heading font-bold text-white leading-[0.95] tracking-tight mb-4 sm:mb-6"
                                    style={{ fontSize: 'clamp(2rem, 8vw, 6rem)' }}
                                >
                                    {exp.title}
                                </h2>

                                <p className="font-sans text-white/80 text-sm sm:text-base md:text-lg leading-relaxed max-w-xl">
                                    {exp.desc}
                                </p>
                            </div>
                        </div>

                        {/* Progress dots */}
                        <div className="absolute bottom-6 right-6 sm:bottom-8 sm:right-8 md:right-16 flex gap-2 items-center z-10">
                            {EXPERIENCES.map((_, j) => (
                                <div
                                    key={j}
                                    className={`rounded-full transition-all duration-300 ${j === i ? 'w-8 h-0.5 bg-argilla' : 'w-2 h-0.5 bg-white/30'
                                        }`}
                                />
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </section>
    )
}
