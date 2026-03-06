"use client"

import { useState, useRef, useEffect, useCallback } from "react"
import { Plus, X, Upload, Trash2, ChevronRight, Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { visionBoardApi } from "@/lib/api"
import { useUserStore } from "@/lib/store/userStore"
import { toast } from "sonner"

// ─── Types ───────────────────────────────────────────────────────────────────

interface VisionBoardImage {
    id: string
    visionBoardId: string
    url: string
    s3Key: string
    createdAt: string
}

interface VisionBoardSummary {
    id: string
    name: string
    _count: { images: number }
}

interface VisionBoardDetail extends Omit<VisionBoardSummary, "_count"> {
    images: VisionBoardImage[]
}

// ─── Component ───────────────────────────────────────────────────────────────

export function VisionBoard() {
    const { token } = useUserStore()

    // Board list
    const [boards, setBoards] = useState<VisionBoardSummary[]>([])
    const [loadingBoards, setLoadingBoards] = useState(true)

    // Active board
    const [activeBoardId, setActiveBoardId] = useState<string | null>(null)
    const [activeBoard, setActiveBoard] = useState<VisionBoardDetail | null>(null)
    const [loadingImages, setLoadingImages] = useState(false)

    // Create board
    const [newBoardName, setNewBoardName] = useState("")
    const [creatingBoard, setCreatingBoard] = useState(false)
    const [showCreateInput, setShowCreateInput] = useState(false)

    // Upload
    const [isUploading, setIsUploading] = useState(false)
    const fileInputRef = useRef<HTMLInputElement>(null)

    // Deleting
    const [deletingBoardId, setDeletingBoardId] = useState<string | null>(null)
    const [removingImageId, setRemovingImageId] = useState<string | null>(null)

    // ── Load boards on mount ──────────────────────────────────────────────────

    useEffect(() => {
        if (!token) return
        setLoadingBoards(true)
        visionBoardApi.getBoards(token)
            .then((data: VisionBoardSummary[]) => {
                setBoards(data)
                if (data.length > 0 && !activeBoardId) {
                    setActiveBoardId(data[0].id)
                }
            })
            .catch(() => toast.error("Failed to load boards"))
            .finally(() => setLoadingBoards(false))
    }, [token])

    // ── Load images when active board changes ─────────────────────────────────

    const loadBoardImages = useCallback(async (boardId: string) => {
        if (!token) return
        setLoadingImages(true)
        try {
            const data: VisionBoardDetail = await visionBoardApi.getBoardWithImages(boardId, token)
            setActiveBoard(data)
        } catch {
            toast.error("Failed to load board images")
        } finally {
            setLoadingImages(false)
        }
    }, [token])

    useEffect(() => {
        if (activeBoardId) {
            loadBoardImages(activeBoardId)
        } else {
            setActiveBoard(null)
        }
    }, [activeBoardId, loadBoardImages])

    // ── Create board ──────────────────────────────────────────────────────────

    const handleCreateBoard = async () => {
        const name = newBoardName.trim()
        if (!name || !token) return
        setCreatingBoard(true)
        try {
            const board: VisionBoardSummary = await visionBoardApi.createBoard(name, token)
            const withCount = { ...board, _count: { images: 0 } }
            setBoards(prev => [...prev, withCount])
            setActiveBoardId(board.id)
            setNewBoardName("")
            setShowCreateInput(false)
            toast.success(`"${name}" created`)
        } catch (err: any) {
            toast.error(err.message || "Failed to create board")
        } finally {
            setCreatingBoard(false)
        }
    }

    // ── Delete board ──────────────────────────────────────────────────────────

    const handleDeleteBoard = async (boardId: string, boardName: string) => {
        if (!token) return
        if (!confirm(`Delete board "${boardName}" and all its images?`)) return
        setDeletingBoardId(boardId)
        try {
            await visionBoardApi.deleteBoard(boardId, token)
            const remaining = boards.filter(b => b.id !== boardId)
            setBoards(remaining)
            if (activeBoardId === boardId) {
                setActiveBoardId(remaining[0]?.id ?? null)
            }
            toast.success(`"${boardName}" deleted`)
        } catch {
            toast.error("Failed to delete board")
        } finally {
            setDeletingBoardId(null)
        }
    }

    // ── Upload image ──────────────────────────────────────────────────────────

    const handleUploadClick = () => {
        if (activeBoardId) fileInputRef.current?.click()
    }

    const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0]
        if (!file || !token || !activeBoardId) return

        setIsUploading(true)
        try {
            const image: VisionBoardImage = await visionBoardApi.uploadImage(activeBoardId, file, token)
            setActiveBoard(prev => prev ? { ...prev, images: [...prev.images, image] } : prev)
            // Bump image count in sidebar
            setBoards(prev => prev.map(b =>
                b.id === activeBoardId ? { ...b, _count: { images: b._count.images + 1 } } : b
            ))
            toast.success("Image added")
        } catch (err: any) {
            toast.error(err.message || "Upload failed")
        } finally {
            setIsUploading(false)
            if (fileInputRef.current) fileInputRef.current.value = ""
        }
    }

    // ── Remove image ──────────────────────────────────────────────────────────

    const handleRemoveImage = async (imageId: string) => {
        if (!token || !activeBoardId) return
        setRemovingImageId(imageId)
        try {
            await visionBoardApi.removeImage(activeBoardId, imageId, token)
            setActiveBoard(prev => prev ? { ...prev, images: prev.images.filter(i => i.id !== imageId) } : prev)
            setBoards(prev => prev.map(b =>
                b.id === activeBoardId ? { ...b, _count: { images: Math.max(0, b._count.images - 1) } } : b
            ))
            toast.success("Image removed")
        } catch {
            toast.error("Failed to remove image")
        } finally {
            setRemovingImageId(null)
        }
    }

    // ── Render ────────────────────────────────────────────────────────────────

    return (
        <div className="flex gap-6 min-h-[500px]">

            {/* ── Sidebar ── */}
            <aside className="w-56 shrink-0 flex flex-col gap-2">
                <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">My Boards</span>
                    <button
                        onClick={() => setShowCreateInput(v => !v)}
                        className="text-primary hover:text-primary/80 transition-colors"
                        title="New board"
                    >
                        <Plus className="w-4 h-4" />
                    </button>
                </div>

                {/* Create input */}
                {showCreateInput && (
                    <div className="flex gap-1">
                        <Input
                            value={newBoardName}
                            onChange={e => setNewBoardName(e.target.value)}
                            placeholder="Board name"
                            className="h-8 text-sm"
                            onKeyDown={e => { if (e.key === "Enter") handleCreateBoard() }}
                            autoFocus
                        />
                        <Button
                            size="sm"
                            className="h-8 px-2"
                            onClick={handleCreateBoard}
                            disabled={creatingBoard || !newBoardName.trim()}
                        >
                            {creatingBoard ? <Loader2 className="w-3 h-3 animate-spin" /> : <ChevronRight className="w-3 h-3" />}
                        </Button>
                    </div>
                )}

                {/* Board list */}
                {loadingBoards ? (
                    <div className="flex justify-center py-6">
                        <Loader2 className="w-5 h-5 animate-spin text-muted-foreground" />
                    </div>
                ) : boards.length === 0 ? (
                    <p className="text-xs text-muted-foreground py-4 text-center">No boards yet</p>
                ) : (
                    boards.map(board => (
                        <div
                            key={board.id}
                            className={`group flex items-center justify-between rounded-lg px-3 py-2 cursor-pointer transition-colors text-sm ${activeBoardId === board.id
                                    ? "bg-primary text-primary-foreground"
                                    : "hover:bg-secondary/50 text-foreground"
                                }`}
                            onClick={() => setActiveBoardId(board.id)}
                        >
                            <div className="flex-1 min-w-0">
                                <p className="font-medium truncate">{board.name}</p>
                                <p className={`text-xs ${activeBoardId === board.id ? "text-primary-foreground/70" : "text-muted-foreground"}`}>
                                    {board._count.images} image{board._count.images !== 1 ? "s" : ""}
                                </p>
                            </div>
                            <button
                                className={`ml-1 opacity-0 group-hover:opacity-100 transition-opacity ${activeBoardId === board.id ? "text-primary-foreground/70 hover:text-primary-foreground" : "text-destructive/60 hover:text-destructive"
                                    }`}
                                onClick={e => { e.stopPropagation(); handleDeleteBoard(board.id, board.name) }}
                                disabled={deletingBoardId === board.id}
                                title="Delete board"
                            >
                                {deletingBoardId === board.id
                                    ? <Loader2 className="w-3 h-3 animate-spin" />
                                    : <Trash2 className="w-3 h-3" />
                                }
                            </button>
                        </div>
                    ))
                )}
            </aside>

            {/* ── Main panel ── */}
            <div className="flex-1 min-w-0">
                {!activeBoardId ? (
                    <div className="h-full flex flex-col items-center justify-center text-muted-foreground gap-3">
                        <Plus className="w-10 h-10 opacity-30" />
                        <p className="text-sm">Create a board to get started</p>
                        <Button variant="outline" size="sm" onClick={() => setShowCreateInput(true)}>
                            New Board
                        </Button>
                    </div>
                ) : (
                    <div className="space-y-4">
                        {/* Panel header */}
                        <div className="flex items-center justify-between">
                            <h2 className="text-xl font-serif font-bold text-primary truncate">
                                {activeBoard?.name ?? ""}
                            </h2>
                            <input
                                type="file"
                                ref={fileInputRef}
                                className="hidden"
                                accept="image/*"
                                onChange={handleFileSelect}
                            />
                            <Button
                                onClick={handleUploadClick}
                                variant="outline"
                                size="sm"
                                className="gap-2 shrink-0"
                                disabled={isUploading}
                            >
                                {isUploading
                                    ? <Loader2 className="w-4 h-4 animate-spin" />
                                    : <Upload className="w-4 h-4" />
                                }
                                {isUploading ? "Uploading…" : "Add Image"}
                            </Button>
                        </div>

                        {/* Image grid */}
                        {loadingImages ? (
                            <div className="flex justify-center py-16">
                                <Loader2 className="w-8 h-8 animate-spin text-muted-foreground" />
                            </div>
                        ) : !activeBoard || activeBoard.images.length === 0 ? (
                            <div
                                className="aspect-video rounded-xl border-2 border-dashed border-primary/20 flex flex-col items-center justify-center text-primary/40 hover:text-primary hover:border-primary/50 hover:bg-primary/5 transition-all cursor-pointer"
                                onClick={handleUploadClick}
                            >
                                <Plus className="w-12 h-12 mb-2" />
                                <span className="font-medium">Add your first image</span>
                            </div>
                        ) : (
                            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                                {activeBoard.images.map(image => (
                                    <div
                                        key={image.id}
                                        className="relative group aspect-square rounded-xl overflow-hidden shadow-sm bg-secondary/10"
                                    >
                                        <img
                                            src={image.url}
                                            alt="Vision"
                                            className="w-full h-full object-cover transition-transform group-hover:scale-105"
                                        />
                                        <button
                                            className="absolute top-2 right-2 bg-white/80 p-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity disabled:opacity-50"
                                            onClick={() => handleRemoveImage(image.id)}
                                            disabled={removingImageId === image.id}
                                            title="Remove image"
                                        >
                                            {removingImageId === image.id
                                                ? <Loader2 className="w-4 h-4 animate-spin text-muted-foreground" />
                                                : <X className="w-4 h-4 text-destructive" />
                                            }
                                        </button>
                                    </div>
                                ))}

                                {/* Add tile */}
                                <div
                                    className="aspect-square rounded-xl border-2 border-dashed border-primary/20 flex flex-col items-center justify-center text-primary/40 hover:text-primary hover:border-primary/50 hover:bg-primary/5 transition-all cursor-pointer"
                                    onClick={handleUploadClick}
                                >
                                    <Plus className="w-8 h-8 mb-1" />
                                    <span className="text-xs font-medium">Add</span>
                                </div>
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    )
}
