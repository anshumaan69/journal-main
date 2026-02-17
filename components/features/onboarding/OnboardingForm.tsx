"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { motion, AnimatePresence } from "framer-motion"
import { ArrowRight, Globe, Brain, User, Clock, Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue
} from "@/components/ui/select"
import { Progress } from "@/components/ui/progress"
import { Card, CardContent } from "@/components/ui/card"
import { useUserStore } from "@/lib/store/userStore"
import { userApi } from "@/lib/api"
import { toast } from "sonner"
import { cn } from "@/lib/utils"

const MENTAL_FOCUS_OPTIONS = [
    { id: "growth", label: "Self Growth", emoji: "🌱", color: "bg-green-100 hover:bg-green-200 border-green-200" },
    { id: "peace", label: "Inner Peace", emoji: "🕊️", color: "bg-blue-100 hover:bg-blue-200 border-blue-200" },
    { id: "healing", label: "Emotional Healing", emoji: "❤️‍🩹", color: "bg-rose-100 hover:bg-rose-200 border-rose-200" },
    { id: "productivity", label: "Productivity", emoji: "🚀", color: "bg-amber-100 hover:bg-amber-200 border-amber-200" },
    { id: "gratitude", label: "Gratitude", emoji: "🙏", color: "bg-purple-100 hover:bg-purple-200 border-purple-200" },
]

