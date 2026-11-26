import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Plane, Train, Bus, Clock, MapPin, Mountain, Bike, Waves, UtensilsCrossed, Landmark, ChevronRight } from 'lucide-react'

import baiaStancaImg from '../assets/webp4/Baia Stanca.webp';
import fieraMontebaldinaImg from '../assets/webp4/Fiera Montebaldina.webp';
import funiviaImg from '../assets/webp4/Funivia.webp';
import hortusEuropaeImg from '../assets/webp4/Hortus Europae.webp';
import platanoImg from '../assets/webp4/Il Platano dei 100 Bersaglieri.webp';
import lidoBrancolinoImg from '../assets/webp4/Lido Bagni Brancolino.webp';
import santuarioImg from '../assets/webp4/Santuario della Madonna della Corona.webp';
import spiaggiaGiamaicaImg from '../assets/webp4/Spiaggia Giamaica.webp';
// TODO: sostituire con foto reale Baia delle Sirene
import baiaSireneImg from '../assets/sito/dintorni/09-garda.jpg';

gsap.registerPlugin(ScrollTrigger)

// ── Data ──────────────────────────────────────────────────────────────────────

const TRANSPORT = [
    {
        icon: Plane,
        title: 'In Aereo',
        sub: 'Aeroporto Valerio Catullo — Verona',
        distance: '34,5 km',
        time: '~34 min',
        details: [
            'Auto a noleggio: 6–8€ (pedaggi + carburante)',
            'Taxi diretto: 40–55€',
        ],
    },
    {
        icon: Train,
        title: 'In Treno',
        sub: 'Stazione di Verona Porta Nuova',
        distance: '46,3 km',
        time: '~35 min in auto',
        details: [
            'Taxi diretto: Zaupa Srl o Radio Taxi Verona',
            'Dal centro storico: ~35 minuti in auto',
        ],
    },
    {
        icon: Bus,
        title: 'In Autobus',
        sub: 'ATV Linea Extraurbana 471',
        distance: 'Fermata a Pazzon',
        time: 'Opzione green ♻',
        details: [
            'Fermata dedicata proprio a Pazzon',
            'Ideale per percorsi lineari senza auto',
            'Coincidenze dirette per le spiagge del Garda',
        ],
    },
]

const DISTANCES = [
    { place: 'Costermano sul Garda', dist: '5,0 km', time: '~8 min', note: 'Cimitero Militare Tedesco, panorama storico' },
    { place: 'Garda (Centro)', dist: '8,7 km', time: '13–19 min', note: 'Spiagge, porto, navigazione e traghetti' },
    { place: 'San Giorgio di Valpolicella', dist: '9,0 km', time: '~15 min', note: 'Borghi storici & Percorsi Amarone' },
    { place: 'Parco Cascate di Molina', dist: '9,0 km', time: '~15 min', note: 'Riserva naturale, perfetta per famiglie' },
    { place: 'Gardaland', dist: '~7,7 km', time: '~18 min', note: 'Il parco divertimenti più famoso d\'Italia' },
    { place: 'Verona (Piazza Bra / Arena)', dist: '35,3 km', time: '37–40 min', note: 'Patrimonio UNESCO, Arena, Romeo e Giulietta' },
]

const TRAILS = [
    {
        label: 'A piedi — Facile',
        name: 'Valle del Tasso',
        dist: '4,2 km',
        time: '1h 50min',
        elev: '+176m',
        note: 'Anello da via Feniletti. Ospita la mostra "Sentieri nell\'Arte". Perfetto per famiglie.',
        color: 'text-oliva',
        bg: 'bg-oliva/8',
    },
    {
        label: 'A piedi — Esperta',
        name: 'Alta Via C13 → Rifugio Telegrafo',
        dist: '~20 km',
        time: '~6h',
        elev: '+2.200m',
        note: 'Dai pascoli di Malga Ime al Rifugio Telegrafo. Per atleti preparati.',
        color: 'text-argilla',
        bg: 'bg-argilla/8',
    },
    {
        label: 'Mountain Bike — Difficile',
        name: 'Caprino Veronese Loop (MTB)',
        dist: '27,3 km',
        time: 'Variabile',
        elev: 'STS Difficile',
        note: 'Single-track tecnici e balconate con viste mozzafiato sul Lago di Garda.',
        color: 'text-corteccia',
        bg: 'bg-salvia/60',
    },
    {
        label: 'Cicloturismo — Epico',
        name: 'Tour del Monte Baldo',
        dist: '116,9 km',
        time: 'Intera giornata',
        elev: '+2.300m',
        note: 'Anello su strada per cicloamatori evoluti. Panorami indimenticabili.',
        color: 'text-corteccia',
        bg: 'bg-salvia/60',
    },
]

