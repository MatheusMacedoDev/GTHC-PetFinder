import "./index.css";
import { useState } from "react";
import { PawPrint } from "lucide-react";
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
            <div className="header-buttons">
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
