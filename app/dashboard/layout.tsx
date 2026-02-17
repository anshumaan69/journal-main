"use client"

import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { motion } from "framer-motion"
import { useEffect } from "react"
import { LayoutDashboard, BookOpen, Image as ImageIcon, Settings, LogOut, Flower } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { useUserStore } from "@/lib/store/userStore"
import { FloralBackground } from "@/components/layout/FloralBackground"
import Cookies from "js-cookie"

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode
}) {
    const pathname = usePathname()
    const router = useRouter()
    const logout = useUserStore((state) => state.logout)
    const isAuthenticated = useUserStore((state) => state.isAuthenticated)
    const _hasHydrated = useUserStore((state) => state._hasHydrated)

    useEffect(() => {
        // Only run check if we have finished rehydrating the store from localStorage
        if (!_hasHydrated) return

        const token = Cookies.get("auth_token")
        if (!isAuthenticated || !token) {
            logout()
            return
        }

        // Redirect to onboarding if not completed
        const user = useUserStore.getState().user
        if (user && !user.onboardingCompleted) {
            router.push("/onboarding")
        }
    }, [_hasHydrated, isAuthenticated, logout, router])

    if (!_hasHydrated || !isAuthenticated) return null

    // Also check onboarding status during render to prevent flickering
    const user = useUserStore.getState().user
    if (user && !user.onboardingCompleted) return null

    const NAV_ITEMS = [
        { label: "Sanctuary", href: "/dashboard", icon: LayoutDashboard },
        { label: "Journal", href: "/dashboard/journal", icon: BookOpen },
        { label: "Vision Board", href: "/dashboard/vision-board", icon: ImageIcon },
        { label: "Settings", href: "/dashboard/settings", icon: Settings },
    ]

    return (
        <div className="flex min-h-screen bg-background">
            {/* Sidebar */}
            <aside className="w-64 border-r border-border/40 bg-white/50 backdrop-blur-md fixed h-full z-20 hidden md:flex flex-col">
                <div className="p-6 flex items-center gap-2">
                    <div className="bg-primary/10 p-2 rounded-full">
                        <Flower className="w-6 h-6 text-primary" />
                    </div>
                    <span className="font-serif text-xl font-bold tracking-tight text-primary">Journal</span>
                </div>

                <nav className="flex-1 px-4 space-y-2">
                    {NAV_ITEMS.map((item) => {
                        const isActive = pathname === item.href
                        return (
                            <Link key={item.href} href={item.href}>
                                <div className={cn(
                                    "flex items-center gap-3 px-4 py-3 rounded-xl transition-all",
                                    isActive
                                        ? "bg-primary text-primary-foreground shadow-md shadow-primary/20"
                                        : "text-muted-foreground hover:bg-secondary/20 hover:text-secondary-foreground"
                                )}>
                                    <item.icon className="w-5 h-5" />
                                    <span className="font-medium">{item.label}</span>
                                </div>
                            </Link>
                        )
                    })}
                </nav>

                <div className="p-4 border-t border-border/40">
                    <Button variant="ghost" className="w-full justify-start text-muted-foreground hover:text-destructive" onClick={logout}>
                        <LogOut className="w-5 h-5 mr-3" />
                        Sign Out
                    </Button>
                </div>
            </aside>

            {/* Mobile Nav Trigger (TODO) */}

            {/* Main Content */}
            <main className="flex-1 md:ml-64 relative">
                <FloralBackground>
                    <div className="w-full max-w-5xl mx-auto p-6 md:p-10 space-y-8">
                        {children}
                    </div>
                </FloralBackground>
            </main>
        </div>
    )
}
