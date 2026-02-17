"use client"

import { useRouter } from "next/navigation"
import { motion } from "framer-motion"
import { MOODS, MoodOption } from "@/lib/constants/moods"
import { useMoodStore } from "@/lib/store/moodStore"
import { cn } from "@/lib/utils"

export function MoodGrid() {
    const router = useRouter()
    const setMood = useMoodStore((state) => state.setMood)

    const handleSelect = (mood: MoodOption) => {
        setMood(mood)
        // Add small delay for animation
        setTimeout(() => {
            router.push("/quote")
        }, 300)
    }

    return (
        <div className="w-full max-w-4xl mx-auto p-4">
            <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-9 gap-4">
                {MOODS.map((mood, idx) => (
                    <motion.button
                        key={mood.id}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: idx * 0.03 }}
                        whileHover={{ scale: 1.1, Rotate: 5 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => handleSelect(mood)}
                        className={cn(
                            "flex flex-col items-center justify-center p-3 rounded-2xl aspect-square transition-colors shadow-sm hover:shadow-md border border-transparent",
                            "bg-white/80 hover:bg-white",
                            `hover:${mood.color}`
                        )}
                    >
                        <span className="text-4xl mb-2 filter drop-shadow-sm">{mood.emoji}</span>
                        <span className="text-xs font-medium text-muted-foreground">{mood.label}</span>
                    </motion.button>
                ))}
            </div>
        </div>
    )
}
