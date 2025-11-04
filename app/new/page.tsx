'use client';

import React, { DragEvent } from 'react';

class NewProps {}

export default class New extends React.Component {
    constructor(props: NewProps) {
        super(props);
        this.state = {
            name: '',
            file: null,
            isDragging: false,
            error: '',
            success: '',
            isLoading: false,
        };

        this.handleFileChange = this.handleFileChange.bind(this);
        this.handleDrop = this.handleDrop.bind(this);
        this.handleDragOver = this.handleDragOver.bind(this);
        this.handleSubmit = this.handleSubmit.bind(this);
    }

    handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
        const file = e.target.files?.[0];
        if (file && file.type === 'application/zip') {
            this.setState({ file, error: '' });
        } else {
            this.setState({ error: 'Please upload a valid ZIP file.' });
        }
    }

    handleDragOver(e: DragEvent<HTMLDivElement>) {
        e.preventDefault();
        this.setState({ isDragging: true });
    }

    handleDrop(e: DragEvent<HTMLDivElement>) {
        e.preventDefault();
        this.setState({ isDragging: false });
        const file = e.dataTransfer.files?.[0];
        if (file && file.type === 'application/zip') {
            this.setState({ file, error: '' });
        } else {
            this.setState({ error: 'Please upload a valid ZIP file.' });
        }
    }

    async componentDidMount() {
        try {
            const res = await fetch('/api/auth/session');
            const data = await res.json();

            if(!data.isSignedIn) window.location.href = '/';
        } catch { window.location.href = '/'; }
    }

    async handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        const { name, file } = this.state;

        if (!name || !file) {
            this.setState({ error: 'Please provide a name and your source code.' });
            return;
        }

        this.setState({ isLoading: true, error: '', success: '' });

        try {
            const formData = new FormData();
            formData.append('file', file);

            const uploadRes = await fetch('/api/upload', {
                method: 'POST',
                body: formData,
            });
            const uploadData = await uploadRes.json();
            if (!uploadRes.ok) throw new Error(uploadData.error || 'Failed to upload file');

            /*const projectRes = await fetch('/api/projects/new', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ name }),
            });

            const projectData = await projectRes.json();

            if (!projectRes.ok) throw new Error(projectData.error || 'Failed to create project');

            this.setState({
                success: 'Project created successfully!',
                isLoading: false,
                name: '',
                file: null,
            });
            document.location.href = '/'*/
        } catch (error) {
            this.setState({
                error: error.message || 'Error creating project.',
                isLoading: false,
            });
        }
    }

    render() {
        const { name, file, isDragging, error, success, isLoading } = this.state;

        return (
            <main className="flex flex-col items-center justify-center px-4 py-12 min-h-screen">
                <div className="w-full max-w-md bg-white rounded-lg shadow-md p-8">
                    <h2 className="text-3xl font-bold text-center text-gray-900 mb-6">
                        Nuevo proyecto
                    </h2>

                    {error && (
                        <div className="p-3 mb-4 text-sm text-red-800 bg-red-100 rounded-lg" role="alert">
                            {error}
                        </div>
                    )}
                    {success && (
                        <div className="p-3 mb-4 text-sm text-green-800 bg-green-100 rounded-lg" role="alert">
                            {success}
                        </div>
                    )}

                    <form onSubmit={this.handleSubmit} className="space-y-6">
                        <div>
                            <label
                                htmlFor="name"
                                className="block text-sm font-medium text-gray-700 mb-1"
                            >
                                Nombre de proyecto
                            </label>
                            <input
                                id="name"
                                name="name"
                                type="text"
                                required
                                value={name}
                                onChange={(e) => this.setState({ name: e.target.value })}
                                disabled={isLoading}
                                className="w-full py-2 px-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                                placeholder="Mi proyecto"
                            />
                        </div>

                        <div
                            onDragOver={this.handleDragOver}
                            onDragLeave={() => this.setState({ isDragging: false })}
                            onDrop={this.handleDrop}
                            className={`border-2 border-dashed rounded-lg p-6 text-center cursor-pointer transition ${
                                isDragging
                                    ? 'border-indigo-500 bg-indigo-50'
                                    : 'border-gray-300 hover:border-indigo-400'
                            }`}
                        >
                            <input
                                id="file"
                                type="file"
                                accept=".zip"
                                onChange={this.handleFileChange}
                                disabled={isLoading}
                                className="hidden"
                            />
                            <label htmlFor="file" className="cursor-pointer block">
                                {file ? (
                                    <p className="text-gray-700">
                                        Archivo: <span className="font-medium">{file.name}</span>
                                    </p>
                                ) : (
                                    <p className="text-gray-500">
                                        Arrastre un archivo ZIP o haga clic...
                                    </p>
                                )}
                            </label>
                        </div>

                        <button
                            type="submit"
                            disabled={isLoading}
                            className="w-full flex justify-center items-center gap-2 px-4 py-2.5 font-medium text-white bg-indigo-600 rounded-lg shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transition-colors disabled:opacity-75 disabled:cursor-not-allowed"
                        >
                            {isLoading ? 'Creando...' : 'Crear proyecto'}
                        </button>
                    </form>
                </div>
            </main>
        );
    }
}
