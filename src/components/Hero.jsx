import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

const HERO_IMAGE = 'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=1600&q=80'
const HERO_IMAGE_MOBILE = 'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=900&q=75'

export default function Hero() {
    const sectionRef = useRef(null)
    const imgRef = useRef(null)
    const contentRef = useRef(null)
    const subtitleRef = useRef(null)
    const titleRef = useRef(null)
    const ctaRef = useRef(null)
    const scrollIndRef = useRef(null)

    useEffect(() => {
        const isMobile = typeof window !== 'undefined' && window.innerWidth < 768

        const ctx = gsap.context(() => {

            // ── Entrance: stagger text in on load ─────────────────────────────────
            const entrance = gsap.timeline({ delay: 0.2 })
            entrance
                .from(subtitleRef.current, { y: 50, opacity: 0, duration: 1.1, ease: 'power3.out' })
                .from(titleRef.current, { y: 70, opacity: 0, duration: 1.3, ease: 'power3.out' }, '-=0.75')
                .from(ctaRef.current, { y: 28, opacity: 0, duration: 0.8, ease: 'power3.out' }, '-=0.6')
                .from(scrollIndRef.current, { opacity: 0, duration: 0.6, ease: 'power3.out' }, '-=0.3')

            // Pin scroll disabilitato su mobile (causa jank)
            if (isMobile) return

            // ── Scroll: pinned "Hold and Reveal" timeline ──────────────────────────
            // The page stays locked on the Hero while this plays out.
            // Total pin: 120% viewport height of scroll needed to complete.
            const revealTl = gsap.timeline({
                scrollTrigger: {
                    trigger: sectionRef.current,
                    pin: true,
                    start: 'top top',
                    end: '+=120%',
                    scrub: 1,
                },
            })

            // 1. Text fades up and out (simultaneous with image zoom-out)
            revealTl.to(
                contentRef.current,
                { y: -50, opacity: 0, ease: 'power2.in', duration: 0.4 },
                0           // starts at timeline position 0
            )

            // 2. Image scales down from 1.3 → 1.0 (full duration of timeline)
            revealTl.fromTo(
                imgRef.current,
                { scale: 1.3 },
                { scale: 1.0, ease: 'none', duration: 1 },
                0           // also starts at 0, runs concurrently with text fade
            )

        }, sectionRef)

        return () => ctx.revert()
    }, [])

    return (
        <section
            ref={sectionRef}
            className="relative w-full overflow-hidden h-[100svh] md:h-[100dvh]"
            style={{ minHeight: '560px' }}
        >
            {/* Background image — targeted by zoom animation */}
            <div className="absolute inset-0">
                <picture>
                    <source media="(max-width: 767px)" srcSet={HERO_IMAGE_MOBILE} />
                    <img
                        ref={imgRef}
                        src={HERO_IMAGE}
                        alt="Paesaggio collinare e boschi dell'Agriturismo Agape"
                        className="w-full h-full object-cover"
                        decoding="async"
                        fetchPriority="high"
                        style={{ transformOrigin: 'center center' }}
                    />
                </picture>
                <div className="absolute inset-0 bg-gradient-to-t from-corteccia/85 via-corteccia/30 to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-b from-corteccia/40 to-transparent" style={{ height: '30%' }} />
            </div>

            {/* Text content — fades up & out on scroll */}
            <div
                ref={contentRef}
                className="relative z-10 flex flex-col items-center justify-end h-full text-center px-6 pb-12"
            >
                <div className="max-w-4xl mx-auto flex flex-col items-center">
                    <p
                        ref={subtitleRef}
                        className="font-heading font-bold text-white/90 text-sm sm:text-base md:text-xl tracking-widest uppercase mb-3 px-2"
                    >
                        Il tuo rifugio tra boschi e colline.
                    </p>
                    <h1
                        ref={titleRef}
                        className="font-display-italic text-white leading-[0.95] mb-6 sm:mb-8"
                        style={{ fontSize: 'clamp(2.6rem, 11vw, 8rem)', letterSpacing: '-0.01em' }}
                    >
                        Agriturismo Agape.
                    </h1>
                    <div ref={ctaRef}>
                        <a
                            href="#appartamenti"
                            className="magnetic-btn inline-block bg-oliva text-panna font-heading font-semibold text-base px-8 py-4 rounded-full shadow-xl hover:bg-[#24472f] transition-colors duration-300"
                        >
                            Prenota il tuo soggiorno
                        </a>
                    </div>

                    <div ref={scrollIndRef} className="flex flex-col items-center gap-2 text-white/50 mt-10">
                        <span className="font-heading text-xs tracking-widest uppercase">Scopri</span>
                        <div className="w-px h-8 bg-white/40 animate-pulse" />
                    </div>
                </div>
            </div>
        </section>
    )
}
