import { useEffect, useRef } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Instagram, Phone, Mail, MapPin } from 'lucide-react'
import logoGirasole from '../assets/logo-girasole.png'

gsap.registerPlugin(ScrollTrigger)

const FOOTER_NAV = [
    { label: 'Gli Appartamenti', href: '/appartamenti' },
    { label: 'Esperienze', href: '/territorio' },
    { label: 'La Galleria', href: '/galleria' },
    { label: 'Guida Locale', href: '/local-guide' },
    { label: 'Contattaci', href: '/contatti' },
]

// ── CTA content per pagina ────────────────────────────────────────────────────
function getCtaContent(pathname) {
    if (pathname.startsWith('/appartamenti/')) {
        return {
            eyebrow: 'Hai trovato quello giusto?',
            line1: 'Prenota questo',
            line2: 'soggiorno.',
            label: 'Verifica disponibilità',
            href: 'https://www.booking.com/hotel/it/agriturismo-agape.html',
            external: true,
        }
    }
    switch (pathname) {
        case '/appartamenti':
            return {
                eyebrow: 'Pronto a scegliere?',
                line1: 'Scegli il tuo',
                line2: 'appartamento.',
                label: 'Verifica disponibilità',
                href: 'https://www.booking.com/hotel/it/agriturismo-agape.html',
                external: true,
            }
        case '/territorio':
            return {
                eyebrow: 'La tua base perfetta',
                line1: 'Parti da',
                line2: 'Agape.',
                label: "Scegli l'appartamento",
                href: '/appartamenti',
                external: false,
            }
        case '/galleria':
            return {
                eyebrow: 'La realtà supera le foto',
                line1: 'Vivi quello',
                line2: 'che hai visto.',
                label: 'Prenota ora',
                href: 'https://www.booking.com/hotel/it/agriturismo-agape.html',
                external: true,
            }
        case '/local-guide':
            return {
                eyebrow: "La tua base d'avventura",
                line1: 'Parti dalla',
                line2: 'base giusta.',
                label: 'Prenota il soggiorno',
                href: 'https://www.booking.com/hotel/it/agriturismo-agape.html',
                external: true,
            }
        case '/contatti':
            return {
                eyebrow: 'Oppure, salta il modulo',
                line1: 'Prenota',
                line2: 'direttamente.',
                label: 'Verifica disponibilità',
                href: 'https://www.booking.com/hotel/it/agriturismo-agape.html',
                external: true,
            }
        default: // home '/'
            return {
                eyebrow: 'Siete pronti?',
                line1: 'Pronto a rallentare',
                line2: 'il ritmo?',
                label: 'Richiedi disponibilità',
                href: 'mailto:info@yurisperi.it',
                external: true,
            }
    }
}

