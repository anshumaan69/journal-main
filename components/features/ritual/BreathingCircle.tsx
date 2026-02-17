"use client"

import { motion } from "framer-motion"
import { useEffect, useState } from "react"

const CYCLE_DURATION = 12000 // 4s inhale, 4s hold, 4s exhale

export function BreathingCircle({ onComplete }: { onComplete: () => void }) {
    const [instruction, setInstruction] = useState("Inhale")

    useEffect(() => {
        const cycle = () => {
            setInstruction("Inhale")
            setTimeout(() => setInstruction("Hold"), 4000)
            setTimeout(() => setInstruction("Exhale"), 8000)
        }

        cycle() // Initial
        const interval = setInterval(cycle, CYCLE_DURATION)

        // Complete after 2 cycles (24s)
        const timeout = setTimeout(onComplete, CYCLE_DURATION * 2)

        return () => {
            clearInterval(interval)
            clearTimeout(timeout)
        }
    }, [onComplete])

    return (
        <div className="relative flex items-center justify-center w-80 h-80">
            {/* Outer Pulse */}
            <motion.div
                animate={{
                    scale: [1, 1.5, 1.5, 1],
                    opacity: [0.3, 0.1, 0.1, 0.3],
                }}
                transition={{
                    duration: CYCLE_DURATION / 1000,
                    times: [0, 0.33, 0.66, 1],
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
                className="absolute inset-0 rounded-full bg-secondary blur-3xl"
            />

            {/* Main Circle */}
            <motion.div
                animate={{
                    scale: [1, 1.3, 1.3, 1],
                }}
                transition={{
                    duration: CYCLE_DURATION / 1000,
                    times: [0, 0.33, 0.66, 1],
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
                className="w-48 h-48 rounded-full bg-gradient-to-br from-primary/20 to-secondary/20 shadow-[0_0_60px_rgba(255,255,255,0.5)] backdrop-blur-sm flex items-center justify-center border border-white/30"
            >
                <span className="text-2xl font-serif text-primary/80 font-medium tracking-widest uppercase">
                    {instruction}
                </span>
            </motion.div>
        </div>
    )
}
