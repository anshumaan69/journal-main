"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { useUserStore } from "@/lib/store/userStore"
import { FloralBackground } from "@/components/layout/FloralBackground"

export default function RitualLayout({
    children,
}: {
    children: React.ReactNode
}) {
    const router = useRouter()
    const user = useUserStore((state) => state.user)
    const isAuthenticated = useUserStore((state) => state.isAuthenticated)
    const _hasHydrated = useUserStore((state) => state._hasHydrated)

    useEffect(() => {
        if (!_hasHydrated) return

        if (!isAuthenticated) {
            router.push("/login")
            return
        }

        // Enforcement: If onboarding is not complete, send back to onboarding
        if (user && !user.onboardingCompleted) {
            router.push("/onboarding")
        }
    }, [_hasHydrated, isAuthenticated, user, router])

    if (!_hasHydrated || !isAuthenticated) return null

    // Prevent rendering children if onboarding is incomplete
    if (user && !user.onboardingCompleted) return null

    return <FloralBackground>{children}</FloralBackground>
}
