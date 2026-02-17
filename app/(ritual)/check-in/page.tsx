import { MoodGrid } from "@/components/features/mood/MoodGrid"

export default function CheckInPage() {
    return (
        <div className="flex flex-col items-center justify-center min-h-screen py-10 space-y-8">
            <div className="text-center space-y-2">
                <h1 className="text-4xl font-serif font-bold text-primary tracking-tight">
                    How are you feeling right now?
                </h1>
                <p className="text-muted-foreground text-lg">
                    Select the emotion that resonates with you.
                </p>
            </div>
            <MoodGrid />
        </div>
    )
}
