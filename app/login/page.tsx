'use client';

import React from "react";

class AppProps {}

export default class Login extends React.Component {
    constructor(props: AppProps) {
        super(props);
        this.state = {
            email: '',
            password: '',
            error: '',
            success: '',
            isLoading: false
        };

        this.handleSubmit = this.handleSubmit.bind(this);
    }

    async handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        this.setState({ isLoading: true, error: '', success: '' });
        const { email, password } = this.state;

        try {
            const res = await fetch('/api/auth/login', {
                method: 'POST',
                headers: {'Content-Type': 'application/json'},
                body: JSON.stringify({email, password})
            });
            const data = await res.json();
            if (!res.ok) {
                this.setState({ error: data.error || 'Login failed', isLoading: false });
            } else {
                this.setState({ success: 'Login successful! Redirecting...', isLoading: false });
                setTimeout(() => {
                    window.location.href = '/';
                }, 1000);
            }
        } catch {
            this.setState({
                error: 'Something went wrong. Please try again later.',
                isLoading: false,
            });
        }
    }

    render() {
        const { email, password, error, success, isLoading } = this.state;

        return (
            <main className="flex-grow flex flex-col items-center justify-center px-4 py-12 min-h-screen">
                <div className="w-full max-w-md p-8 bg-white rounded-lg shadow-md">
                    <h2 className="text-3xl font-bold text-center text-gray-900 mb-6">
                        Bienvenido a SourceScan
                    </h2>

                    {error && (
                        <div className="p-3 mb-4 text-sm text-red-800 bg-red-100 rounded-lg" role="alert">
                            {error}
                        </div>
                    )}

                    <form onSubmit={this.handleSubmit} className="space-y-6">
                        <div>
                            <label
                                htmlFor="email"
                                className="block text-sm font-medium text-gray-700 mb-1"
                            >
                                Dirección de correo electrónico
                            </label>
                            <div className="relative">
                                <input
                                    id="email"
                                    name="email"
                                    type="email"
                                    autoComplete="email"
                                    required
                                    value={email}
                                    onChange={(e) => this.setState({ email: e.target.value })}
                                    disabled={isLoading}
                                    className="w-full py-2 pl-3 pr-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                                    placeholder="usuario@correo.xyz"
                                />
                            </div>
                        </div>
                        <div>
                            <label
                                htmlFor="password"
                                className="block text-sm font-medium text-gray-700 mb-1"
                            >
                                Contraseña
                            </label>
                            <div className="relative">
                                <input
                                    id="password"
                                    name="password"
                                    type="password"
                                    autoComplete="current-password"
                                    required
                                    value={password}
                                    onChange={(e) => this.setState({ password: e.target.value })}
                                    disabled={isLoading}
                                    className="w-full py-2 pl-3 pr-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                                    placeholder="••••••••"
                                />
                            </div>
                        </div>

                        <div>
                            <button
                                type="submit"
                                disabled={isLoading}
                                className="w-full flex justify-center items-center gap-2 px-4 py-2.5 font-medium text-white bg-indigo-600 rounded-lg shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transition-colors disabled:opacity-75 disabled:cursor-not-allowed"
                            >
                                <span>{isLoading ? 'Iniciando sesión...' : 'Iniciar sesión'}</span>
                            </button>
                        </div>
                    </form>

                    <p className="mt-8 text-sm text-center text-gray-600">
                        ¿No tienes una cuenta?{' '}
                        <a
                            href="/register"
                            className="font-medium text-indigo-600 hover:text-indigo-500"
                        >
                            ¡Únete AHORA!
                        </a>
                    </p>
                </div>
            </main>
        )
    }
}
