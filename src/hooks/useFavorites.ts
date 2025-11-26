import { useState, useEffect } from 'react';

export function useFavorites() {
    const [favorites, setFavorites] = useState<string[]>([]);

    useEffect(() => {
        const stored = localStorage.getItem('mma_favorites');
        if (stored) {
            setFavorites(JSON.parse(stored));
        }
    }, []);

    const toggleFavorite = (eventId: string) => {
        const newFavorites = favorites.includes(eventId)
            ? favorites.filter(id => id !== eventId)
            : [...favorites, eventId];

        setFavorites(newFavorites);
        localStorage.setItem('mma_favorites', JSON.stringify(newFavorites));
    };

    const isFavorite = (eventId: string) => favorites.includes(eventId);

    return { favorites, toggleFavorite, isFavorite };
}
