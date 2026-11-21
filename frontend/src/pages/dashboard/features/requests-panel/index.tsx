import "./index.css";

import { Check, House } from "lucide-react";

import Button from "../../../../components/Button";
import Avatar from "../../components/Avatar";
import DashboardPanel from "../../components/DashboardPanel";
import { requests } from "./data";
import type { HousingType } from "./types";

const housingLabels: Record<HousingType, string> = {
    HOUSE: "Casa",
    APARTMENT: "Apartamento",
};

function formatRelativeTime(createdAt: string) {
    const elapsedMinutes = Math.floor(
        (Date.now() - new Date(createdAt).getTime()) / 60_000,
    );

    if (elapsedMinutes < 1) return "Agora";
    if (elapsedMinutes < 60) return `Há ${elapsedMinutes} min`;

    const elapsedHours = Math.floor(elapsedMinutes / 60);
    if (elapsedHours < 24) return `Há ${elapsedHours} h`;

    const elapsedDays = Math.floor(elapsedHours / 24);
    return elapsedDays === 1 ? "Ontem" : `Há ${elapsedDays} dias`;
}

export default function RequestsPanel() {
    const pendingRequests = requests.filter(
        (request) => request.status === "PENDING",
    );

    return (
        <DashboardPanel
            title="Pedidos de adoção"
            description="Solicitações aguardando análise."
        >
            <div className="dashboard-request-list">
                {pendingRequests.map((request) => (
                    <article
                        className="dashboard-request-card"
                        key={request.id}
                    >
                        <div className="dashboard-request-person">
                            <Avatar name={request.adopterName} />
                            <div>
                                <strong>{request.adopterName}</strong>
                                <span>Quer adotar {request.petName}</span>
                            </div>
                            <small>
                                {formatRelativeTime(request.createdAt)}
                            </small>
                        </div>
                        <p className="dashboard-request-context">
                            <House size={14} strokeWidth={1.5} />
                            {housingLabels[request.housingType]} •{" "}
                            {request.petExperience}
                        </p>
                        <p className="dashboard-request-motivation">
                            {request.motivation}
                        </p>
                        <div className="dashboard-request-actions">
                            <Button variant="danger" size="lg">
                                Recusar
                            </Button>
                            <Button variant="primary" size="lg">
                                <Check size={16} />
                                Aprovar
                            </Button>
                        </div>
                    </article>
                ))}
            </div>
        </DashboardPanel>
    );
}
