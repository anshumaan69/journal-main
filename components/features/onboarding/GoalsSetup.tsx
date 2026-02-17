"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { motion } from "framer-motion"
import { Plus, X, Save, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { useUserStore } from "@/lib/store/userStore"
import { toast } from "sonner"
import { goalApi } from "@/lib/api"

type GoalType = "longTerm" | "shortTerm" | "yearly" | "monthly" | "daily"

interface GoalSection {
    id: GoalType
    title: string
    description: string
    placeholder: string
}

const SECTIONS: GoalSection[] = [
    { id: "longTerm", title: "Long Term Vision 🔮", description: "Where do you see yourself in 5+ years?", placeholder: "e.g. Become a published author" },
    { id: "shortTerm", title: "Short Term Focus 🎯", description: "What are you building in the next 1-2 years?", placeholder: "e.g. Finish writing my first draft" },
    { id: "yearly", title: "This Year's Intentions ⭐", description: "Themes and main objectives for 2026.", placeholder: "e.g. Prioritize mental health" },
    { id: "monthly", title: "Monthly Goals 🌙", description: "Actionable steps for this month.", placeholder: "e.g. Write 500 words daily" },
    { id: "daily", title: "Daily Rituals ☀️", description: "Small habits that compound over time.", placeholder: "e.g. Morning meditation" },
]

export function GoalsSetup() {
    const router = useRouter()
    const setGoals = useUserStore((state) => state.setGoals)

    const [goals, setGoalsState] = useState<Record<GoalType, string[]>>({
        longTerm: [],
        shortTerm: [],
        yearly: [],
        monthly: [],
        daily: [],
    })

    const [inputs, setInputs] = useState<Record<GoalType, string>>({
        longTerm: "",
        shortTerm: "",
        yearly: "",
        monthly: "",
        daily: "",
    })

    const [isLoading, setIsLoading] = useState(false)
    const token = useUserStore((state) => state.token)

    const addGoal = (type: GoalType) => {
        if (!inputs[type].trim()) return
        setGoalsState(prev => ({
            ...prev,
            [type]: [...prev[type], inputs[type].trim()]
        }))
        setInputs(prev => ({ ...prev, [type]: "" }))
    }

    const removeGoal = (type: GoalType, index: number) => {
        setGoalsState(prev => ({
            ...prev,
            [type]: prev[type].filter((_, i) => i !== index)
        }))
    }

    const isPathComplete = Object.values(goals).some(g => g.length > 0)

    const handleSave = async () => {
        if (!isPathComplete) {
            toast.error("Please add at least one goal to define your path.")
            return
        }
        setIsLoading(true)
        try {
            if (token) {
                // Save all goals sequentially
                for (const type of Object.keys(goals) as GoalType[]) {
                    for (const content of goals[type]) {
                        await goalApi.createGoal({ type, content }, token)
                    }
                }

                // Mark goals as set on the backend
                const { userApi } = await import("@/lib/api")
                await userApi.updateProfile({ goalsSet: true }, token)
            }

            setGoals()
            toast.success("Goals saved successfully")
            router.push("/check-in")
        } catch (error: any) {
            toast.error(`Failed to save goals: ${error.message}`)
        } finally {
            setIsLoading(false)
        }
    }

    return (
        <div className="w-full max-w-2xl mx-auto pb-20 space-y-8">
            <div className="text-center space-y-2 mb-8">
                <motion.h1
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-4xl font-serif font-bold text-primary"
                >
                    Define Your Path
                </motion.h1>
                <p className="text-muted-foreground text-lg">
                    Setting intentions aligns your daily actions with your purpose.
                </p>
            </div>

            {SECTIONS.map((section, idx) => (
                <motion.div
                    key={section.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.1 }}
                >
                    <Card className="border-none shadow-md bg-white/70 backdrop-blur-sm">
                        <CardHeader>
                            <CardTitle className="text-xl text-primary">{section.title}</CardTitle>
                            <CardDescription>{section.description}</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="flex gap-2">
                                <Input
                                    value={inputs[section.id]}
                                    onChange={(e) => setInputs({ ...inputs, [section.id]: e.target.value })}
                                    placeholder={section.placeholder}
                                    className="flex-1"
                                    onKeyDown={(e) => e.key === "Enter" && addGoal(section.id)}
                                />
                                <Button onClick={() => addGoal(section.id)} size="icon" variant="outline">
                                    <Plus className="w-4 h-4" />
                                </Button>
                            </div>

                            <div className="flex flex-wrap gap-2">
                                {goals[section.id].map((goal, i) => (
                                    <motion.div
                                        key={i}
                                        initial={{ scale: 0.8, opacity: 0 }}
                                        animate={{ scale: 1, opacity: 1 }}
                                        className="flex items-center gap-2 bg-secondary/20 text-secondary-foreground px-3 py-1.5 rounded-full text-sm font-medium border border-secondary/30"
                                    >
                                        {goal}
                                        <button onClick={() => removeGoal(section.id, i)} className="text-muted-foreground hover:text-destructive transition-colors">
                                            <X className="w-3 h-3" />
                                        </button>
                                    </motion.div>
                                ))}
                                {goals[section.id].length === 0 && (
                                    <p className="text-sm text-muted-foreground/60 italic">No goals added yet.</p>
                                )}
                            </div>
                        </CardContent>
                    </Card>
                </motion.div>
            ))}

            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 }}
                className="flex justify-center pt-8"
            >
                <Button
                    size="lg"
                    className="px-10 text-lg shadow-xl shadow-primary/20 hover:shadow-primary/40 transition-shadow"
                    onClick={handleSave}
                    disabled={!isPathComplete || isLoading}
                >
                    Save & Begin Ritual <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
            </motion.div>
        </div>
    )
}