const BEACHES = [
    {
        name: 'Lido Bagni Brancolino',
        location: 'Torri del Benaco',
        note: 'Ideale per famiglie: ghiaia fine, parcheggio e bar.',
        image: lidoBrancolinoImg,
    },
    {
        name: 'Baia Stanca',
        location: 'Torri del Benaco',
        note: 'Insenatura di sassi chiari. Noleggio lettini e tavole da SUP.',
        image: baiaStancaImg,
    },
    {
        name: 'Spiaggia Giamaica',
        location: 'Sirmione',
        note: 'Lastroni di roccia bianca sott\'acqua, colore azzurro caraibico.',
        image: spiaggiaGiamaicaImg,
    },
    {
        name: 'Baia delle Sirene',
        location: 'Punta San Vigilio — Garda',
        note: 'Piccola baia dalle acque cristalline accanto a Punta San Vigilio. Spiaggia di ciottoli incorniciata da ulivi, ideale per famiglie.',
        image: baiaSireneImg,
        featured: true,
    },
]

const FOOD = [
    { name: 'Monte Veronese DOP', desc: 'Formaggio di malga: dolce (latte intero) o stagionato d\'allevo, perfetto con l\'Amarone.' },
    { name: 'Olio EVO Garda DOP', desc: 'Leggero e fruttato, ideale sul pesce di lago appena pescato.' },
    { name: 'Radicchio di Verona IGP', desc: 'Protagonista assoluto della cucina rustica invernale.' },
    { name: 'Amarone della Valpolicella', desc: 'Il vino nobile a pochi chilometri. Cantine storiche visitabili.' },
]

const RESTAURANTS = [
    {
        name: 'Al Vecchio Forno',
        location: 'Piazza Don G. Roncari — Pazzon',
        note: 'Il nostro vicino di casa. Cucina genuina in un antico forno: polenta, cacciagione, vini locali.',
        type: 'Km 0',
        typeColor: 'bg-oliva/15 text-oliva',
    },
    {
        name: 'Agriturismo Malga Ime',
        location: 'In quota — Monte Baldo',
        note: 'Degusta i formaggi letteralmente a pochi metri dai pascoli. Vista sul Garda.',
        type: 'In quota',
        typeColor: 'bg-argilla/12 text-argilla',
    },
    {
        name: 'Casa Perbellini',
        location: 'Verona',
        note: 'Fine dining d\'eccellenza. Stella Michelin nel cuore di Verona.',
        type: 'Fine dining',
        typeColor: 'bg-corteccia/10 text-corteccia',
    },
]

const CULTURE = [
    {
        name: 'Il Platano dei 100 Bersaglieri',
        note: 'Il platano più grande d\'Italia, piantato nel 1370. Nel 1937, 100 bersaglieri si nascosero tra i suoi rami durante un\'esercitazione.',
        image: platanoImg,
    },
    {
        name: 'Santuario della Madonna della Corona',
        note: 'Incastonato nella roccia a strapiombo sulla Val d\'Adige. Uno dei santuari più audaci del mondo.',
        image: santuarioImg,
    },
]

const GUIDES = [
    { name: 'Equipe Natura', desc: 'Guide ambientali: Hard Trek, MTB, passeggiate leisure e gestione Rifugio Telegrafo.' },
    { name: 'Guide AIGAE', desc: 'Turismo storico-rurale alla scoperta delle antiche malghe del Baldo.' },
    { name: 'Xadventure', desc: 'Adrenalina pura: Canyoning nelle gole del Baldo (Brentino Belluno).' },
]

// ── Reusable section header ───────────────────────────────────────────────────
function SectionHeader({ eyebrow, title, subtitle }) {
    return (
        <div className="mb-12">
            <div className="flex items-center gap-4 mb-4">
                <div className="w-8 h-px bg-argilla" />
                <span className="font-heading text-[10px] font-semibold tracking-[0.3em] uppercase text-argilla/80">
                    {eyebrow}
                </span>
            </div>
            <h2
                className="font-heading font-bold text-corteccia leading-none tracking-tight"
                style={{ fontSize: 'clamp(2rem, 4.5vw, 3.5rem)' }}
            >
                {title}
                {subtitle && (
                    <span className="font-display-italic font-normal text-oliva ml-3">
                        {subtitle}
                    </span>
                )}
            </h2>
        </div>
    )
}

