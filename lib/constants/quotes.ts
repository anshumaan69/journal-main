export const QUOTES = {
    joy: [
        "Happiness is not something ready made. It comes from your own actions. - Dalai Lama",
        "The most wasted of all days is one without laughter. - E. E. Cummings",
    ],
    sad: [
        "Tears are words the heart can't express.",
        "It's okay not to be okay.",
    ],
    anxious: [
        "This too shall pass.",
        "Focus on your breath. You are safe here.",
    ],
    angry: [
        "For every minute you remain angry, you give up sixty seconds of peace of mind. - Ralph Waldo Emerson",
        "Breathe. Let go.",
    ],
    grateful: [
        "Gratitude turns what we have into enough.",
        "Wear gratitude like a cloak, and it will feed every corner of your life. - Rumi",
    ],
    default: [
        "You are enough just as you are.",
        "Breathe in checking in with yourself.",
        "Every moment is a fresh beginning.",
    ]
}

export const getQuoteForMood = (moodId: string): string => {
    const moodQuotes = QUOTES[moodId as keyof typeof QUOTES] || QUOTES.default
    return moodQuotes[Math.floor(Math.random() * moodQuotes.length)]
}
