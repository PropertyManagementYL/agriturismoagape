import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { Mail, Phone, MessageCircle, MapPin, Clock, Car } from 'lucide-react'

const CONTACT_ITEMS = [
    { Icon: Mail, label: 'Email', value: 'info@agriturismogagape.it', href: 'mailto:info@agriturismogagape.it' },
    { Icon: Phone, label: 'Telefono', value: '+39 045 000 0000', href: 'tel:+39045000000' },
    { Icon: MessageCircle, label: 'WhatsApp', value: '+39 345 000 0000', href: 'https://wa.me/39345000000' },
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
            <div ref={heroRef} className="max-w-4xl mx-auto px-6 md:px-10 pt-16 pb-14 border-b border-[#DDE4D6]">
                <div className="flex items-center gap-4 mb-5">
                    <div className="w-10 h-px bg-argilla" />
                    <span className="font-heading text-xs font-semibold tracking-[0.25em] uppercase text-corteccia/50">
                        Vieni a trovarci
                    </span>
                </div>
                <h1
                    className="font-display-italic text-corteccia leading-none"
                    style={{ fontSize: 'clamp(3rem, 6vw, 5rem)' }}
                >
                    Dove il tempo si ferma
                </h1>
                <p className="mt-4 font-sans text-corteccia/60 text-lg leading-relaxed max-w-xl">
                    Agriturismo Agape si trova tra le colline della Valpolicella, a pochi chilometri dal Lago di Garda e da Verona.
                </p>
            </div>

            {/* ── 2-column layout ───────────────────────────────────────────────── */}
            <div ref={contentRef} className="max-w-6xl mx-auto px-6 md:px-10 py-16 grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-20">

                {/* ── LEFT: Contacts + Form ─────────────────────────────────────── */}
                <div>
                    {/* Contact details */}
                    <h2 className="font-heading text-[10px] font-semibold tracking-[0.25em] uppercase text-corteccia/40 mb-7">
                        Contatti diretti
                    </h2>
                    <div className="space-y-5 mb-12">
                        {CONTACT_ITEMS.map(({ Icon, label, value, href }) => (
                            <a
                                key={label}
                                href={href}
                                className="flex items-center gap-4 group"
                            >
                                <div className="w-11 h-11 rounded-full bg-salvia/60 flex items-center justify-center flex-shrink-0 group-hover:bg-argilla/10 transition-colors">
                                    <Icon className="w-4.5 h-4.5 text-oliva group-hover:text-argilla transition-colors" strokeWidth={1.5} />
                                </div>
                                <div>
                                    <p className="font-heading text-[10px] font-semibold tracking-widest uppercase text-corteccia/40">{label}</p>
                                    <p className="font-sans text-corteccia font-medium group-hover:text-argilla transition-colors">{value}</p>
                                </div>
                            </a>
                        ))}
                    </div>

                    {/* Divider */}
                    <div className="border-t border-[#DDE4D6] mb-10" />

                    {/* Contact form */}
                    <h2 className="font-heading text-[10px] font-semibold tracking-[0.25em] uppercase text-corteccia/40 mb-7">
                        Inviaci un messaggio
                    </h2>
                    <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="font-heading text-[10px] font-semibold tracking-widest uppercase text-corteccia/50 block mb-1.5">Nome</label>
                                <input type="text" placeholder="Mario" className="w-full bg-white border border-[#DDE4D6] rounded-xl px-4 py-3 font-sans text-sm text-corteccia placeholder:text-corteccia/30 focus:outline-none focus:ring-2 focus:ring-argilla/30 focus:border-argilla/50 transition" />
                            </div>
                            <div>
                                <label className="font-heading text-[10px] font-semibold tracking-widest uppercase text-corteccia/50 block mb-1.5">Cognome</label>
                                <input type="text" placeholder="Rossi" className="w-full bg-white border border-[#DDE4D6] rounded-xl px-4 py-3 font-sans text-sm text-corteccia placeholder:text-corteccia/30 focus:outline-none focus:ring-2 focus:ring-argilla/30 focus:border-argilla/50 transition" />
                            </div>
                        </div>
                        <div>
                            <label className="font-heading text-[10px] font-semibold tracking-widest uppercase text-corteccia/50 block mb-1.5">Email</label>
                            <input type="email" placeholder="mario@esempio.it" className="w-full bg-white border border-[#DDE4D6] rounded-xl px-4 py-3 font-sans text-sm text-corteccia placeholder:text-corteccia/30 focus:outline-none focus:ring-2 focus:ring-argilla/30 focus:border-argilla/50 transition" />
                        </div>
                        <div>
                            <label className="font-heading text-[10px] font-semibold tracking-widest uppercase text-corteccia/50 block mb-1.5">Messaggio</label>
                            <textarea rows={5} placeholder="Vorrei informazioni su..." className="w-full bg-white border border-[#DDE4D6] rounded-xl px-4 py-3 font-sans text-sm text-corteccia placeholder:text-corteccia/30 focus:outline-none focus:ring-2 focus:ring-argilla/30 focus:border-argilla/50 transition resize-none" />
                        </div>
                        <button type="submit" className="magnetic-btn w-full bg-oliva text-panna font-heading font-semibold text-sm py-4 rounded-xl shadow-lg hover:bg-[#24472f] transition-colors">
                            Invia Messaggio
                        </button>
                    </form>
                </div>

                {/* ── RIGHT: Map + How to Reach ────────────────────────────────── */}
                <div>
                    <h2 className="font-heading text-[10px] font-semibold tracking-[0.25em] uppercase text-corteccia/40 mb-7">
                        Dove siamo
                    </h2>

                    {/* Map embed placeholder */}
                    <div className="rounded-2xl overflow-hidden mb-8 shadow-md" style={{ height: '340px' }}>
                        <iframe
                            title="Posizione Agriturismo Agape"
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d88817.42!2d10.8!3d45.5!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zVmFscG9saWNlbGxh!5e0!3m2!1sit!2sit!4v1"
                            width="100%"
                            height="100%"
                            style={{ border: 0, filter: 'saturate(0.7) contrast(1.05)' }}
                            allowFullScreen
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                        />
                    </div>

                    {/* Address */}
                    <div className="flex items-start gap-3 mb-8 p-5 rounded-2xl bg-salvia/40">
                        <MapPin className="w-4.5 h-4.5 text-argilla mt-0.5 flex-shrink-0" strokeWidth={1.5} />
                        <div>
                            <p className="font-heading text-[10px] font-semibold tracking-widest uppercase text-corteccia/50 mb-1">Indirizzo</p>
                            <p className="font-sans text-corteccia font-medium text-sm leading-relaxed">
                                Via delle Colline, 12<br />
                                37020 Marano di Valpolicella (VR)<br />
                                Italia
                            </p>
                        </div>
                    </div>

                    {/* How to reach */}
                    <h2 className="font-heading text-[10px] font-semibold tracking-[0.25em] uppercase text-corteccia/40 mb-5">
                        Come raggiungerci
                    </h2>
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
        </div>
    )
}
