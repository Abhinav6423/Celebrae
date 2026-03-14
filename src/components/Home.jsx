import React from "react";
import { useFetchPhotos } from "../hooks/useFetchPhotos";
import Loader from "./Loader";
import { useState } from "react";
export default function Home({ photos, loading, error, favorites, toggleFavorite }) {





    // Loading UI
    if (loading) {
        return <Loader />
    }

    // Error UI
    if (error) {
        return (
            <div className="max-w-7xl mx-auto px-4 mt-8">
                <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded-md">
                    <p className="text-red-700 font-medium">{error}</p>
                </div>
            </div>
        );
    }

    return (
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">

                {photos.map((photo) => {

                    const isFavorite = favorites?.includes(photo.id);

                    return (
                        <div
                            key={photo.id}
                            className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow duration-300"
                        >

                            <img
                                src={`https://picsum.photos/id/${photo.id}/400/300`}
                                alt={`Photograph by ${photo.author}`}
                                className="w-full h-48 object-cover"
                                loading="lazy"
                            />

                            <div className="p-4 flex justify-between items-center">
                                <h3 className="text-sm font-semibold text-gray-800 truncate pr-4">
                                    {photo.author}
                                </h3>

                                <button
                                    onClick={() => toggleFavorite(photo.id)}
                                    className="focus:outline-none transform transition-transform duration-200 hover:scale-110"
                                >
                                    <svg
                                        className={`w-6 h-6 ${isFavorite
                                            ? "text-red-500 fill-current"
                                            : "text-gray-300 hover:text-red-400"
                                            }`}
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth="2"
                                            d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                                        />
                                    </svg>
                                </button>
                            </div>

                        </div>
                    );
                })}

                {photos.length === 0 && (
                    <div className="col-span-full text-center py-12 text-gray-500">
                        No photos found.
                    </div>
                )}

            </div>
        </main>
    );
}