import "./index.css";

import type { ReactNode } from "react";
import { ArrowLeft, PawPrint, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";

import { authLayoutContent, type AuthLayoutVariant } from "./data";

type AuthLayoutProps = {
    variant: AuthLayoutVariant;
    children: ReactNode;
};

export default function AuthLayout({ variant, children }: AuthLayoutProps) {
    const content = authLayoutContent[variant];

    return (
        <div className="auth-page">
            <aside className="auth-hero">
                <Link className="auth-brand" to="/">
                    <span>
                        <PawPrint size={18} />
                    </span>
                    <strong>PetFinder</strong>
                </Link>

                <div className="auth-hero-copy">
                    <span className="auth-eyebrow">
                        <Sparkles size={12} />
                        {content.eyebrow}
                    </span>
                    <p className="auth-hero-title">{content.title}</p>
                    <p className="auth-hero-description">
                        {content.description}
                    </p>
                </div>
            </aside>

            <main className="auth-main">
                <div className="auth-content">
                    <Link className="auth-back" to="/">
                        <ArrowLeft size={14} />
                        Voltar para o início
                    </Link>

                    <Link className="auth-mobile-brand" to="/">
                        <span>
                            <PawPrint size={18} />
                        </span>
                        <strong>PetFinder</strong>
                    </Link>

                    {children}
                </div>
            </main>
        </div>
    );
}
