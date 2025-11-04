'use client';

import React from "react";
import Link from "next/link";

class MemberProps {}

interface IProject {
    _id: string;
    name: string;
    owner: string;
}

export default class Member extends React.Component {
    constructor(props: MemberProps) {
        super(props);
        this.state = {
            projects: [],
            loading: true,
            error: ''
        }
    }

    async componentDidMount() {
        await this.fetchProjects();
    }

    async fetchProjects() {
        try {
            const res = await fetch('/api/query/projects', { method: 'GET' });
            console.log(res);
            if(!res.ok) throw new Error(res.error);

            const data = await res.json();
            this.setState({
                projects: data.projects || [],
                loading: false
            })
        } catch (error) {
            console.error(error);
            this.setState({
                error: "Failed to fetch projects",
                loading: false
            })
        }
    }

    renderProjects() {
        const { projects } = this.state;

        if (projects.length === 0) {
            return (
                <p className="text-gray-500 mt-6 text-center">
                    You have no projects yet. Click “New project” to create one.
                </p>
            );
        }

        return (
            <ul className="grid gap-4 mt-6 sm:grid-cols-2 md:grid-cols-3">
                {projects.map((project: IProject) => (
                    <li
                        key={project._id}
                        className="p-4 bg-white rounded-lg shadow border border-gray-100 hover:shadow-md transition-shadow"
                    >
                        <Link href={`/project?id=${project._id}`}>
                            <h3 className="text-lg font-semibold text-gray-800">
                                {project.name}
                            </h3>
                        </Link>
                    </li>
                ))}
            </ul>
        );
    }

    render() {
        const { loading, error } = this.state;

        if (loading) {
            return (
                <main className="flex items-center justify-center min-h-screen">
                    <p className="text-gray-500 text-lg">Loading projects...</p>
                </main>
            );
        }

        return (
            <main className="flex-grow px-6 py-12 max-w-5xl mx-auto w-full">
                <h1 className="text-3xl font-bold text-gray-900 mb-4">
                    ¡Bienvenido!
                </h1>

                {error && (
                    <div
                        className="p-3 mb-4 text-sm text-red-800 bg-red-100 rounded-lg"
                        role="alert"
                    >
                        {error}
                    </div>
                )}

                {this.renderProjects()}
            </main>
        );
    }
}