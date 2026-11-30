import React from "react";
import { Link } from "react-router-dom";
import logo from "../assets/logo.png";

interface AuthLayoutProps {
    title: string;
    subtitle: string;
    children: React.ReactNode;
    footer?: React.ReactNode;
}

export default function AuthLayout({
    title,
    subtitle,
    children,
    footer,
}: AuthLayoutProps) {
    return (
        <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4">
            <div className="relative w-full max-w-md">
                <div className="bg-white rounded-2xl shadow-sm border border-slate-200/70 p-8">
                    <div className="flex flex-col items-center mb-7 text-center">
                        <Link to="/" className="flex items-center gap-2 mb-3">
                            <img src={logo} alt="Scheduler logo" className="size-7" />
                            <span className="text-2xl font-serif font-medium text-slate-800">
                                Scheduler
                            </span>
                        </Link>
                        <h1 className="text-lg font-semibold text-slate-900">{title}</h1>
                        <p className="text-slate-500 text-sm mt-1">{subtitle}</p>
                    </div>

                    {children}

                    {footer && (
                        <div className="mt-6 text-center text-sm text-slate-500">{footer}</div>
                    )}
                </div>
            </div>
        </div>
    );
}
