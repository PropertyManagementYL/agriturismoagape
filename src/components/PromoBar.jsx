import { useState, useEffect } from 'react'
import { Copy, Check, ChevronRight } from 'lucide-react'

export default function PromoBar() {
    const [timeLeft, setTimeLeft] = useState(24 * 3600)
    const [copied, setCopied] = useState(false)

    useEffect(() => {
        const resetKey = 'agape_promo_reset'
        const now = Math.floor(Date.now() / 1000)
        let endTime = parseInt(localStorage.getItem(resetKey) || '0', 10)

        if (!endTime || endTime <= now) {
            endTime = now + 24 * 3600
            localStorage.setItem(resetKey, endTime.toString())
        }

        const updateTimer = () => {
            const currentNow = Math.floor(Date.now() / 1000)
            let remaining = endTime - currentNow
            if (remaining < 0) {
                endTime = currentNow + 24 * 3600
                localStorage.setItem(resetKey, endTime.toString())
                remaining = 24 * 3600
            }
            setTimeLeft(remaining)
        }

        updateTimer()
        const interval = setInterval(updateTimer, 1000)
        return () => clearInterval(interval)
    }, [])

    const hours = Math.floor(timeLeft / 3600).toString().padStart(2, '0')
    const minutes = Math.floor((timeLeft % 3600) / 60).toString().padStart(2, '0')
    const seconds = (timeLeft % 60).toString().padStart(2, '0')

    const handleCopy = () => {
        navigator.clipboard.writeText('SCONTO20')
        setCopied(true)
        setTimeout(() => setCopied(false), 2000)
    }

    return (
        <div className="fixed top-0 left-0 right-0 h-[40px] bg-corteccia text-panna flex items-center justify-center px-4 z-[10000] shadow-md border-b border-white/5">
            <div className="flex items-center gap-2 sm:gap-4 w-full max-w-6xl mx-auto justify-between lg:justify-center">

                {/* Left side: text + code */}
                <div className="flex items-center gap-2 sm:gap-3 flex-1 lg:flex-none justify-start lg:justify-center overflow-hidden">
                    <span className="font-heading tracking-[0.1em] text-[10px] sm:text-xs hidden md:inline text-panna/70 uppercase">
                        Offerta limitata
                    </span>
                    <span className="hidden md:inline text-white/30">·</span>
                    <span className="font-sans text-[11px] sm:text-xs font-semibold whitespace-nowrap">
                        -20% <span className="hidden sm:inline">con codice</span>
                    </span>
                    <button
                        onClick={handleCopy}
                        className="group flex flex-shrink-0 items-center justify-center gap-1.5 bg-panna/10 hover:bg-panna/20 active:bg-panna/30 transition-all px-2.5 py-1.5 sm:px-3 sm:py-1.5 rounded-md border border-panna/15 shadow-sm min-h-[28px]"
                        title="Copia codice"
                        aria-label="Copia codice SCONTO20"
                    >
                        <span className="font-heading font-bold tracking-widest text-[10px] sm:text-xs uppercase text-argilla group-hover:text-white transition-colors">
                            SCONTO20
                        </span>
                        {copied ? (
                            <Check className="w-3.5 h-3.5 text-green-400" />
                        ) : (
                            <Copy className="w-3.5 h-3.5 text-white/60 group-hover:text-white transition-colors" />
                        )}
                        {copied && <span className="hidden lg:inline text-[10px] font-sans ml-1 text-green-400">Copiato</span>}
                    </button>

                    <span className="hidden sm:inline text-white/30 ml-1">|</span>

                    {/* Timer */}
                    <div className="hidden sm:flex items-center gap-1 font-mono text-[11px] sm:text-xs font-medium text-white/80 tabular-nums">
                        <span>{hours}</span>:<span>{minutes}</span>:<span>{seconds}</span>
                    </div>
                </div>

                {/* Right side: CTA */}
                <a
                    href="https://www.booking.com/hotel/it/agriturismo-agape.html"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-shrink-0 flex items-center justify-center gap-1.5 text-[10px] sm:text-[10px] font-heading font-bold tracking-widest uppercase bg-argilla text-white px-3 sm:px-4 py-1.5 sm:py-1.5 rounded-full hover:bg-[#24472f] transition-all min-h-[28px]"
                >
                    Prenota
                </a>
            </div>
        </div>
    )
}
