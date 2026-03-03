import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { MapPin } from 'lucide-react'

const EXPERIENCES = [
    {
        id: 'natura',
        num: '01',
        title: 'Natura & Boschi',
        subtitle: 'A portata di mano',
        desc: 'Direttamente dalla struttura. Passeggiate semplici e rigeneranti tra querce e castagni. Birdwatching, raccolta erbe.',
        image: 'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1920&q=85',
        bg: '#2d3e2f',
    },
    {
        id: 'garda',
        num: '02',
        title: 'Lago di Garda',
        subtitle: 'A soli 10 minuti',
        desc: "Borghi pittoreschi come Malcesine, spiagge e relax, navigazione sul lago più grande d'Italia.",
        image: 'https://images.unsplash.com/photo-1438109382753-8368e7e1d7f7?auto=format&fit=crop&w=1920&q=85',
        bg: '#1e2e3e',
    },
    {
        id: 'baldo',
        num: '03',
        title: 'Monte Baldo',
        subtitle: "Il giardino botanico d'Europa",
        desc: "Paradiso del trekking, funivia panoramica, parapendio. Un'esperienza da cartolina sopra le nuvole.",
        image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1920&q=85',
        bg: '#2d3828',
    },
    {
        id: 'verona',
        num: '04',
        title: 'Verona',
        subtitle: 'A 30 minuti — Patrimonio UNESCO',
        desc: "La città di Romeo e Giulietta, l'Arena, storia e cultura millenaria. Un salto nel cuore della romanità.",
        image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=1920&q=85',
        bg: '#3a2218',
    },
]

const TOTAL = EXPERIENCES.length
const STEPS = TOTAL - 1   // number of transitions
const VH_PER_STEP = 600   // vh of scroll per card transition

export default function Experiences() {
    const wrapperRef = useRef(null)
    const cardsRef = useRef([])

    useEffect(() => {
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
            end: `+=${STEPS * VH_PER_STEP}vh`,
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

        // Refresh ScrollTrigger in più momenti per catturare il layout
        // finale dopo il caricamento lazy delle immagini delle sezioni precedenti
        const timers = [
            setTimeout(() => ScrollTrigger.refresh(), 100),
            setTimeout(() => ScrollTrigger.refresh(), 600),
            setTimeout(() => ScrollTrigger.refresh(), 1500),
        ]

        // Anche dopo window.load (se ancora non avvenuto)
        const onLoad = () => ScrollTrigger.refresh()
        if (document.readyState === 'complete') {
            ScrollTrigger.refresh()
        } else {
            window.addEventListener('load', onLoad)
        }

        return () => {
            st.kill()
            timers.forEach(clearTimeout)
            window.removeEventListener('load', onLoad)
        }
    }, [])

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
                        <div className="absolute inset-0 flex flex-col justify-end p-8 md:p-16 pb-16 md:pb-24 z-10">
                            <div className="max-w-3xl">
                                <span
                                    className="font-display-italic text-white/15 select-none block mb-2"
                                    style={{ fontSize: 'clamp(4rem, 12vw, 9rem)', lineHeight: 1 }}
                                >
                                    {exp.num}
                                </span>

                                <div className="flex items-center gap-2 mb-4">
                                    <MapPin className="w-4 h-4 text-argilla flex-shrink-0" strokeWidth={2} />
                                    <span className="font-heading text-xs font-semibold tracking-[0.2em] uppercase text-white/70">
                                        {exp.subtitle}
                                    </span>
                                </div>

                                <h2
                                    className="font-heading font-bold text-white leading-none tracking-tight mb-6"
                                    style={{ fontSize: 'clamp(2.5rem, 7vw, 6rem)' }}
                                >
                                    {exp.title}
                                </h2>

                                <p className="font-sans text-white/80 text-base md:text-lg leading-relaxed max-w-xl">
                                    {exp.desc}
                                </p>
                            </div>
                        </div>

                        {/* Progress dots */}
                        <div className="absolute bottom-8 right-8 md:right-16 flex gap-2 items-center z-10">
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
