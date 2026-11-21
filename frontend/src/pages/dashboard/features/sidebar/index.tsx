import "./index.css";

import { HandHeart, House, LogOut } from "lucide-react";

import Avatar from "../../components/Avatar";
import type { DashboardSection } from "../../types";
import { navigationLinks, profile, shelter } from "./data";
import type { Role } from "./types";

const roleLabels: Record<Role, string> = {
    ADOPTER: "Adotante",
    SHELTER: "Administrador",
};

type SidebarProps = {
    activeSection: DashboardSection;
    onSectionChange: (section: DashboardSection) => void;
};

export default function Sidebar({
    activeSection,
    onSectionChange,
}: SidebarProps) {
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
                    <strong>{shelter.name}</strong>
                    <small>
                        {shelter.isVerified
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
                    <Avatar name={profile.name} size="sm" />
                    <div>
                        <strong>{profile.name}</strong>
                        <span>{roleLabels[profile.role]}</span>
                    </div>
                    <button type="button">
                        <LogOut size={15} />
                    </button>
                </div>
            </div>
        </aside>
    );
}
