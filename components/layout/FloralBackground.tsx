"use client"

import { motion } from "framer-motion"

export function FloralBackground({ children }: { children: React.ReactNode }) {
    return (
        <div className="relative min-h-screen w-full overflow-hidden bg-background">
            {/* Soft Gradient Mesh */}
            <div className="absolute inset-0 z-0 opacity-40">
                <div className="absolute top-[-10%] left-[-10%] h-[500px] w-[500px] rounded-full bg-primary/30 blur-[100px]" />
                <div className="absolute top-[20%] right-[-10%] h-[400px] w-[400px] rounded-full bg-secondary/30 blur-[100px]" />
                <div className="absolute bottom-[-10%] left-[20%] h-[600px] w-[600px] rounded-full bg-accent/30 blur-[100px]" />
            </div>

            {/* Floating Petals/Organic Shapes */}
            <div className="absolute inset-0 z-0 pointer-events-none">
                <motion.div
                    animate={{
                        y: [0, -20, 0],
                        rotate: [0, 10, 0],
                    }}
                    transition={{
                        duration: 5,
                        repeat: Infinity,
                        ease: "easeInOut",
                    }}
                    className="absolute top-20 left-20 w-16 h-16 opacity-20"
                >
                    {/* SVG Petal Shape */}
                    <svg viewBox="0 0 100 100" fill="currentColor" className="text-primary">
                        <path d="M50 0 C20 0 0 20 0 50 C0 80 20 100 50 100 C80 100 100 80 100 50 C100 20 80 0 50 0 Z" />
                    </svg>
                </motion.div>
                <motion.div
                    animate={{
                        y: [0, 30, 0],
                        rotate: [0, -15, 0],
                    }}
                    transition={{
                        duration: 7,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: 1,
                    }}
                    className="absolute bottom-40 right-20 w-24 h-24 opacity-20"
                >
                    {/* SVG Leaf Shape */}
                    <svg viewBox="0 0 100 100" fill="currentColor" className="text-secondary">
                        <path d="M50 0 C20 20 0 50 0 80 C20 100 50 80 50 60 C50 80 80 100 100 80 C100 50 80 20 50 0 Z" />
                    </svg>
                </motion.div>
            </div>

            {/* Content */}
            <div className="relative z-10 flex min-h-screen flex-col items-center justify-center p-4">
                {children}
            </div>
        </div>
    )
}
