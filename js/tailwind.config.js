tailwind.config = {
    darkMode: "class",
    theme: {
        extend: {
            colors: {
                "primary": "#007F70", // Deep Teal/Emerald Green
                "primary-dark": "#005C52",
                "accent": "#ef4444", // Reddish accent (keeping for alerts if any, but not used as main accent)
                "background-dark": "#1A1A1A", // Dark, soft grey background
                "background-dark-offset": "#262626", // Slightly lighter dark grey
                "surface": "#333333", // Card background
                "surface-highlight": "#404040", // Card hover
                "text-main": "#D4D4D4", // Soft, warm grey for main text
                "text-muted": "#A3A3A3", // Slightly darker muted text
            },
            fontFamily: {
                "display": ["'Playfair Display'", "serif"], // Serif for headings
                "sans": ["Inter", "sans-serif"], // Sans-serif for body
            },
            backgroundImage: {
                'gradient-glow': 'radial-gradient(circle at center, rgba(0, 127, 112, 0.15) 0%, transparent 70%)',
                'card-gradient': 'linear-gradient(145deg, rgba(255,255,255,0.03) 0%, rgba(255,255,255,0.005) 100%)',
            },
            borderRadius: {
                "DEFAULT": "0.25rem",
                "lg": "0.5rem",
                "xl": "0.75rem",
                "2xl": "1rem",
                "3xl": "1.5rem",
                "full": "9999px"
            },
        },
    },
}
