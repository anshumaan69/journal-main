"use client"

import { useState, useRef, useEffect, useCallback } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Save, Loader2, Bold, Italic, List, Image, ChevronLeft, ChevronRight, Calendar, Lock } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { toast } from "sonner"
import { journalApi } from "@/lib/api"
import { useUserStore } from "@/lib/store/userStore"
import { format, addDays, isSameDay, subDays } from "date-fns"

export function Editor() {
    const token = useUserStore((state) => state.token)

    const [selectedDate, setSelectedDate] = useState(new Date())
    const [content, setContent] = useState("")
    const [entryId, setEntryId] = useState<string | null>(null)
    const [isSaving, setIsSaving] = useState(false)
    const [isLoading, setIsLoading] = useState(false)
    const textareaRef = useRef<HTMLTextAreaElement>(null)

    const isToday = isSameDay(selectedDate, new Date())

    // Fetch entry for selected date
    const fetchEntry = useCallback(async (date: Date) => {
        if (!token) return

        setIsLoading(true)
        try {
            const dateStr = format(date, "yyyy-MM-dd")
            const entry = await journalApi.getEntryByDate(dateStr, token)

            if (entry) {
                setContent(entry.content)
                setEntryId(entry.id)
            } else {
                setContent("")
                setEntryId(null)
            }
        } catch (error: any) {
            console.error("Failed to fetch entry:", error)
        } finally {
            setIsLoading(false)
        }
    }, [token])

    useEffect(() => {
        fetchEntry(selectedDate)
    }, [selectedDate, fetchEntry])

    // Auto-resize
    useEffect(() => {
        if (textareaRef.current) {
            textareaRef.current.style.height = "auto"
            textareaRef.current.style.height = textareaRef.current.scrollHeight + "px"
        }
    }, [content])

    const handleSave = async (silent = false) => {
        if (!isToday || !content.trim() || !token || isLoading) return

        setIsSaving(true)
        try {
            if (entryId) {
                await journalApi.updateEntry(entryId, { content }, token)
            } else {
                try {
                    const newEntry = await journalApi.createEntry({ content }, token)
                    setEntryId(newEntry.id)
                } catch (error: any) {
                    // If it already exists, try to fetch it again to get the ID
                    if (error.message.includes("already exists")) {
                        await fetchEntry(selectedDate)
                        // The next auto-save or manual save will use the new entryId
                        return
                    }
                    throw error
                }
            }
            if (!silent) toast.success("Entry saved.")
        } catch (error: any) {
            if (!silent) toast.error(`Failed to save: ${error.message}`)
        } finally {
            setIsSaving(false)
        }
    }

    // Auto-save logic
    useEffect(() => {
        if (!isToday || !content) return

        const timer = setTimeout(() => {
            handleSave(true)
        }, 3000)

        return () => clearTimeout(timer)
    }, [content, isToday])

    return (
        <div className="w-full max-w-4xl mx-auto space-y-4">
            {/* Date Navigation */}
            <div className="flex items-center justify-between px-4">
                <Button
                    variant="ghost"
                    size="sm"
                    className="gap-2"
                    onClick={() => setSelectedDate(prev => subDays(prev, 1))}
                >
                    <ChevronLeft className="w-4 h-4" /> Previous
                </Button>

                <div className="flex items-center gap-2 font-serif text-xl text-primary">
                    <Calendar className="w-5 h-5 opacity-40" />
                    {isToday ? "Today" : format(selectedDate, "MMMM do, yyyy")}
                </div>

                <Button
                    variant="ghost"
                    size="sm"
                    className="gap-2"
                    onClick={() => setSelectedDate(prev => addDays(prev, 1))}
                    disabled={isToday}
                >
                    Next <ChevronRight className="w-4 h-4" />
                </Button>
            </div>

            <div className="bg-white/50 backdrop-blur-sm rounded-xl border p-8 shadow-sm min-h-[600px] flex flex-col relative">
                {!isToday && (
                    <div className="absolute top-4 right-8 flex items-center gap-2 text-xs text-muted-foreground bg-secondary/20 px-3 py-1 rounded-full">
                        <Lock className="w-3 h-3" /> Read Only
                    </div>
                )}

                <div className="flex items-center justify-between mb-4">
                    <div className="flex gap-2 text-muted-foreground">
                        <Button variant="ghost" size="icon" className="h-8 w-8" disabled={!isToday}><Bold className="w-4 h-4" /></Button>
                        <Button variant="ghost" size="icon" className="h-8 w-8" disabled={!isToday}><Italic className="w-4 h-4" /></Button>
                        <Button variant="ghost" size="icon" className="h-8 w-8" disabled={!isToday}><List className="w-4 h-4" /></Button>
                        <Separator orientation="vertical" className="h-6 mx-1" />
                        <Button variant="ghost" size="icon" className="h-8 w-8" disabled={!isToday}><Image className="w-4 h-4" /></Button>
                    </div>

                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        {isToday && (
                            <Button
                                variant="outline"
                                size="sm"
                                className="h-8 gap-2 border-primary/20 hover:border-primary/40 text-primary"
                                onClick={() => handleSave(false)}
                                disabled={isSaving || isLoading}
                            >
                                {isSaving ? <Loader2 className="w-3 h-3 animate-spin" /> : <Save className="w-3 h-3" />}
                                Save
                            </Button>
                        )}

                        {isLoading ? (
                            <Loader2 className="w-4 h-4 animate-spin opacity-40" />
                        ) : isToday ? (
                            isSaving ? (
                                <span className="flex items-center gap-2 text-primary animate-pulse transition-opacity">
                                    Synchronizing...
                                </span>
                            ) : (
                                <span className="text-xs opacity-60">Synchronized</span>
                            )
                        ) : null}
                    </div>
                </div>

                {isLoading ? (
                    <div className="flex-1 flex items-center justify-center">
                        <Loader2 className="w-8 h-8 animate-spin text-primary/20" />
                    </div>
                ) : (
                    <textarea
                        ref={textareaRef}
                        value={content}
                        onChange={(e) => isToday && setContent(e.target.value)}
                        readOnly={!isToday}
                        placeholder={isToday ? "What's on your mind today?" : "No entry for this day."}
                        className="w-full bg-transparent border-none resize-none focus:ring-0 text-lg leading-relaxed p-0 placeholder:text-muted-foreground/40 font-serif"
                        style={{ minHeight: "400px" }}
                    />
                )}
            </div>
        </div>
    )
}
