import React, { createContext, useState } from 'react';

// Create the Context
export const FavoritesContext = createContext();

// Create the Provider Component
export const FavoritesProvider = ({ children }) => {
    // Stores an array of favorite item IDs
    const [favorites, setFavorites] = useState([]);

    // Function to add a coffee to favorites
    const addFavorite = (id) => {
        setFavorites((currentFavorites) => [...currentFavorites, id]);
    };

    // Function to remove a coffee from favorites
    const removeFavorite = (id) => {
        setFavorites((currentFavorites) =>
            currentFavorites.filter((itemId) => itemId !== id)
        );
    };

    // Helper to toggle favorite status
    const toggleFavorite = (id) => {
        if (favorites.includes(id)) {
            removeFavorite(id);
        } else {
            addFavorite(id);
        }
    };

    return (
        <FavoritesContext.Provider value={{ favorites, toggleFavorite }}>
            {children}
        </FavoritesContext.Provider>
    );
};
