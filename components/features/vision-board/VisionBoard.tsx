"use client"

import { useState, useRef } from "react"
import { Reorder } from "framer-motion"
import { Plus, X, Upload } from "lucide-react"
import { Button } from "@/components/ui/button"
import { visionBoardApi } from "@/lib/api"
import { useUserStore } from "@/lib/store/userStore"
import { toast } from "sonner"

export function VisionBoard() {
    const [items, setItems] = useState([
        { id: "1", type: "image", src: "https://images.unsplash.com/photo-1490750967868-bcdf92dd2184?auto=format&fit=crop&w=600&q=80" },
        { id: "2", type: "image", src: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80" },
        { id: "3", type: "image", src: "https://images.unsplash.com/photo-1519681393798-2f88cfcb4b6d?auto=format&fit=crop&w=600&q=80" },
    ])
    const [isUploading, setIsUploading] = useState(false)
    const fileInputRef = useRef<HTMLInputElement>(null)
    const { token } = useUserStore()

    const [isDragging, setIsDragging] = useState(false)

    const handleUploadClick = () => {
        fileInputRef.current?.click()
    }

    const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0]
        if (!file || !token) return

        try {
            setIsUploading(true)
            const result = await visionBoardApi.uploadImage(file, token)

            const newId = Math.random().toString(36).substr(2, 9)
            setItems([...items, { id: newId, type: "image", src: result.url }])
            toast.success("Image uploaded successfully")
        } catch (error) {
            console.error('Upload failed:', error)
            toast.error("Failed to upload image")
        } finally {
            setIsUploading(false)
            if (fileInputRef.current) {
                fileInputRef.current.value = ''
            }
        }
    }

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h2 className="text-2xl font-serif font-bold text-primary">My Vision</h2>
                <input
                    type="file"
                    ref={fileInputRef}
                    className="hidden"
                    accept="image/*"
                    onChange={handleFileSelect}
                />
                <Button onClick={handleUploadClick} variant="outline" className="gap-2" disabled={isUploading}>
                    {isUploading ? (
                        <div className="w-4 h-4 border-2 border-primary/30 border-t-primary rounded-full animate-spin" />
                    ) : (
                        <Upload className="w-4 h-4" />
                    )}
                    {isUploading ? 'Uploading...' : 'Add Image'}
                </Button>
            </div>

            <Reorder.Group
                axis="y"
                values={items}
                onReorder={setItems}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
                {items.map((item) => (
                    <Reorder.Item
                        key={item.id}
                        value={item}
                        className="relative group aspect-square rounded-xl overflow-hidden shadow-sm bg-secondary/10 cursor-grab active:cursor-grabbing"
                        onDragStart={() => setIsDragging(true)}
                        onDragEnd={() => setIsDragging(false)}
                    >
                        <img
                            src={item.src}
                            alt="Vision"
                            className="w-full h-full object-cover transition-transform group-hover:scale-105"
                        />
                        <button
                            className="absolute top-2 right-2 bg-white/80 p-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                            onClick={() => setItems(items.filter(i => i.id !== item.id))}
                        >
                            <X className="w-4 h-4 text-destructive" />
                        </button>
                    </Reorder.Item>
                ))}

                {/* Placeholder for "Add" visual */}
                <div
                    className="aspect-square rounded-xl border-2 border-dashed border-primary/20 flex flex-col items-center justify-center text-primary/40 hover:text-primary hover:border-primary/50 hover:bg-primary/5 transition-all cursor-pointer"
                    onClick={handleUploadClick}
                >
                    <Plus className="w-12 h-12 mb-2" />
                    <span className="font-medium">Add to Board</span>
                </div>
            </Reorder.Group>
        </div>
    )
}
