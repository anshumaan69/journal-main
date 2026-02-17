"use client"

import { useRouter } from "next/navigation"
import { BreathingCircle } from "@/components/features/ritual/BreathingCircle"

export default function BreathingPage() {
    const router = useRouter()

    const handleComplete = () => {
        router.push("/affirmation")
    }

    return (
        <div className="flex flex-col items-center justify-center min-h-screen py-10 space-y-12">
            <div className="text-center space-y-2">
                <h1 className="text-3xl font-serif font-bold text-primary tracking-tight">
                    Center Yourself
                </h1>
                <p className="text-muted-foreground text-lg">
                    Follow the rhythm of your breath.
                </p>
            </div>

            <BreathingCircle onComplete={handleComplete} />

            <p className="text-sm text-muted-foreground/60 italic animate-pulse">
                Letting go of tension...
            </p>
        </div>
    )
}