// ── Fade-in wrapper ───────────────────────────────────────────────────────────
function FadeIn({ children, delay = 0, className = '' }) {
    const ref = useRef(null)
    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from(ref.current, {
                y: 40, opacity: 0, duration: 0.85, ease: 'power3.out', delay,
                scrollTrigger: { trigger: ref.current, start: 'top 88%', once: true },
            })
        }, ref)
        return () => ctx.revert()
    }, [delay])
    return <div ref={ref} className={className}>{children}</div>
}

// ── Trail editorial row ───────────────────────────────────────────────────────
function TrailRow({ trail: t, index }) {
    const rowRef = useRef(null)
    const [hovered, setHovered] = useState(false)

    return (
        <div
            ref={rowRef}
            className="group cursor-default"
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
        >
            {/* Divider */}
            <div
                className="w-full h-px transition-colors duration-500 mb-6"
                style={{ background: hovered ? '#7A9E7C' : 'rgba(26,43,28,0.12)' }}
            />
            <div className="grid grid-cols-[auto_1fr] md:grid-cols-[auto_1fr_auto] items-start gap-4 md:gap-10 pb-6">
                {/* Number */}
                <div
                    className="font-display-italic leading-none select-none transition-colors duration-500 w-12 md:w-20 pt-1"
                    style={{
                        fontSize: 'clamp(2rem, 5vw, 4.5rem)',
                        color: hovered ? 'rgba(45,90,61,0.65)' : 'rgba(26,43,28,0.18)',
                    }}
                >
                    {String(index + 1).padStart(2, '0')}
                </div>

                {/* Content */}
                <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2 mb-2">
                        <span
                            className="font-heading text-[9px] font-semibold tracking-[0.25em] uppercase px-2.5 py-1 rounded-full transition-colors duration-300"
                            style={{
                                background: hovered ? 'rgba(122,158,124,0.18)' : 'rgba(26,43,28,0.07)',
                                color: hovered ? '#2D5A3D' : 'rgba(26,43,28,0.55)',
                            }}
                        >
                            {t.label}
                        </span>
                    </div>
                    <h3
                        className="font-heading font-bold text-corteccia leading-tight mb-3 transition-colors duration-300"
                        style={{
                            fontSize: 'clamp(1.1rem, 2.2vw, 1.5rem)',
                            color: hovered ? '#1A2B1C' : '#1A2B1C',
                        }}
                    >
                        {t.name}
                    </h3>
                    <p className="font-sans text-corteccia/55 text-sm leading-relaxed max-w-lg mb-3">{t.note}</p>
                    {/* Stats — inline on mobile */}
                    <div className="md:hidden flex flex-wrap items-center gap-x-4 gap-y-1.5">
                        <span className="flex items-center gap-1.5 font-heading text-xs font-semibold text-corteccia/55">
                            <Mountain className="w-3.5 h-3.5" />{t.elev}
                        </span>
                        <span className="flex items-center gap-1.5 font-heading text-xs text-corteccia/45">
                            <Bike className="w-3.5 h-3.5" />{t.dist}
                        </span>
                        <span className="flex items-center gap-1.5 font-heading text-xs text-corteccia/45">
                            <Clock className="w-3.5 h-3.5" />{t.time}
                        </span>
                    </div>
                </div>

                {/* Stats — right column on desktop */}
                <div className="hidden md:flex flex-col items-end gap-2 pt-1">
                    <span className="flex items-center gap-1.5 font-heading text-xs font-semibold text-corteccia/50">
                        <Mountain className="w-3.5 h-3.5" />{t.elev}
                    </span>
                    <span className="flex items-center gap-1.5 font-heading text-xs text-corteccia/40">
                        <Bike className="w-3.5 h-3.5" />{t.dist}
                    </span>
                    <span className="flex items-center gap-1.5 font-heading text-xs text-corteccia/40">
                        <Clock className="w-3.5 h-3.5" />{t.time}
                    </span>
                </div>
            </div>
        </div>
    )
}

