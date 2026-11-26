import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import logoGirasole from '../assets/logo-girasole.png'

const NAV_LINKS = [
    { label: 'Appartamenti', to: '/appartamenti' },
    { label: 'Esperienze', to: '/territorio' },
    { label: 'Galleria', to: '/galleria' },
    { label: 'Guida Locale', to: '/local-guide' },
    { label: 'Contatti', to: '/contatti' },
]

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false)
    const [mobileOpen, setMobileOpen] = useState(false)
    const lastY = useRef(0)
    const headerRef = useRef(null)
    const { pathname } = useLocation()

    // Close drawer on route change
    useEffect(() => {
        setMobileOpen(false)
    }, [pathname])

    // Lock body scroll when drawer is open
    useEffect(() => {
        if (mobileOpen) {
            const prev = document.body.style.overflow
            document.body.style.overflow = 'hidden'
            return () => { document.body.style.overflow = prev }
        }
    }, [mobileOpen])

    useEffect(() => {
        lastY.current = window.scrollY
        let ticking = false
        let lastScrolled = false
        let lastHidden = false

        const update = () => {
            ticking = false
            const y = window.scrollY
            const delta = y - lastY.current
            if (Math.abs(delta) < 6) return

            const nextScrolled = y > 60
            if (nextScrolled !== lastScrolled) {
                setScrolled(nextScrolled)
                lastScrolled = nextScrolled
            }

            const nextHidden = !(delta < 0 || y < 80)
            if (nextHidden !== lastHidden && headerRef.current) {
                headerRef.current.style.transform = nextHidden ? 'translateY(-110%)' : 'translateY(0)'
                lastHidden = nextHidden
            }
            lastY.current = y
        }

        const onScroll = () => {
            if (!ticking) {
                requestAnimationFrame(update)
                ticking = true
            }
        }

        window.addEventListener('scroll', onScroll, { passive: true })
        return () => window.removeEventListener('scroll', onScroll)
    }, [pathname])

    // Il glass rimane sempre attivo, diventa solo leggermente più opaco dopo lo scroll
    const linkCls = `font-heading text-sm font-medium tracking-wide transition-colors duration-300 text-white hover:text-argilla`

    return (
        <>
            <style>{`
        @keyframes navSlideIn {
          from { transform: translateY(-80px); opacity: 0; }
          to   { transform: translateY(0);     opacity: 1; }
        }
        .nav-entrance { animation: navSlideIn 0.9s cubic-bezier(0.16,1,0.3,1) 0.3s both; }
      `}</style>

            <header
                ref={headerRef}
                className="fixed top-[40px] left-0 right-0 flex justify-center pt-3 sm:pt-5 px-3 sm:px-4"
                style={{
                    zIndex: 9999,
                    transform: 'translateY(0)',
                    transition: 'transform 0.35s cubic-bezier(0.22,0.61,0.36,1)',
                    willChange: 'transform',
                }}
            >
                <nav
                    className={`nav-entrance flex items-center justify-between gap-3 sm:gap-6 px-4 sm:px-6 py-2.5 sm:py-3 rounded-full transition-colors duration-300 md:backdrop-blur-md border border-white/15 ${scrolled
                        ? 'bg-black/85 md:bg-black/60 shadow-lg md:shadow-[0_4px_30px_rgba(0,0,0,0.45)]'
                        : 'bg-black/75 md:bg-black/45 shadow-lg md:shadow-[0_4px_30px_rgba(0,0,0,0.30)]'
                        }`}
                    style={{ maxWidth: '960px', width: '100%' }}
                >
                    {/* Logo → always goes home */}
                    <Link to="/" className="flex-shrink-0 flex items-center gap-2">
                        <img
                            src={logoGirasole}
                            alt="Agape"
                            className="w-8 h-8 sm:w-9 sm:h-9 rounded-full object-cover"
                        />
                        <span className="font-heading font-semibold text-base sm:text-lg tracking-tight text-white">
                            Agape
                        </span>
                    </Link>

                    {/* Nav links — desktop only */}
                    <ul className="hidden md:flex items-center gap-5">
                        {NAV_LINKS.map(({ label, to }) => {
                            if (to.startsWith('/#')) {
                                return (
                                    <li key={label}>
                                        <a href={to} className={linkCls}>{label}</a>
                                    </li>
                                )
                            }
                            return (
                                <li key={label}>
                                    <NavLink
                                        to={to}
                                        className={({ isActive }) =>
                                            `${linkCls} ${isActive ? 'text-argilla' : ''}`
                                        }
                                    >
                                        {label}
                                    </NavLink>
                                </li>
                            )
                        })}
                    </ul>

                    {/* Right side: CTA (desktop) + hamburger (mobile) */}
                    <div className="flex items-center gap-2">
                        <a
                            href="https://www.booking.com/hotel/it/agriturismo-agape.html"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="magnetic-btn hidden sm:inline-flex flex-shrink-0 bg-argilla text-white font-heading text-sm font-semibold px-5 py-2.5 rounded-full shadow-lg hover:bg-[#24472f] transition-colors"
                        >
                            Prenota
                        </a>
                        <button
                            type="button"
                            onClick={() => setMobileOpen(true)}
                            className="md:hidden flex items-center justify-center w-11 h-11 rounded-full text-white hover:bg-white/10 transition-colors"
                            aria-label="Apri menu"
                        >
                            <Menu className="w-6 h-6" strokeWidth={2} />
                        </button>
                    </div>
                </nav>
            </header>

            {/* Mobile drawer */}
            <div
                className={`md:hidden fixed inset-0 z-[10001] transition-opacity duration-300 ${mobileOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
            >
                {/* Backdrop */}
                <div
                    className="absolute inset-0 bg-corteccia/80 backdrop-blur-sm"
                    onClick={() => setMobileOpen(false)}
                />

                {/* Drawer panel */}
                <div
                    className={`absolute top-0 right-0 h-full w-[88%] max-w-sm bg-corteccia text-panna shadow-2xl flex flex-col transition-transform duration-400 ease-out ${mobileOpen ? 'translate-x-0' : 'translate-x-full'}`}
                >
                    {/* Drawer header */}
                    <div className="flex items-center justify-between px-6 py-5 border-b border-white/10">
                        <Link to="/" className="flex items-center gap-2" onClick={() => setMobileOpen(false)}>
                            <img src={logoGirasole} alt="Agape" className="w-9 h-9 rounded-full object-cover" />
                            <span className="font-heading font-semibold text-lg tracking-tight text-panna">
                                Agape
                            </span>
                        </Link>
                        <button
                            type="button"
                            onClick={() => setMobileOpen(false)}
                            className="w-11 h-11 flex items-center justify-center rounded-full hover:bg-white/10 transition-colors"
                            aria-label="Chiudi menu"
                        >
                            <X className="w-5 h-5" strokeWidth={2} />
                        </button>
                    </div>

                    {/* Nav links */}
                    <nav className="flex-1 px-6 py-8 overflow-y-auto">
                        <ul className="flex flex-col gap-1">
                            {NAV_LINKS.map(({ label, to }) => (
                                <li key={label}>
                                    <NavLink
                                        to={to}
                                        onClick={() => setMobileOpen(false)}
                                        className={({ isActive }) =>
                                            `block py-4 font-display-italic text-3xl leading-none transition-colors ${isActive ? 'text-argilla' : 'text-panna hover:text-argilla'}`
                                        }
                                    >
                                        {label}
                                    </NavLink>
                                </li>
                            ))}
                        </ul>
                    </nav>

                    {/* Footer CTA */}
                    <div className="px-6 py-6 border-t border-white/10">
                        <a
                            href="https://www.booking.com/hotel/it/agriturismo-agape.html"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="block w-full text-center bg-argilla text-white font-heading text-sm font-semibold px-6 py-4 rounded-full shadow-lg hover:bg-[#24472f] transition-colors"
                            onClick={() => setMobileOpen(false)}
                        >
                            Prenota ora
                        </a>
                    </div>
                </div>
            </div>
        </>
    )
}
