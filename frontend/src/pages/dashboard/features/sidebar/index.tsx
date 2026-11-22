import "./index.css";

import { HandHeart, House, LogOut } from "lucide-react";

import Avatar from "../../components/Avatar";
import type { UserRole } from "../../../../entities/user/model";
import { getSession } from "../../../../entities/user/session";
import type { DashboardSection } from "../../types";
import { navigationLinks } from "./data";

const roleLabels: Record<UserRole, string> = {
    ADOPTER: "Adotante",
    SHELTER: "Administrador",
};

type SidebarProps = {
    activeSection: DashboardSection;
    onSectionChange: (section: DashboardSection) => void;
    onLogout: () => void;
};

export default function Sidebar({
    activeSection,
    onSectionChange,
    onLogout,
}: SidebarProps) {
    const session = getSession();
    const user = session?.user;
    const shelter = user?.shelter ?? null;
    const userName = user?.name ?? "Usuário";
    const role = user?.role ?? "SHELTER";

    return (
        <aside className="dashboard-sidebar">
            <div className="dashboard-brand">
                <span>
                    <HandHeart size={24} strokeWidth={1.7} />
                </span>
                <strong>PetFinder</strong>
            </div>

            <div className="dashboard-shelter">
                <span className="dashboard-shelter-icon">
                    <House size={16} />
                </span>
                <div>
                    <strong>{shelter?.name ?? "Abrigo"}</strong>
                    <small>
                        {shelter?.isVerified
                            ? "Abrigo verificado"
                            : "Abrigo não verificado"}
                    </small>
                </div>
            </div>

            <nav className="dashboard-navigation">
                {navigationLinks.map(({ id, label, icon: Icon }) => (
                    <button
                        className={`dashboard-nav-item${id === activeSection ? " is-active" : ""}`}
                        type="button"
                        key={id}
                        onClick={() => onSectionChange(id)}
                    >
                        <Icon size={17} strokeWidth={1.6} />
                        <span>{label}</span>
                    </button>
                ))}
            </nav>

            <div className="dashboard-sidebar-bottom">
                <div className="dashboard-profile">
                    <Avatar name={userName} size="sm" />
                    <div>
                        <strong>{userName}</strong>
                        <span>{roleLabels[role]}</span>
                    </div>
                    <button type="button" onClick={onLogout}>
                        <LogOut size={15} />
                    </button>
                </div>
            </div>
        </aside>
    );
}