// ── Main Page ─────────────────────────────────────────────────────────────────
export default function LocalGuidePage() {
    const heroRef = useRef(null)

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from(heroRef.current.children, {
                y: 30, opacity: 0, duration: 0.8, ease: 'power3.out', stagger: 0.12, delay: 0.1,
            })
        }, heroRef)
        return () => ctx.revert()
    }, [])

    return (
        <div className="min-h-screen bg-panna pt-24">

            {/* ── Hero ── */}
            <div ref={heroRef} className="max-w-5xl mx-auto px-5 sm:px-6 md:px-10 pt-12 sm:pt-16 pb-10 sm:pb-12 border-b border-salvia">
                <div className="flex items-center gap-4 mb-5">
                    <div className="w-10 h-px bg-argilla" />
                    <span className="font-heading text-xs font-semibold tracking-[0.25em] uppercase text-corteccia/50">
                        Guida pratica al territorio
                    </span>
                </div>
                <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
                    <div>
                        <h1
                            className="font-display-italic text-corteccia leading-[0.95] mb-3"
                            style={{ fontSize: 'clamp(2.4rem, 8vw, 5rem)' }}
                        >
                            Caprino Veronese
                        </h1>
                        <p className="font-sans text-corteccia/60 text-lg max-w-lg leading-relaxed">
                            Come arrivare, cosa visitare, dove mangiare e le migliori esperienze
                            tra il Monte Baldo e il Lago di Garda.
                        </p>
                    </div>
                    <div className="flex-shrink-0 flex items-center gap-2 text-corteccia/40">
                        <MapPin className="w-4 h-4 text-argilla" />
                        <span className="font-heading text-xs tracking-widest uppercase">Via Feniletti 170, Pazzon</span>
                    </div>
                </div>
            </div>

            {/* ── COME ARRIVARE ── */}
            <section className="py-24 bg-panna">
                <div className="max-w-5xl mx-auto px-6 md:px-10">
                    <FadeIn>
                        <SectionHeader eyebrow="Logistica" title="Come" subtitle="Arrivare" />
                        <p className="font-sans text-corteccia/55 text-base leading-relaxed mb-12 max-w-xl -mt-4">
                            Nonostante la posizione immersa nella natura, raggiungerci è semplice e veloce
                            con qualsiasi mezzo.
                        </p>
                    </FadeIn>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                        {TRANSPORT.map((t, i) => (
                            <FadeIn key={t.title} delay={i * 0.1}>
                                <div className="h-full bg-white border border-salvia hover:border-argilla/30 rounded-2xl p-5 sm:p-7 shadow-sm hover:shadow-md transition-all duration-400 group">
                                    <div className="w-10 h-10 rounded-xl bg-argilla/10 flex items-center justify-center mb-5 group-hover:bg-argilla/15 transition-colors duration-300">
                                        <t.icon className="w-5 h-5 text-argilla" strokeWidth={1.5} />
                                    </div>
                                    <p className="font-heading text-[9px] font-semibold tracking-[0.25em] uppercase text-corteccia/40 mb-1">{t.sub}</p>
                                    <h3 className="font-heading font-bold text-corteccia text-xl mb-1">{t.title}</h3>
                                    <div className="flex items-center gap-3 mb-5 pb-5 border-b border-salvia">
                                        <span className="font-heading text-xs font-semibold text-argilla tracking-wide">{t.distance}</span>
                                        <span className="text-corteccia/20">·</span>
                                        <span className="font-heading text-xs text-corteccia/50">{t.time}</span>
                                    </div>
                                    <ul className="space-y-2.5">
                                        {t.details.map((d, j) => (
                                            <li key={j} className="flex items-start gap-2 font-sans text-sm text-corteccia/60 leading-snug">
                                                <ChevronRight className="w-3 h-3 mt-0.5 text-argilla/50 flex-shrink-0" />
                                                {d}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </FadeIn>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── DISTANZE ── */}
            <section className="py-24 bg-salvia/25">
                <div className="max-w-5xl mx-auto px-6 md:px-10">
                    <FadeIn>
                        <SectionHeader eyebrow="Posizione strategica" title="Le Distanze" subtitle="in auto" />
                    </FadeIn>
                    <FadeIn delay={0.1}>
                        <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
                            {DISTANCES.map((d, i) => (
                                <div
                                    key={i}
                                    className={`group grid grid-cols-[1fr_auto] md:grid-cols-[1fr_auto_auto] items-center gap-3 md:gap-8 px-4 sm:px-7 py-4 sm:py-5 hover:bg-panna/60 transition-colors duration-300 ${i < DISTANCES.length - 1 ? 'border-b border-salvia/70' : ''}`}
                                >
                                    <div className="min-w-0">
                                        <p className="font-heading font-semibold text-corteccia text-sm sm:text-base">{d.place}</p>
                                        <p className="font-sans text-corteccia/45 text-xs sm:text-sm mt-0.5">{d.note}</p>
                                        {/* Tempo inline su mobile */}
                                        <p className="md:hidden flex items-center gap-1.5 text-corteccia/45 mt-1.5">
                                            <Clock className="w-3 h-3" />
                                            <span className="font-heading text-[11px] font-semibold tracking-wide">{d.time}</span>
                                        </p>
                                    </div>
                                    <div className="hidden md:flex items-center gap-1.5 text-corteccia/40">
                                        <Clock className="w-3.5 h-3.5" />
                                        <span className="font-heading text-xs font-semibold tracking-wide whitespace-nowrap">{d.time}</span>
                                    </div>
                                    <span className="font-display-italic text-oliva text-xl sm:text-2xl leading-none whitespace-nowrap">{d.dist}</span>
                                </div>
                            ))}
                        </div>
                    </FadeIn>
                </div>
            </section>

            {/* ── TREKKING & BIKE ── */}
            <section className="py-24 bg-panna">
                <div className="max-w-5xl mx-auto px-6 md:px-10">
                    <FadeIn>
                        <SectionHeader eyebrow="Monte Baldo · Hortus Europae" title="Trekking" subtitle="& Bike" />
                        <p className="font-sans text-corteccia/60 leading-relaxed mb-12 -mt-4 max-w-xl">
                            Ai piedi dell'"Hortus Europae" — percorsi per ogni livello,
                            dalle passeggiate familiari alle imprese alpine.
                        </p>
                    </FadeIn>

                    {/* Hero image */}
                    <FadeIn delay={0.05}>
                        <div className="relative overflow-hidden rounded-3xl mb-14 shadow-lg" style={{ height: 'clamp(260px, 38vw, 480px)' }}>
                            <img
                                src={hortusEuropaeImg}
                                alt="Monte Baldo trekking"
                                className="w-full h-full object-cover"
                                loading="lazy"
                            />
                            <div className="absolute inset-0 bg-gradient-to-r from-corteccia/70 via-corteccia/30 to-transparent" />
                            <div className="absolute inset-0 flex flex-col justify-end p-5 sm:p-8 md:p-12">
                                <span className="font-heading text-[9px] font-semibold tracking-[0.35em] uppercase text-panna/60 mb-2 sm:mb-3">
                                    Il Giardino d'Europa
                                </span>
                                <p
                                    className="font-display-italic text-panna leading-tight max-w-md"
                                    style={{ fontSize: 'clamp(1.4rem, 3.5vw, 2.8rem)' }}
                                >
                                    Traversate, single-track e sentieri tra i boschi del Baldo.
                                </p>
                            </div>
                            {/* Stat pills top-right */}
                            <div className="absolute top-4 right-4 sm:top-6 sm:right-6 flex flex-col gap-2 items-end">
                                <span className="bg-panna/90 backdrop-blur font-heading text-[10px] font-semibold tracking-widest uppercase text-corteccia px-3 py-1.5 rounded-full">
                                    4 Percorsi
                                </span>
                                <span className="bg-oliva/90 backdrop-blur font-heading text-[10px] font-semibold tracking-widest uppercase text-panna px-3 py-1.5 rounded-full">
                                    116 km Massimo
                                </span>
                            </div>
                        </div>
                    </FadeIn>

                    {/* Editorial trail list */}
                    <div>
                        {TRAILS.map((t, i) => (
                            <FadeIn key={t.name} delay={i * 0.08}>
                                <TrailRow trail={t} index={i} />
                            </FadeIn>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── LAGO DI GARDA ── */}
            <section className="py-24 bg-salvia/25">
                <div className="max-w-5xl mx-auto px-6 md:px-10">
                    <FadeIn>
                        <SectionHeader eyebrow="A meno di 20 minuti" title="Il Lago" subtitle="di Garda" />
                        <p className="font-sans text-corteccia/60 leading-relaxed mb-12 max-w-xl -mt-4">
                            Dal silenzio dei pascoli alpini alle spiagge cristalline in meno di venti minuti.
                        </p>
                    </FadeIn>

                    {/* Beach cards */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">
                        {BEACHES.map((b, i) => (
                            <FadeIn key={b.name} delay={i * 0.1} className={b.featured ? 'md:col-span-3' : ''}>
                                <div className="group rounded-2xl overflow-hidden bg-white shadow-sm hover:shadow-lg transition-shadow duration-400">
                                    <div className={`relative overflow-hidden ${b.featured ? 'h-72 md:h-96' : 'h-44'}`}>
                                        <img
                                            src={b.image}
                                            alt={b.name}
                                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-600"
                                            loading="lazy"
                                        />
                                        <div className="absolute bottom-3 left-3">
                                            <span className="font-heading text-[9px] font-semibold tracking-widest uppercase bg-white/90 backdrop-blur text-corteccia px-2.5 py-1 rounded-full">{b.location}</span>
                                        </div>
                                    </div>
                                    <div className={b.featured ? 'p-7 md:p-9' : 'p-5'}>
                                        <h3 className={`font-heading font-bold text-corteccia mb-1.5 ${b.featured ? 'text-2xl md:text-3xl' : 'text-base'}`}>{b.name}</h3>
                                        <p className={`font-sans text-corteccia/60 leading-snug ${b.featured ? 'text-base md:text-lg max-w-2xl' : 'text-sm'}`}>{b.note}</p>
                                    </div>
                                </div>
                            </FadeIn>
                        ))}
                    </div>

                    {/* Funivia highlight */}
                    <FadeIn>
                        <div className="relative overflow-hidden rounded-2xl shadow-md">
                            <img
                                src={funiviaImg}
                                alt="Funivia Malcesine Monte Baldo"
                                className="w-full h-56 object-cover"
                                loading="lazy"
                            />
                            <div className="absolute inset-0 bg-gradient-to-r from-corteccia/75 via-corteccia/40 to-transparent" />
                            <div className="absolute inset-0 flex items-center px-5 sm:px-8 md:px-12">
                                <div className="max-w-lg">
                                    <p className="font-heading text-[9px] font-semibold tracking-[0.3em] uppercase text-argilla mb-3">
                                        Da non perdere
                                    </p>
                                    <h3 className="font-display-italic text-white leading-none mb-3" style={{ fontSize: 'clamp(1.6rem, 3vw, 2.4rem)' }}>
                                        Funivia Malcesine — Monte Baldo
                                    </h3>
                                    <p className="font-sans text-white/75 text-sm leading-relaxed">
                                        Cabine rotanti a 360° da 0 a 2.000 m. Biglietti speciali per famiglie
                                        e trasporto biciclette in quota. Raggiungibile con il bus ATV.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </FadeIn>
                </div>
            </section>

            {/* ── ENOGASTRONOMIA ── */}
            <section className="py-24 bg-panna">
                <div className="max-w-5xl mx-auto px-6 md:px-10">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-start">
                        {/* Products */}
                        <FadeIn>
                            <SectionHeader eyebrow="Sapori del territorio" title="Enogastro-" subtitle="nomia" />
                            <p className="font-sans text-corteccia/60 leading-relaxed mb-10 -mt-4">
                                Materie prime di eccezionale purezza: formaggi di malga, oli premiati,
                                vini nobili a km 0.
                            </p>
                            <div className="space-y-0">
                                {FOOD.map((f, i) => (
                                    <div key={f.name} className="group border-b border-salvia py-5 hover:bg-salvia/30 -mx-4 px-4 rounded-xl transition-colors duration-300">
                                        <div className="flex items-center gap-3 mb-1">
                                            <UtensilsCrossed className="w-3.5 h-3.5 text-argilla flex-shrink-0" />
                                            <h4 className="font-heading font-semibold text-corteccia">{f.name}</h4>
                                        </div>
                                        <p className="font-sans text-corteccia/55 text-sm leading-relaxed pl-6">{f.desc}</p>
                                    </div>
                                ))}
                            </div>
                        </FadeIn>

                        {/* Restaurants */}
                        <div className="lg:pt-[5.5rem]">
                            <FadeIn>
                                <p className="font-heading text-[10px] font-semibold tracking-[0.3em] uppercase text-corteccia/40 mb-6">
                                    Dove mangiare
                                </p>
                            </FadeIn>
                            <div className="space-y-4">
                                {RESTAURANTS.map((r, i) => (
                                    <FadeIn key={r.name} delay={0.1 + i * 0.1}>
                                        <div className="bg-white border border-salvia hover:border-corteccia/20 rounded-2xl p-6 shadow-sm hover:shadow-md transition-all duration-300">
                                            <div className="flex items-start justify-between gap-3 mb-1.5">
                                                <h3 className="font-heading font-bold text-corteccia text-lg">{r.name}</h3>
                                                <span className={`font-heading text-[9px] font-semibold tracking-widest uppercase px-2.5 py-1 rounded-full flex-shrink-0 ${r.typeColor}`}>
                                                    {r.type}
                                                </span>
                                            </div>
                                            <p className="font-heading text-xs text-corteccia/40 mb-3">{r.location}</p>
                                            <p className="font-sans text-corteccia/60 text-sm leading-relaxed">{r.note}</p>
                                        </div>
                                    </FadeIn>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── CULTURA & STORIA ── */}
            <section className="py-24 bg-salvia/25">
                <div className="max-w-5xl mx-auto px-6 md:px-10">
                    <FadeIn>
                        <SectionHeader eyebrow="Patrimonio storico" title="Cultura" subtitle="& Storia" />
                    </FadeIn>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-14">
                        {CULTURE.map((c, i) => (
                            <FadeIn key={c.name} delay={i * 0.1}>
                                <div className="group rounded-2xl overflow-hidden bg-white shadow-sm hover:shadow-xl transition-shadow duration-500">
                                    <div className="relative h-52 overflow-hidden">
                                        <img
                                            src={c.image}
                                            alt={c.name}
                                            className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-700"
                                            loading="lazy"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-corteccia/60 to-transparent" />
                                    </div>
                                    <div className="p-6">
                                        <h3 className="font-heading font-bold text-corteccia text-lg mb-2">{c.name}</h3>
                                        <p className="font-sans text-corteccia/60 text-sm leading-relaxed">{c.note}</p>
                                    </div>
                                </div>
                            </FadeIn>
                        ))}
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                        {/* Guide */}
                        <FadeIn>
                            <div className="bg-white border border-salvia rounded-2xl p-5 sm:p-8 shadow-sm">
                                <div className="flex items-center gap-3 mb-7">
                                    <Landmark className="w-5 h-5 text-oliva" />
                                    <h3 className="font-heading font-bold text-corteccia text-lg">Guide locali consigliate</h3>
                                </div>
                                <div className="space-y-5">
                                    {GUIDES.map((g) => (
                                        <div key={g.name} className="flex items-start gap-3 pb-5 border-b border-salvia last:border-0 last:pb-0">
                                            <ChevronRight className="w-4 h-4 text-argilla mt-0.5 flex-shrink-0" />
                                            <div>
                                                <p className="font-heading font-semibold text-corteccia mb-0.5">{g.name}</p>
                                                <p className="font-sans text-corteccia/55 text-sm leading-snug">{g.desc}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </FadeIn>

                        {/* Fiera */}
                        <FadeIn delay={0.15}>
                            <div className="relative overflow-hidden rounded-2xl bg-oliva p-5 sm:p-8 text-white h-full min-h-[260px] flex flex-col justify-between shadow-lg">
                                <div className="absolute inset-0 opacity-[0.25]">
                                    <img
                                        src={fieraMontebaldinaImg}
                                        alt="Fiera Montebaldina"
                                        className="w-full h-full object-cover"
                                        loading="lazy"
                                    />
                                </div>
                                <div className="relative z-10">
                                    <span className="font-heading text-[9px] font-semibold tracking-[0.3em] uppercase text-white/60 block mb-4">
                                        Evento annuale — Agosto
                                    </span>
                                    <h3 className="font-display-italic text-white leading-none mb-4" style={{ fontSize: 'clamp(1.8rem, 3vw, 2.5rem)' }}>
                                        Fiera Montebaldina
                                    </h3>
                                    <p className="font-sans text-white/75 text-sm leading-relaxed">
                                        Una fiera quasi trecentenaria: stand enogastronomici, sfilate storiche
                                        e tradizioni agro-pastorali nel cuore di Caprino. Da non perdere.
                                    </p>
                                </div>
                                <div className="relative z-10 mt-8">
                                    <div className="w-8 h-px bg-white/30" />
                                </div>
                            </div>
                        </FadeIn>
                    </div>
                </div>
            </section>

        </div>
    )
}
