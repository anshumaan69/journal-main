"use client"

import { useEffect, useState } from "react"
import { motion } from "framer-motion"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { BookOpen, Flower, Image as ImageIcon, ArrowRight } from "lucide-react"
import { Button, buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { useUserStore } from "@/lib/store/userStore"
import { useMoodStore } from "@/lib/store/moodStore"

export default function DashboardPage() {
    const router = useRouter()
    const user = useUserStore((state) => state.user)
    const currentMood = useMoodStore((state) => state.currentMood)
    const [greeting, setGreeting] = useState("Good Morning")

    useEffect(() => {
        const hour = new Date().getHours()
        if (hour < 12) setGreeting("Good Morning")
        else if (hour < 18) setGreeting("Good Afternoon")
        else setGreeting("Good Evening")
    }, [])

    if (!user) {
        // Should be redirected by layout or middleware ideally
        return null
    }

    return (
        <div className="space-y-8">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
            >
                <h1 className="text-4xl font-serif font-bold text-primary">
                    {greeting}, {user.name ? user.name.split(' ')[0] : 'friend'}.
                </h1>
                <p className="text-muted-foreground mt-2">
                    Your sanctuary is ready.
                </p>
            </motion.div>

            {/* Mood Check-In Widget */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
            >
                <Card className="bg-primary/5 border-primary/20 overflow-hidden relative">
                    <div className="absolute top-0 right-0 p-4 opacity-10">
                        <Flower className="w-24 h-24 text-primary" />
                    </div>
                    <CardContent className="p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
                        <div>
                            <h3 className="text-lg font-serif font-semibold text-primary">
                                {currentMood ? `You are feeling ${currentMood.label}` : "How are you feeling?"}
                            </h3>
                            <p className="text-sm text-muted-foreground mt-1">
                                {currentMood
                                    ? "Honor this emotion. It is valid."
                                    : "Take a moment to check in with yourself."}
                            </p>
                        </div>
                        <Link
                            href="/check-in"
                            className={cn(
                                buttonVariants({ variant: currentMood ? "outline" : "default" }),
                                "transition-all hover:scale-105 active:scale-95 cursor-pointer"
                            )}
                        >
                            {currentMood ? "Update Mood" : "Begin Ritual"}
                        </Link>
                    </CardContent>
                </Card>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Journal Entry */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                >
                    <Card className="hover:shadow-lg transition-shadow cursor-pointer h-full" onClick={() => router.push("/dashboard/journal")}>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <BookOpen className="w-5 h-5 text-secondary-foreground" />
                                Daily Journal
                            </CardTitle>
                            <CardDescription>Capture your thoughts and gratitude.</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="bg-secondary/10 rounded-lg p-4 text-sm text-muted-foreground italic h-32 flex items-center justify-center border border-dashed border-secondary/30">
                                "What made you smile today?"
                            </div>
                            <Button variant="link" className="mt-2 pl-0 text-primary">
                                Start Writing <ArrowRight className="w-4 h-4 ml-1" />
                            </Button>
                        </CardContent>
                    </Card>
                </motion.div>

                {/* Vision Board */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                >
                    <Card className="hover:shadow-lg transition-shadow cursor-pointer h-full" onClick={() => router.push("/dashboard/vision-board")}>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <ImageIcon className="w-5 h-5 text-accent-foreground" />
                                Vision Board
                            </CardTitle>
                            <CardDescription>Visualize your dreams.</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="grid grid-cols-2 gap-2 h-32 overflow-hidden rounded-lg opacity-80">
                                <div className="bg-rose-100 w-full h-full" />
                                <div className="bg-teal-100 w-full h-full" />
                                <div className="bg-amber-100 w-full h-full" />
                                <div className="bg-indigo-100 w-full h-full" />
                            </div>
                            <Button variant="link" className="mt-2 pl-0 text-primary">
                                View Board <ArrowRight className="w-4 h-4 ml-1" />
                            </Button>
                        </CardContent>
                    </Card>
                </motion.div>
            </div>
        </div>
    )
}
