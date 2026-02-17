"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { ArrowRight, Flower, ShieldCheck, Heart, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import { FloralBackground } from "@/components/layout/FloralBackground"

export default function LandingPage() {
  return (
    <FloralBackground>
      <div className="flex flex-col items-center justify-center min-h-screen text-center space-y-12 max-w-4xl mx-auto px-6">

        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-6"
        >
          <div className="mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-6">
            <Flower className="w-8 h-8 text-primary" />
          </div>

          <h1 className="text-5xl md:text-7xl font-serif font-bold text-primary tracking-tight leading-tight">
            Your thoughts deserve <br /> a <span className="text-secondary-foreground italic">beautiful</span> home.
          </h1>

          <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            A safe, floral sanctuary for your daily growth, emotional healing, and mental clarity.
          </p>
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5, duration: 0.5 }}
          className="flex flex-col sm:flex-row gap-4"
        >
          <Link href="/login">
            <Button size="lg" className="px-8 text-lg rounded-full shadow-xl shadow-primary/20 hover:shadow-primary/40 transition-all h-14">
              Start Your Ritual <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </Link>
          <Link href="/login">
            <Button variant="outline" size="lg" className="px-8 text-lg rounded-full h-14 border-primary/20 hover:bg-primary/5">
              Log In
            </Button>
          </Link>
        </motion.div>

        {/* Features / Philosophy */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-16"
        >
          <div className="flex flex-col items-center gap-3">
            <div className="bg-white/60 p-4 rounded-2xl shadow-sm">
              <ShieldCheck className="w-6 h-6 text-primary" />
            </div>
            <h3 className="font-serif font-semibold text-lg text-primary">Private & Secure</h3>
            <p className="text-sm text-muted-foreground">Your data is encrypted and yours alone.</p>
          </div>

          <div className="flex flex-col items-center gap-3">
            <div className="bg-white/60 p-4 rounded-2xl shadow-sm">
              <Heart className="w-6 h-6 text-rose-400" />
            </div>
            <h3 className="font-serif font-semibold text-lg text-primary">Emotion First</h3>
            <p className="text-sm text-muted-foreground">Track 27+ moods with deep insights.</p>
          </div>

          <div className="flex flex-col items-center gap-3">
            <div className="bg-white/60 p-4 rounded-2xl shadow-sm">
              <Sparkles className="w-6 h-6 text-amber-400" />
            </div>
            <h3 className="font-serif font-semibold text-lg text-primary">Daily Growth</h3>
            <p className="text-sm text-muted-foreground">Guided rituals for a better you.</p>
          </div>
        </motion.div>

        {/* Footer */}
        <motion.footer
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-6 text-xs text-muted-foreground/60"
        >
          © 2026 Journal App. Built with intent.
        </motion.footer>
      </div>
    </FloralBackground>
  )
}
