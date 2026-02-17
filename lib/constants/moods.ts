export type MoodOption = {
    id: string
    label: string
    emoji: string
    color: string // Tailwind class or hex
    energy: 'high' | 'low' | 'neutral'
    valence: 'positive' | 'negative' | 'neutral'
}

export const MOODS: MoodOption[] = [
    { id: "joy", label: "Joyful", emoji: "😄", color: "bg-yellow-200", energy: "high", valence: "positive" },
    { id: "excited", label: "Excited", emoji: "🤩", color: "bg-orange-200", energy: "high", valence: "positive" },
    { id: "grateful", label: "Grateful", emoji: "🙏", color: "bg-pink-200", energy: "neutral", valence: "positive" },
    { id: "calm", label: "Calm", emoji: "😌", color: "bg-blue-100", energy: "low", valence: "positive" },
    { id: "content", label: "Content", emoji: "🙂", color: "bg-green-100", energy: "low", valence: "positive" },
    { id: "proud", label: "Proud", emoji: "🦁", color: "bg-purple-200", energy: "high", valence: "positive" },
    { id: "hopeful", label: "Hopeful", emoji: "🌱", color: "bg-lime-200", energy: "neutral", valence: "positive" },
    { id: "loved", label: "Loved", emoji: "🥰", color: "bg-rose-200", energy: "neutral", valence: "positive" },
    { id: "motivated", label: "Motivated", emoji: "💪", color: "bg-red-200", energy: "high", valence: "positive" },

    { id: "neutral", label: "Neutral", emoji: "😐", color: "bg-gray-200", energy: "neutral", valence: "neutral" },
    { id: "bored", label: "Bored", emoji: "😑", color: "bg-slate-200", energy: "low", valence: "neutral" },
    { id: "confused", label: "Confused", emoji: "🤔", color: "bg-indigo-100", energy: "neutral", valence: "neutral" },
    { id: "surprised", label: "Surprised", emoji: "😲", color: "bg-cyan-100", energy: "high", valence: "neutral" },

    { id: "sad", label: "Sad", emoji: "😢", color: "bg-blue-200", energy: "low", valence: "negative" },
    { id: "anxious", label: "Anxious", emoji: "😰", color: "bg-teal-200", energy: "high", valence: "negative" },
    { id: "angry", label: "Angry", emoji: "😡", color: "bg-red-400", energy: "high", valence: "negative" },
    { id: "frustrated", label: "Frustrated", emoji: "😤", color: "bg-orange-400", energy: "high", valence: "negative" },
    { id: "overwhelmed", label: "Overwhelmed", emoji: "🤯", color: "bg-purple-300", energy: "high", valence: "negative" },
    { id: "lonely", label: "Lonely", emoji: "🥀", color: "bg-indigo-200", energy: "low", valence: "negative" },
    { id: "tired", label: "Tired", emoji: "😴", color: "bg-stone-200", energy: "low", valence: "negative" },
    { id: "guilty", label: "Guilty", emoji: "😔", color: "bg-zinc-300", energy: "low", valence: "negative" },
    { id: "ashamed", label: "Ashamed", emoji: "😳", color: "bg-pink-300", energy: "low", valence: "negative" },
    { id: "hurt", label: "Hurt", emoji: "🤕", color: "bg-rose-300", energy: "low", valence: "negative" },
    { id: "insecure", label: "Insecure", emoji: "🥺", color: "bg-sky-200", energy: "low", valence: "negative" },
    { id: "jealous", label: "Jealous", emoji: "😒", color: "bg-green-300", energy: "high", valence: "negative" },
    { id: "embarrassed", label: "Embarrassed", emoji: "🫣", color: "bg-fuchsia-200", energy: "high", valence: "negative" },
    { id: "numb", label: "Numb", emoji: "😶", color: "bg-gray-300", energy: "low", valence: "negative" },
]
