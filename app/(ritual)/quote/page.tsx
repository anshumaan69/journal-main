"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { motion } from "framer-motion"
import { useMoodStore } from "@/lib/store/moodStore"
import { getQuoteForMood, QUOTES } from "@/lib/constants/quotes"

export default function QuotePage() {
    const router = useRouter()
    const mood = useMoodStore((state) => state.currentMood)
    const [quote, setQuote] = useState("")

    useEffect(() => {
        if (!mood) {
            router.push("/check-in")
            return
        }
        const selectedQuote = getQuoteForMood(mood.id) || QUOTES.default[0]
        setQuote(selectedQuote)

        // Auto-redirect to breathing after 5 seconds
        const timer = setTimeout(() => {
            router.push("/breathing")
        }, 5000)

        return () => clearTimeout(timer)
    }, [mood, router])

    if (!quote) return null

    return (
        <div className="flex flex-col items-center justify-center min-h-screen p-8 text-center bg-transparent">
            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1 }}
                className="max-w-3xl"
            >
                <h1 className="text-3xl md:text-5xl font-serif font-medium leading-relaxed text-primary/90 italic">
                    "{quote}"
                </h1>
                <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: "100px" }}
                    transition={{ delay: 1, duration: 1 }}
                    className="h-1 bg-secondary mx-auto mt-8 rounded-full"
                />
            </motion.div>

            <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 3 }}
                className="absolute bottom-10 text-muted-foreground text-sm animate-pulse"
            >
                Breathe...
            </motion.p>
        </div>
    )
}
