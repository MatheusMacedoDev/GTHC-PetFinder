import "./index.css";

import { useState } from "react";
import { LogOut } from "lucide-react";

import Button from "../../components/Button";
import PetsPanel from "./features/pets-panel";
import RequestsPanel from "./features/requests-panel";
import Sidebar from "./features/sidebar";
import type { DashboardSection } from "./types";

export default function Dashboard() {
    const [activeSection, setActiveSection] =
        useState<DashboardSection>("pets");

    return (
        <div className="dashboard-page">
            <Sidebar
                activeSection={activeSection}
                onSectionChange={setActiveSection}
            />
            <div className="dashboard-shell">
                <main className="dashboard-main">
                    <header className="dashboard-page-heading">
                        <div>
                            <h1>Painel do abrigo</h1>
                            <p>
                                Gerencie os pets e as solicitações de adoção do
                                abrigo.
                            </p>
                        </div>
                        <Button
                            className="dashboard-logout"
                            variant="secondary"
                            size="md"
                        >
                            <LogOut size={16} />
                            Sair
                        </Button>
                    </header>

                    {activeSection === "pets" ? <PetsPanel /> : <RequestsPanel />}
                </main>
            </div>
        </div>
    );
}
