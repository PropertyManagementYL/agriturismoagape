import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { Mail, Phone, MessageCircle, MapPin, Clock, Car } from 'lucide-react'

const CONTACT_ITEMS = [
    { Icon: Mail, label: 'Email', value: 'info@yurisperi.it', href: 'mailto:info@yurisperi.it' },
    { Icon: Phone, label: 'Telefono', value: '+39 3889288585', href: 'tel:+393889288585' },
    { Icon: MessageCircle, label: 'WhatsApp', value: '+39 3889288585', href: 'https://wa.me/393889288585' },
]

const HOW_TO_REACH = [
    { Icon: Car, text: 'A 30 min da Verona (A22, uscita San Michele Extra)' },
    { Icon: Car, text: 'A 20 min dal Lago di Garda (sponda est)' },
    { Icon: Clock, text: 'Check-in: 15:00 – 20:00  ·  Check-out: entro le 10:30' },
]

export default function ContactPage() {
    const pageRef = useRef(null)
    const heroRef = useRef(null)
    const contentRef = useRef(null)

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.timeline()
                .from(heroRef.current, { y: 40, opacity: 0, duration: 0.9, ease: 'power3.out', delay: 0.1 })
                .from(contentRef.current, { y: 30, opacity: 0, duration: 0.8, ease: 'power3.out' }, '-=0.5')
        }, pageRef)
        return () => ctx.revert()
    }, [])

    return (
        <div ref={pageRef} className="min-h-screen bg-panna pt-24">

            {/* ── Hero ──────────────────────────────────────────────────────────── */}
            <div ref={heroRef} className="max-w-4xl mx-auto px-5 sm:px-6 md:px-10 pt-12 sm:pt-16 pb-12 sm:pb-14 border-b border-[#DDE4D6]">
                <div className="flex items-center gap-4 mb-5">
                    <div className="w-10 h-px bg-argilla" />
                    <span className="font-heading text-xs font-semibold tracking-[0.25em] uppercase text-corteccia/50">
                        Vieni a trovarci
                    </span>
                </div>
                <h1
                    className="font-display-italic text-corteccia leading-[0.95]"
                    style={{ fontSize: 'clamp(2.4rem, 8vw, 5rem)' }}
                >
                    Dove il tempo si ferma
                </h1>
                <p className="mt-4 font-sans text-corteccia/60 text-lg leading-relaxed max-w-xl">
                    Agriturismo Agape si trova tra le colline della Valpolicella, a pochi chilometri dal Lago di Garda e da Verona.
                </p>
            </div>

            {/* ── Content layout ───────────────────────────────────────────────── */}
            <div ref={contentRef} className="max-w-4xl mx-auto px-5 sm:px-6 md:px-10 py-12 sm:py-16">

                {/* ── Address & Map ────────────────────────────────── */}
                <div className="mb-16">
                    <h2 className="font-heading text-[10px] font-semibold tracking-[0.25em] uppercase text-corteccia/40 mb-7">
                        Dove siamo
                    </h2>

                    <div className="flex flex-col md:flex-row gap-8 items-start mb-8">
                        {/* Address */}
                        <div className="flex-1 flex items-start gap-3 p-5 sm:p-6 rounded-2xl bg-salvia/40 w-full">
                            <MapPin className="w-5 h-5 text-argilla mt-0.5 flex-shrink-0" strokeWidth={1.5} />
                            <div>
                                <p className="font-heading text-[10px] font-semibold tracking-widest uppercase text-corteccia/50 mb-2">Indirizzo locale</p>
                                <p className="font-sans text-corteccia font-medium text-base leading-relaxed">
                                    Località Pazzon, via Feniletti, 170<br />
                                    37013 Caprino Veronese (VR)<br />
                                    Italia
                                </p>
                            </div>
                        </div>

                        {/* How to reach */}
                        <div className="flex-1 w-full">
                            <h3 className="font-heading text-[10px] font-semibold tracking-[0.25em] uppercase text-corteccia/40 mb-5">
                                Come raggiungerci
                            </h3>
                            <div className="space-y-4">
                                {HOW_TO_REACH.map(({ Icon, text }, i) => (
                                    <div key={i} className="flex items-start gap-3">
                                        <Icon className="w-4 h-4 text-oliva mt-0.5 flex-shrink-0" strokeWidth={1.5} />
                                        <p className="font-sans text-sm text-corteccia/75">{text}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Map embed placeholder */}
                    <div className="rounded-2xl overflow-hidden shadow-md h-72 sm:h-96">
                        <iframe
                            title="Posizione Agriturismo Agape"
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d22326.440183994244!2d10.791389043239016!3d45.61456205998716!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4781f749ee04f8ad%3A0xed8ffc480459458b!2sAgriturismo%20Agape!5e0!3m2!1sit!2sit!4v1772546626038!5m2!1sit!2sit"
                            width="100%"
                            height="100%"
                            style={{ border: 0, filter: 'saturate(0.7) contrast(1.05)' }}
                            allowFullScreen
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                        />
                    </div>
                </div>

                <div className="border-t border-[#DDE4D6] mb-16" />

                {/* ── Contacts ─────────────────────────────────────── */}
                <div>
                    <h2 className="font-heading text-[10px] font-semibold tracking-[0.25em] uppercase text-corteccia/40 mb-7">
                        Mettiti in contatto qui
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {CONTACT_ITEMS.map(({ Icon, label, value, href }) => (
                            <a
                                key={label}
                                href={href}
                                className="flex flex-col items-center text-center p-8 rounded-2xl bg-white border border-[#DDE4D6]/60 group hover:border-argilla/30 transition-all shadow-sm hover:shadow-md"
                            >
                                <div className="w-14 h-14 rounded-full bg-salvia/40 flex items-center justify-center mb-5 group-hover:bg-argilla/10 transition-colors">
                                    <Icon className="w-6 h-6 text-oliva group-hover:text-argilla transition-colors" strokeWidth={1.5} />
                                </div>
                                <p className="font-heading text-[10px] font-semibold tracking-widest uppercase text-corteccia/40 mb-2">{label}</p>
                                <p className="font-sans text-corteccia font-medium group-hover:text-argilla transition-colors">{value}</p>
                            </a>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}
