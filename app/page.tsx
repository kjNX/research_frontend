'use client';
import React from "react";

import Home from "@/app/components/home/default";
import Header from "@/app/components/header";
import Member from "@/app/components/home/member";

class AppProps {}

export default class App extends React.Component {
    constructor(props: AppProps) {
        super(props);
        this.state = {
            loading: true,
            isSignedIn: false,
            uid: ''
        }

        this.handleLogout = this.handleLogout.bind(this);
    }

    async componentDidMount() {
        try {
            const res = await fetch('/api/auth/session');
            const data = await res.json();
            console.log(data);
            this.setState({
                isSignedIn: data.isSignedIn,
                loading: false,
            });
        } catch {
            this.setState({ isSignedIn: false, loading: false });
        }
    }

    async handleLogout() {
        const { isSignedIn } = this.state;
        try {
            const res = await fetch('/api/auth/logout', { method: "POST" });
            if(!res.ok) console.log("Failed to log out");
        }
        catch (err) { console.error('Logout error:', err); }
        finally { this.setState({ isSignedIn: false }); }
    }

    render() {
        const { loading, isSignedIn, uid } = this.state;

        if (loading) {
            return (
                <main className="flex items-center justify-center min-h-screen">
                    <p className="text-gray-500 text-lg">Cargando...</p>
                </main>
            );
        }

        return (
            <div className="flex flex-col min-h-screen bg-gray-50 font-inter text-gray-900">
                <Header isSignedIn={isSignedIn} handleLogout={this.handleLogout} />
                {isSignedIn ? <Member/> : <Home/>}
            </div>
        );
    }
}
