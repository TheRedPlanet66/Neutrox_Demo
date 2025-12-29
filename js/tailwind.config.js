tailwind.config = {
    darkMode: "class",
    theme: {
        extend: {
            colors: {
                "primary": "#00877a", // Rich Teal/Emerald Green
                "primary-dark": "#005a52",
                "accent": "#ef4444",
                "background-dark": "#0a0a0a", // Deeper, warmer dark background
                "background-dark-offset": "#121212",
                "surface": "#1e1e1e",
                "surface-highlight": "#2a2a2a",
                "text-main": "#E5E5E5",
                "text-muted": "#A1A1AA",
            },
            fontFamily: {
                "display": ["'Lora'", "serif"], // Lora for a classic, sophisticated feel
                "sans": ["Inter", "sans-serif"],
            },
            backgroundImage: {
                'gradient-glow': 'radial-gradient(circle at center, rgba(0, 135, 122, 0.45) 0%, transparent 70%)',
                'pricing-glow': 'linear-gradient(180deg, rgba(0, 135, 122, 0.15) 0%, rgba(0,0,0,0) 100%)',
                'card-gradient': 'linear-gradient(145deg, rgba(255,255,255,0.04) 0%, rgba(255,255,255,0.01) 100%)',
                'fluid-gradient': 'radial-gradient(circle at 50% 0%, rgba(0, 135, 122, 0.15), transparent 60%), radial-gradient(circle at 80% 50%, rgba(0, 90, 82, 0.15), transparent 50%)',
                'hero-gradient': 'radial-gradient(ellipse at top center, rgba(0, 135, 122, 0.35), transparent 70%)',
                'section-gradient': 'linear-gradient(to bottom, transparent, rgba(0, 135, 122, 0.05), transparent)'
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
