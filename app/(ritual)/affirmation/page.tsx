"use client"

import { useRouter } from "next/navigation"
import { motion } from "framer-motion"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function AffirmationPage() {
    const router = useRouter()

    return (
        <div className="flex flex-col items-center justify-center min-h-screen p-8 text-center space-y-12">
            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8 }}
            >
                <h1 className="text-4xl md:text-6xl font-serif font-medium text-primary leading-tight">
                    "I am grounded in this moment."
                </h1>
            </motion.div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.5 }}
            >
                <Button
                    size="lg"
                    className="px-8 text-lg rounded-full shadow-lg hover:shadow-xl transition-all"
                    onClick={() => router.push("/dashboard")}
                >
                    Enter My Sanctuary <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
            </motion.div>
        </div>
    )
}
