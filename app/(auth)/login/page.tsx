import { AuthForm } from "@/components/features/auth/AuthForm"
import { FloralBackground } from "@/components/layout/FloralBackground"

export default function LoginPage() {
    return (
        <FloralBackground>
            <div className="z-10 flex flex-col items-center gap-8">
                <div className="text-center space-y-2">
                    <h1 className="text-4xl font-serif font-bold text-primary tracking-tight">
                        Journal
                    </h1>
                    <p className="text-muted-foreground text-lg">
                        Your safe space for growth and reflection.
                    </p>
                </div>
                <AuthForm />
            </div>
        </FloralBackground>
    )
}