export function OnboardingForm() {
    const router = useRouter()
    const updateUser = useUserStore((state) => state.updateUser)
    const token = useUserStore((state) => state.token)

    const [step, setStep] = useState(1)
    const [isLoading, setIsLoading] = useState(false)
    const [formData, setFormData] = useState({
        name: "",
        age: "",
        language: "english",
        timezone: "",
        focus: [] as string[],
    })

    useEffect(() => {
        const tz = Intl.DateTimeFormat().resolvedOptions().timeZone
        setFormData(prev => ({ ...prev, timezone: tz }))
    }, [])

    const handleNext = () => {
        if (step < 3) {
            setStep(step + 1)
        } else {
            handleSubmit()
        }
    }

    const handleSubmit = async () => {
        setIsLoading(true)
        try {
            if (token) {
                await userApi.updateProfile({
                    name: formData.name,
                    language: formData.language,
                    timezone: formData.timezone,
                    age: formData.age ? parseInt(formData.age) : undefined,
                    focus: formData.focus,
                    onboardingCompleted: true
                }, token)
            }

            updateUser({
                name: formData.name,
                onboardingCompleted: true,
            })

            toast.success("Profile saved successfully!")
            router.push("/onboarding/goals")
        } catch (error: any) {
            toast.error(`Failed to save profile: ${error.message}`)
        } finally {
            setIsLoading(false)
        }
    }

    const toggleFocus = (id: string) => {
        setFormData(prev => {
            const isSelected = prev.focus.includes(id)
            if (isSelected) return { ...prev, focus: prev.focus.filter(f => f !== id) }
            if (prev.focus.length >= 3) return prev // Limit to 3?
            return { ...prev, focus: [...prev.focus, id] }
        })
    }

    const isProfileComplete = formData.name.trim().length > 0 && formData.focus.length > 0;
    const progress = (step / 3) * 100;

    return (
        <div className="w-full max-w-lg mx-auto space-y-8">
            <div className="space-y-2 text-center">
                <motion.h1
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-3xl font-serif font-bold text-primary"
                >
                    Let's get to know you
                </motion.h1>
                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.1 }}
                    className="text-muted-foreground"
                >
                    Step {step} of 3
                </motion.p>
                <Progress value={progress} className="h-2" />
            </div>

            <Card className="border-none shadow-lg bg-white/60 backdrop-blur-sm overflow-hidden">
                <CardContent className="p-8 min-h-[400px] flex flex-col justify-center">
                    <AnimatePresence mode="wait">
                        {step === 1 && (
                            <motion.div
                                key="step1"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                className="space-y-6"
                            >
                                <div className="space-y-4">
                                    <Label htmlFor="name" className="text-lg">What should we call you?</Label>
                                    <div className="relative">
                                        <User className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
                                        <Input
                                            id="name"
                                            value={formData.name}
                                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                            className="pl-10 text-lg h-12"
                                            placeholder="Your Name"
                                            autoFocus
                                        />
                                    </div>
                                </div>

                                <div className="space-y-4">
                                    <Label htmlFor="age" className="text-lg">Your Age (Optional)</Label>
                                    <Input
                                        id="age"
                                        type="number"
                                        value={formData.age}
                                        onChange={(e) => setFormData({ ...formData, age: e.target.value })}
                                        className="text-lg h-12"
                                        placeholder="e.g. 25"
                                    />
                                </div>
                            </motion.div>
                        )}

                        {step === 2 && (
                            <motion.div
                                key="step2"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                className="space-y-6"
                            >
                                <div className="space-y-4">
                                    <Label className="text-lg flex items-center gap-2">
                                        <Globe className="w-5 h-5" /> Preferred Language
                                    </Label>
                                    <Select
                                        value={formData.language}
                                        onValueChange={(v) => setFormData({ ...formData, language: v })}
                                    >
                                        <SelectTrigger className="h-12 text-lg">
                                            <SelectValue placeholder="Select language" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="english">English</SelectItem>
                                            <SelectItem value="hindi">Hindi</SelectItem>
                                            <SelectItem value="spanish">Spanish</SelectItem>
                                            <SelectItem value="french">French</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>

                                <div className="space-y-4">
                                    <Label className="text-lg flex items-center gap-2">
                                        <Clock className="w-5 h-5" /> Timezone
                                    </Label>
                                    <Select
                                        value={formData.timezone}
                                        onValueChange={(v) => setFormData({ ...formData, timezone: v })}
                                    >
                                        <SelectTrigger className="h-12 text-lg">
                                            <SelectValue placeholder="Select timezone" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value={Intl.DateTimeFormat().resolvedOptions().timeZone}>
                                                {Intl.DateTimeFormat().resolvedOptions().timeZone} (Detected)
                                            </SelectItem>
                                            {/* Mock other options */}
                                            <SelectItem value="UTC">UTC</SelectItem>
                                            <SelectItem value="America/New_York">Eastern Time</SelectItem>
                                            <SelectItem value="Asia/Kolkata">India Standard Time</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                            </motion.div>
                        )}

                        {step === 3 && (
                            <motion.div
                                key="step3"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                className="space-y-6"
                            >
                                <div className="space-y-2">
                                    <Label className="text-lg flex items-center gap-2">
                                        <Brain className="w-5 h-5" /> What brings you here?
                                    </Label>
                                    <p className="text-sm text-muted-foreground">Select up to 3 areas of focus.</p>
                                </div>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                    {MENTAL_FOCUS_OPTIONS.map((option) => {
                                        const isSelected = formData.focus.includes(option.id)
                                        return (
                                            <button
                                                key={option.id}
                                                onClick={() => toggleFocus(option.id)}
                                                className={cn(
                                                    "flex items-center gap-3 p-4 rounded-xl border transition-all text-left",
                                                    isSelected
                                                        ? `bg-primary/10 border-primary ring-1 ring-primary`
                                                        : "bg-white border-border hover:border-primary/50"
                                                )}
                                            >
                                                <span className="text-2xl">{option.emoji}</span>
                                                <span className="font-medium">{option.label}</span>
                                                {isSelected && <Check className="ml-auto w-4 h-4 text-primary" />}
                                            </button>
                                        )
                                    })}
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </CardContent>
            </Card>

            <div className="flex justify-between items-center pt-4">
                <Button
                    variant="ghost"
                    onClick={() => step > 1 && setStep(step - 1)}
                    disabled={step === 1}
                    className={step === 1 ? "invisible" : ""}
                >
                    Back
                </Button>
                <Button
                    onClick={handleNext}
                    disabled={(step === 1 && !formData.name) || (step === 3 && !isProfileComplete)}
                    className="px-8"
                >
                    {step === 3 ? "Complete Setup" : "Continue"} <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
            </div>
        </div>
    )
}
