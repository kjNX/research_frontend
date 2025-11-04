"use client";

import React from "react";

interface IModule {
    _id: string;
    name: string;
    bug: boolean;
}

interface IProject {
    _id: string;
    name: string;
    analyzed: boolean;
    //moduleCount: number;
    //bugCount: number;
}

export default class ProjectPage extends React.Component {
    state = {
        loading: true,
        project: null as IProject | null,
        modules: [] as IModule[],
        error: "",
    };

    async componentDidMount() {
        const params = new URLSearchParams(window.location.search);
        const id = params.get("id");

        if (!id) {
            this.setState({ error: "No ha ingresado un ID de proyecto válido", loading: false });
            return;
        }

        try {
            const res = await fetch(`/api/query/details?id=${id}`);
            const data = await res.json();

            if (!res.ok) throw new Error(data.error || "No se pudo cargar proyecto");

            this.setState({
                project: data.project,
                modules: data.modules,
                loading: false,
            });
        } catch (err) {
            this.setState({ error: err.message, loading: false });
        }
    }

    render() {
        const { loading, project, modules, error } = this.state;

        if (loading) {
            return (
                <main className="flex items-center justify-center min-h-screen">
                    <p className="text-gray-500 text-lg">Cargando...</p>
                </main>
            );
        }

        if (error) {
            return (
                <main className="flex items-center justify-center min-h-screen">
                    <div className="bg-red-100 text-red-800 px-4 py-3 rounded-lg">
                        {error}
                    </div>
                </main>
            );
        }

        if (!project) return null;

        const { name, analyzed, /*moduleCount, bugCount*/ } = project;

        return (
            <main className="flex flex-col items-center justify-start px-4 py-12 min-h-screen">
                {!analyzed && (
                    <div className="w-full max-w-4xl mb-6 p-4 bg-yellow-100 text-yellow-800 rounded-lg border border-yellow-300">
                        Este proyecto aún no ha sido analizado.
                    </div>
                )}

                <div className="w-full max-w-4xl mb-6 flex items-center justify-between bg-white rounded-lg shadow p-6">
                    <div>
                        <h2 className="text-2xl font-bold text-gray-900">{name}</h2>
                        <p className="text-gray-600 mt-1">
                            {analyzed
                                ? `${0}/${1} módulos defectuosos`
                                : "Análisis pendiente"}
                        </p>
                    </div>
                    <button
                        disabled={analyzed}
                        onClick={async () => {
                            try {
                                const res = await fetch(`/api/analyze?id=${project._id}`, { method: "POST" });
                                if (!res.ok) throw new Error("Error al analizar");
                                window.location.reload();
                            } catch (err) {
                                console.error(err);
                            }
                        }}
                        className={`px-4 py-2 rounded-lg text-white font-medium ${
                            analyzed
                                ? "bg-gray-400 cursor-not-allowed"
                                : "bg-indigo-600 hover:bg-indigo-700"
                        }`}
                    >
                        {analyzed ? "Analizado" : "Analizar"}
                    </button>
                </div>

                <div className="w-full max-w-4xl bg-white rounded-lg shadow overflow-hidden relative">
                    <table className="w-full text-left border-collapse">
                        <thead className="bg-gray-100">
                        <tr>
                            <th className="py-3 px-4 font-medium text-gray-700 border-b">Nombre</th>
                            <th className="py-3 px-4 font-medium text-gray-700 border-b">Cantidad de defectos</th>
                        </tr>
                        </thead>
                        <tbody>
                        {modules.length > 0 ? (
                            modules.map((mod) => (
                                <tr key={mod._id} className="hover:bg-gray-50">
                                    <td className="py-2 px-4 border-b">{mod.name}</td>
                                    <td
                                        className={`py-2 px-4 border-b ${
                                            mod.bug ? "text-red-600 font-semibold" : "text-green-600"
                                        }`}
                                    >
                                        {mod.bug ? "Defectuoso" : "No defectuoso"}
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan={2} className="py-3 px-4 text-gray-500 text-center">
                                    No hay módulos.
                                </td>
                            </tr>
                        )}
                        </tbody>
                    </table>

                    {!analyzed && (
                        <div className="absolute inset-0 bg-white/70 backdrop-blur-sm flex items-center justify-center">
                            <div className="p-6 bg-white border border-yellow-300 rounded-lg shadow">
                                <p className="text-yellow-800 font-medium">
                                    Este proyecto debe ser analizado primero.
                                </p>
                            </div>
                        </div>
                    )}
                </div>
            </main>
        );
    }
}
