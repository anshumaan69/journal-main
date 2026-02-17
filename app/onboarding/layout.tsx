"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { useUserStore } from "@/lib/store/userStore"
import { FloralBackground } from "@/components/layout/FloralBackground"

export default function OnboardingLayout({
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

        if (user?.onboardingCompleted && user?.goalsSet) {
            router.push("/check-in")
        }
    }, [_hasHydrated, isAuthenticated, user, router])

    if (!_hasHydrated || !isAuthenticated) return null

    return <FloralBackground>{children}</FloralBackground>
}
