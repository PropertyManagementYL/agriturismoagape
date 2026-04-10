import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'

const NAV_LINKS = [
    { label: 'Appartamenti', to: '/appartamenti' },
    { label: 'Esperienze', to: '/territorio' },
    { label: 'Galleria', to: '/galleria' },
    { label: 'Guida Locale', to: '/local-guide' },
    { label: 'Contatti', to: '/contatti' },
]

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false)
    const lastY = useRef(0)
    const headerRef = useRef(null)
    const { pathname } = useLocation()

    useEffect(() => {
        lastY.current = window.scrollY
        const handle = () => {
            const y = window.scrollY
            const delta = y - lastY.current
            if (Math.abs(delta) < 4) return
            setScrolled(y > 60)
            // Applica direttamente sull'elemento per evitare conflitti con CSS animations
            if (headerRef.current) {
                headerRef.current.style.transform =
                    (delta < 0 || y < 80) ? 'translateY(0)' : 'translateY(-110%)'
            }
            lastY.current = y
        }
        window.addEventListener('scroll', handle, { passive: true })
        return () => window.removeEventListener('scroll', handle)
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
                className="fixed top-[40px] left-0 right-0 flex justify-center pt-5 px-4"
                style={{
                    zIndex: 9999,
                    transform: 'translateY(0)',
                    transition: 'transform 0.4s cubic-bezier(0.16,1,0.3,1)',
                }}
            >
                <nav
                    className={`nav-entrance flex items-center justify-between gap-6 px-6 py-3 rounded-full transition-all duration-500 backdrop-blur-md border border-white/15 ${scrolled
                        ? 'bg-black/60 shadow-[0_4px_30px_rgba(0,0,0,0.45)]'
                        : 'bg-black/45 shadow-[0_4px_30px_rgba(0,0,0,0.30)]'
                        }`}
                    style={{ maxWidth: '960px', width: '100%' }}
                >
                    {/* Logo → always goes home */}
                    <Link to="/" className="flex-shrink-0">
                        <span className="font-heading font-semibold text-lg tracking-tight text-white">
                            Agape
                        </span>
                    </Link>

                    {/* Nav links */}
                    <ul className="hidden md:flex items-center gap-5">
                        {NAV_LINKS.map(({ label, to }) => {
                            // Anchor links (/#...) stay as plain <a> to avoid router scroll hijack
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

                    {/* Primary CTA */}
                    <a
                        href="https://www.booking.com/hotel/it/agriturismo-agape.html"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="magnetic-btn flex-shrink-0 bg-argilla text-white font-heading text-sm font-semibold px-5 py-2.5 rounded-full shadow-lg hover:bg-[#24472f] transition-colors"
                    >
                        Prenota
                    </a>
                </nav>
            </header>
        </>
    )
}
