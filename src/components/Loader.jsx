import React from 'react';

export default function Loader() {
    return (
        <div className="flex flex-col items-center justify-center min-h-[50vh] w-full">
            {/* The Spinner:
        border-4 sets the thickness.
        border-gray-100 sets the base ring color.
        border-t-blue-600 sets the top border color which creates the spinning segment.
        animate-spin handles the continuous rotation.
      */}
            <div className="w-12 h-12 border-4 border-gray-100 border-t-blue-600 rounded-full animate-spin mb-4"></div>

            {/* Pulsing Text Effect */}
            <p className="text-gray-500 font-medium animate-pulse">
                Fetching photos...
            </p>
        </div>
    );
}