export default function Footer() {
    const { pathname } = useLocation()
    const cta = getCtaContent(pathname)

    const sectionRef = useRef(null)
    const headlineRef = useRef(null)

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from(headlineRef.current, {
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: 'top 98%',
                    once: true,
                },
                y: 60,
                opacity: 0,
                duration: 1.2,
                ease: 'power3.out',
                immediateRender: false,
            })
        }, sectionRef)
        return () => ctx.revert()
    }, [pathname])

    return (
        <footer
            id="footer"
            ref={sectionRef}
            className="w-full bg-corteccia text-panna"
        >
            {/* ── CTA Grande — tutte le pagine ─────────────────────────────── */}
            <div className="max-w-6xl mx-auto px-6 pt-20 sm:pt-28 pb-16 sm:pb-20 text-center border-b border-panna/10">
                <div ref={headlineRef}>
                    <span className="font-heading text-[10px] sm:text-xs font-semibold tracking-[0.3em] uppercase text-panna/40 block mb-5 sm:mb-6">
                        {cta.eyebrow}
                    </span>
                    <h2
                        className="font-heading font-bold text-panna leading-[0.95] tracking-tight mb-2 sm:mb-3"
                        style={{ fontSize: 'clamp(2rem, 9vw, 7rem)' }}
                    >
                        {cta.line1}
                    </h2>
                    <h2
                        className="font-display-italic text-argilla leading-[0.95] mb-8 sm:mb-10"
                        style={{ fontSize: 'clamp(2rem, 9vw, 7rem)' }}
                    >
                        {cta.line2}
                    </h2>
                    {cta.external ? (
                        <a
                            href={cta.href}
                            target={cta.href.startsWith('http') ? '_blank' : undefined}
                            rel={cta.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                            className="magnetic-btn inline-block bg-argilla text-white font-heading font-semibold text-base md:text-lg px-8 sm:px-10 py-4 sm:py-5 rounded-full shadow-2xl hover:bg-[#24472f] transition-colors duration-300"
                        >
                            {cta.label}
                        </a>
                    ) : (
                        <Link
                            to={cta.href}
                            className="magnetic-btn inline-block bg-argilla text-white font-heading font-semibold text-base md:text-lg px-8 sm:px-10 py-4 sm:py-5 rounded-full shadow-2xl hover:bg-[#24472f] transition-colors duration-300"
                        >
                            {cta.label}
                        </Link>
                    )}
                </div>
            </div>


            {/* Footer Links */}
            <div className="max-w-6xl mx-auto px-6 py-12 sm:py-16 grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-12">
                {/* Brand */}
                <div className="flex flex-col gap-4">
                    <div className="flex items-center gap-3">
                        <img
                            src={logoGirasole}
                            alt="Agape"
                            className="w-12 h-12 rounded-full object-cover"
                        />
                        <span className="font-heading font-semibold text-2xl text-panna tracking-tight">
                            Agriturismo Agape
                        </span>
                    </div>
                    <p className="font-sans text-sm text-panna/50 leading-relaxed max-w-xs">
                        Un luogo dove il tempo trova il suo ritmo naturale. Immersi tra boschi e colline del Lago di Garda.
                    </p>
                    <div className="flex items-center gap-3 mt-2">
                        <a
                            href="https://www.instagram.com/agri.turismoagape/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-10 h-10 rounded-full border border-panna/20 flex items-center justify-center text-panna/60 hover:text-argilla hover:border-argilla transition-colors duration-300"
                        >
                            <Instagram className="w-4 h-4" />
                        </a>
                    </div>
                </div>

                {/* Navigation */}
                <div className="flex flex-col gap-3">
                    <span className="font-heading text-xs font-semibold tracking-[0.2em] uppercase text-panna/40 mb-2">
                        Navigazione
                    </span>
                    {FOOTER_NAV.map((link) => (
                        <Link
                            key={link.label}
                            to={link.href}
                            className="font-sans text-sm text-panna/60 hover:text-argilla transition-colors duration-300"
                        >
                            {link.label}
                        </Link>
                    ))}
                </div>

                {/* Contact */}
                <div className="flex flex-col gap-4">
                    <span className="font-heading text-xs font-semibold tracking-[0.2em] uppercase text-panna/40 mb-2">
                        Contatti
                    </span>
                    <a
                        href="tel:+393889288585"
                        className="flex items-center gap-3 font-sans text-sm text-panna/60 hover:text-argilla transition-colors duration-300"
                    >
                        <Phone className="w-4 h-4" />
                        +39 3889288585
                    </a>
                    <a
                        href="mailto:info@yurisperi.it"
                        className="flex items-center gap-3 font-sans text-sm text-panna/60 hover:text-argilla transition-colors duration-300"
                    >
                        <Mail className="w-4 h-4" />
                        info@yurisperi.it
                    </a>
                    <div className="flex items-start gap-3 font-sans text-sm text-panna/60">
                        <MapPin className="w-4 h-4 flex-shrink-0 mt-0.5" />
                        <span>Località Pazzon, via Feniletti, 170<br />Caprino Veronese, Italia</span>
                    </div>
                </div>
            </div>

            {/* Bottom bar */}
            <div className="border-t border-panna/10 px-6 py-6 max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-3">
                <p className="font-sans text-xs text-panna/30">
                    © {new Date().getFullYear()} Agriturismo Agape. Tutti i diritti riservati.
                </p>
                <p className="font-sans text-xs text-panna/20 italic">
                    "Agape" — amore incondizionato
                </p>
            </div>
        </footer>
    )
}
