'use client';

import React from "react";

export default function Home() {
    return (
        <main className="flex-grow flex flex-col items-left justify-center text-left px-24">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-gray-900 mb-4">
                SourceScan
            </h1>
            <p className="text-lg sm:text-xl text-gray-600 max-w-2xl">
                Sabemos que analizar proyectos grandes puede ser un desafío para equipos pequeños.
            </p>
        </main>
    )
}
