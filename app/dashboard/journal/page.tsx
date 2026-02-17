import { Editor } from "@/components/features/journal/Editor"

export default function JournalPage() {
    return (
        <div className="space-y-6">
            <div className="space-y-2">
                <h1 className="text-3xl font-serif font-bold text-primary">Daily Journal</h1>
                <p className="text-muted-foreground">Unburden your mind.</p>
            </div>
            <Editor />
        </div>
    )
}
