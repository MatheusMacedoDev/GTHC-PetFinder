import "./index.css";

import { useEffect, useState } from "react";
import { Check, House } from "lucide-react";

import Button from "../../../../components/Button";
import {
    listAdoptionRequests,
    updateAdoptionRequestStatus,
} from "../../../../entities/adoption/api";
import type {
    AdoptionRequestDecision,
    HousingType,
    ShelterAdoptionRequest,
} from "../../../../entities/adoption/model";
import Avatar from "../../components/Avatar";
import DashboardPanel from "../../components/DashboardPanel";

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
    const [requests, setRequests] = useState<ShelterAdoptionRequest[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [loadError, setLoadError] = useState<string | null>(null);
    const [actionError, setActionError] = useState<string | null>(null);
    const [isUpdating, setIsUpdating] = useState(false);
    const pendingRequests = requests.filter(
        (request) => request.status === "PENDING",
    );

    useEffect(() => {
        let active = true;

        listAdoptionRequests()
            .then((data) => {
                if (active) {
                    setRequests(data);
                }
            })
            .catch((error) => {
                if (active) {
                    setLoadError(
                        error instanceof Error
                            ? error.message
                            : "Erro ao carregar os pedidos de adoção.",
                    );
                }
            })
            .finally(() => {
                if (active) {
                    setIsLoading(false);
                }
            });

        return () => {
            active = false;
        };
    }, []);

    async function updateStatus(
        id: number,
        status: AdoptionRequestDecision,
    ) {
        setIsUpdating(true);
        setActionError(null);

        try {
            await updateAdoptionRequestStatus(id, status);
        } catch (error) {
            setActionError(
                error instanceof Error
                    ? error.message
                    : "Erro ao atualizar a solicitação de adoção.",
            );
            setIsUpdating(false);
            return;
        }

        setRequests([]);
        setLoadError(null);
        setIsLoading(true);

        try {
            const data = await listAdoptionRequests();
            setRequests(data);
            setLoadError(null);
        } catch (error) {
            setLoadError(
                error instanceof Error
                    ? error.message
                    : "Erro ao carregar os pedidos de adoção.",
            );
        } finally {
            setIsLoading(false);
            setIsUpdating(false);
        }
    }

    function handleApprove(id: number) {
        void updateStatus(id, "APPROVED");
    }

    function handleReject(id: number) {
        void updateStatus(id, "REJECTED");
    }

    return (
        <DashboardPanel
            title="Pedidos de adoção"
            description="Solicitações aguardando análise."
        >
            {loadError && (
                <p className="dashboard-feedback is-error">{loadError}</p>
            )}

            {actionError && (
                <p className="dashboard-feedback is-error">{actionError}</p>
            )}

            {isLoading ? (
                <p className="dashboard-feedback">Carregando pedidos...</p>
            ) : pendingRequests.length === 0 ? (
                loadError ? null : (
                    <p className="dashboard-feedback">
                        Nenhum pedido pendente.
                    </p>
                )
            ) : (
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
                                <Button
                                    variant="danger"
                                    size="lg"
                                    disabled={isUpdating}
                                    onClick={() => handleReject(request.id)}
                                >
                                    Recusar
                                </Button>
                                <Button
                                    variant="primary"
                                    size="lg"
                                    disabled={isUpdating}
                                    onClick={() => handleApprove(request.id)}
                                >
                                    <Check size={16} />
                                    Aprovar
                                </Button>
                            </div>
                        </article>
                    ))}
                </div>
            )}
        </DashboardPanel>
    );
}
