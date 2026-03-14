import React, { useState, useCallback, useMemo, useReducer, useEffect } from "react";
import Navbar from "../components/Navbar";
import Home from "../components/Home";
import { useFetchPhotos } from "../hooks/useFetchPhotos";
import { favoritesReducer } from "../reducers/favouritesReducer";

// ✅ Run ONCE outside component — reads localStorage as initial value
const loadFavorites = () => {
    try {
        const stored = localStorage.getItem("favorites");
        return stored ? JSON.parse(stored) : [];
    } catch {
        return [];
    }
};

const Layout = () => {

    const { photos, loading, error } = useFetchPhotos();

    const [search, setSearch] = useState("");

    // ✅ Pass loader function as initial state — no useEffect needed for loading
    const [favorites, dispatch] = useReducer(favoritesReducer, undefined, loadFavorites);

    // ✅ This now safely saves on every real change (never runs with empty [] on mount)
    useEffect(() => {
        localStorage.setItem("favorites", JSON.stringify(favorites));
    }, [favorites]);

    const toggleFavorite = useCallback((id) => {
        dispatch({
            type: "TOGGLE_FAVORITE",
            payload: id
        });
    }, []);

    const handleSearchChange = useCallback((e) => {
        setSearch(e.target.value);
    }, []);

    const filteredPhotos = useMemo(() => {
        return photos.filter(photo =>
            photo.author.toLowerCase().includes(search.toLowerCase())
        );
    }, [photos, search]);

    return (
        <>
            <Navbar
                searchTerm={search}
                onSearchChange={handleSearchChange}
            />
            <Home
                photos={filteredPhotos}
                loading={loading}
                error={error}
                toggleFavorite={toggleFavorite}
                favorites={favorites}
            />
        </>
    );
};

export default Layout;