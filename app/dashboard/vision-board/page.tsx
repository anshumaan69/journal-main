import { VisionBoard } from "@/components/features/vision-board/VisionBoard"

export default function VisionBoardPage() {
    return (
        <div className="space-y-6">
            <div className="space-y-2">
                <h1 className="text-3xl font-serif font-bold text-primary">Vision Board</h1>
                <p className="text-muted-foreground">Visualize your dreams.</p>
            </div>
            <VisionBoard />
        </div>
    )
}
