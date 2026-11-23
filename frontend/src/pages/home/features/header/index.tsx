import "./index.css";
import { useState } from "react";
import { Heart, PawPrint } from "lucide-react";
import { Link } from "react-router-dom";

import { clearSession, getSession } from "../../../../entities/user/session";

export default function Header() {
    const [session, setSession] = useState(() => getSession());

    function handleLogout() {
        clearSession();
        setSession(null);
    }

    return (
        <header className="home-header">
            <div className="brand-group">
                <span className="logo">
                    <PawPrint size={18} />
                </span>
                <h1 className="home-title">PetFinder</h1>
            </div>
            <nav className="navigator">
                <a className="nav-link" href="/">
                    Adotar
                </a>
                <a className="nav-link" href="/">
                    Como funciona
                </a>
                <a className="nav-link" href="/">
                    Abrigos parceiros
                </a>
            </nav>
            <div className="header-buttons">
                <button className="header-favorite-button" type="button">
                    <Heart size={18} />
                </button>
                {session ? (
                    <button
                        className="login-button"
                        type="button"
                        onClick={handleLogout}
                    >
                        Sair
                    </button>
                ) : (
                    <Link className="login-button" to="/login">
                        Entrar
                    </Link>
                )}
            </div>
        </header>
    );
}
