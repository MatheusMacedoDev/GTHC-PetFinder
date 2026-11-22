import "./index.css";

import { useCallback, useState } from "react";
import { Plus } from "lucide-react";

import Button from "../../../../components/Button";
import DashboardPanel from "../../components/DashboardPanel";
import DeletePetModal from "./components/DeletePetModal";
import PetFormModal from "./components/PetFormModal";

import { pets } from "./data";

import type { DashboardPet, PetSize, PetSpecies, PetStatus } from "./types";

const speciesLabels: Record<PetSpecies, string> = {
    DOG: "Cão",
    CAT: "Gato",
    OTHER: "Outro",
};

const sizeLabels: Record<PetSize, string> = {
    SMALL: "Pequeno",
    MEDIUM: "Médio",
    LARGE: "Grande",
};

const statusMeta: Record<PetStatus, { label: string; tone: string }> = {
    AVAILABLE: { label: "Disponível", tone: "available" },
    IN_PROGRESS: { label: "Em processo", tone: "process" },
    ADOPTED: { label: "Adotado", tone: "adopted" },
};

type PetModalState =
    | { mode: "create" }
    | { mode: "edit"; pet: DashboardPet }
    | null;

function getAgeLabel(birthDate: string) {
    const [year, month, day] = birthDate.split("-").map(Number);

    const birth = new Date(year, month - 1, day);
    const today = new Date();

    let months =
        (today.getFullYear() - birth.getFullYear()) * 12 +
        today.getMonth() -
        birth.getMonth();

    if (today.getDate() < birth.getDate()) {
        months -= 1;
    }

    months = Math.max(0, months);

    if (months < 1) return "Menos de 1 mês";
    if (months < 12) return `${months} ${months === 1 ? "mês" : "meses"}`;

    const years = Math.floor(months / 12);

    return `${years} ${years === 1 ? "ano" : "anos"}`;
}

export default function PetsPanel() {
    const [petModal, setPetModal] = useState<PetModalState>(null);
    const [petToDelete, setPetToDelete] = useState<DashboardPet | null>(null);
    const closePetModal = useCallback(() => setPetModal(null), []);
    const closeDeleteModal = useCallback(() => setPetToDelete(null), []);

    function openCreateModal() {
        setPetModal({ mode: "create" });
    }

    function openEditModal(pet: DashboardPet) {
        setPetModal({ mode: "edit", pet });
    }

    function openDeleteModal(pet: DashboardPet) {
        setPetToDelete(pet);
    }

    return (
        <>
            <DashboardPanel
                className="dashboard-pets-panel"
                title="Meus pets"
                description="Pets cadastrados no abrigo."
                action={
                    <Button
                        variant="primary"
                        size="md"
                        onClick={openCreateModal}
                    >
                        <Plus size={16} />
                        Cadastrar pet
                    </Button>
                }
            >
                <div className="dashboard-table-wrap">
                    <table>
                        <thead>
                            <tr>
                                <th>Pet</th>
                                <th>Espécie</th>
                                <th>Idade</th>
                                <th>Porte</th>
                                <th>Status</th>
                                <th>Ações</th>
                            </tr>
                        </thead>
                        <tbody>
                            {pets.map((pet) => {
                                const photo = pet.photoUrls[0];
                                const status = statusMeta[pet.status];

                                return (
                                    <tr key={pet.id}>
                                        <td>
                                            <div className="dashboard-pet-cell">
                                                {photo && (
                                                    <img
                                                        src={photo}
                                                        alt={`Foto de ${pet.name}`}
                                                    />
                                                )}
                                                <strong>{pet.name}</strong>
                                            </div>
                                        </td>
                                        <td>{speciesLabels[pet.species]}</td>
                                        <td>{getAgeLabel(pet.birthDate)}</td>
                                        <td>{sizeLabels[pet.animalSize]}</td>
                                        <td>
                                            <span
                                                className={`dashboard-status ${status.tone}`}
                                            >
                                                {status.label}
                                            </span>
                                        </td>
                                        <td>
                                            <div className="dashboard-pet-actions">
                                                <Button
                                                    className="dashboard-edit"
                                                    variant="secondary"
                                                    size="sm"
                                                    onClick={() =>
                                                        openEditModal(pet)
                                                    }
                                                >
                                                    Editar
                                                </Button>
                                                <Button
                                                    className="dashboard-delete"
                                                    variant="secondary"
                                                    size="sm"
                                                    onClick={() =>
                                                        openDeleteModal(pet)
                                                    }
                                                >
                                                    Excluir
                                                </Button>
                                            </div>
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>
            </DashboardPanel>

            {petModal && (
                <PetFormModal
                    key={
                        petModal.mode === "edit"
                            ? `edit-${petModal.pet.id}`
                            : "create"
                    }
                    mode={petModal.mode}
                    pet={petModal.mode === "edit" ? petModal.pet : undefined}
                    onClose={closePetModal}
                />
            )}

            {petToDelete && (
                <DeletePetModal
                    pet={petToDelete}
                    onClose={closeDeleteModal}
                />
            )}
        </>
    );
}
