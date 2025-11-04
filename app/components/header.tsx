import Link from "next/link";
import React from "react";

interface HeaderProps {
    isSignedIn: boolean;
    handleLogout: () => void;
}

export default function Header(props: HeaderProps) {
    return (
        <header className="w-full px-6 py-4 sm:px-10 border-b border-gray-200 bg-white">
            <nav className="flex items-center justify-between">
                <div className="flex items-center gap-6">
                    <Link href="/" className="text-2xl font-bold text-indigo-600">
                        Logo
                    </Link>
                </div>

                <div className="flex items-center gap-4">
                    {props.isSignedIn ? (
                        <>
                            <Link
                                href="/new"
                                className="flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium text-gray-700 rounded-lg hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 transition-colors"
                            >
                                Nuevo proyecto
                            </Link>
                            <button
                                onClick={props.handleLogout}
                                className="flex items-center justify-center gap-2 px-4 py-2 font-medium text-white bg-gray-700 rounded-lg shadow-sm hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 transition-colors"
                            >
                                <span className="hidden sm:inline">Logout</span>
                            </button>
                        </>
                    ) : (
                        <Link
                            href="/login"
                            className="flex items-center justify-center gap-2 px-4 py-2 font-medium text-white bg-indigo-600 rounded-lg shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transition-colors"
                        >
                            <span className="hidden sm:inline">Iniciar sesión</span>
                        </Link>
                    )}
                </div>
            </nav>
        </header>
    );
}
