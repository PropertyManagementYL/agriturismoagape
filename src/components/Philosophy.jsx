import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

const MANIFESTO = `Una famiglia, una passione, un luogo dove il tempo trova il suo ritmo naturale. Agriturismo Agape è nato dalla volontà di trasformare un antico casale in pietra in un luogo di accoglienza autentica. "Agape" — dal greco, amore incondizionato — racconta l'essenza del nostro progetto. La ristrutturazione ha preservato l'anima della struttura: pietre a vista, travi in legno, il profumo del bosco che entra dalle finestre. Ogni mattina, il sole illumina le colline e il silenzio racconta storie antiche.`

export default function Philosophy() {
    const sectionRef = useRef(null)
    const textRef = useRef(null)
    const labelRef = useRef(null)

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from(labelRef.current, {
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: 'top 80%',
                },
                x: -40,
                opacity: 0,
                duration: 1,
                ease: 'power3.out',
            })
            gsap.from(textRef.current, {
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: 'top 70%',
                },
                y: 50,
                opacity: 0,
                duration: 1.2,
                ease: 'power3.out',
                delay: 0.2,
            })
        }, sectionRef)

        return () => ctx.revert()
    }, [])

    return (
        <section
            id="filosofia"
            ref={sectionRef}
            className="w-full bg-oliva text-panna py-28 md:py-40 px-6"
        >
            <div className="max-w-5xl mx-auto grid md:grid-cols-12 gap-12 items-start">
                {/* Left column — label */}
                <div ref={labelRef} className="md:col-span-3 flex flex-col gap-4">
                    <span className="font-heading text-xs font-semibold tracking-[0.25em] uppercase text-panna/50">
                        Il Manifesto
                    </span>
                    <div className="w-12 h-px bg-argilla" />
                    <span
                        className="font-display-italic text-argilla leading-tight"
                        style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)' }}
                    >
                        Agape.
                    </span>
                </div>

                {/* Right column — text */}
                <div ref={textRef} className="md:col-span-9">
                    <p
                        className="font-sans leading-relaxed text-panna/80"
                        style={{ fontSize: 'clamp(1rem, 2vw, 1.25rem)' }}
                    >
                        {MANIFESTO}
                    </p>
                </div>
            </div>
        </section>
    )
}
