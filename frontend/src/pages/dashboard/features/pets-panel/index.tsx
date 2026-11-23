import "./index.css";

import { useCallback, useEffect, useState } from "react";
import { Plus } from "lucide-react";

import Button from "../../../../components/Button";

import {
    createPet,
    deletePet,
    getPet,
    listPets,
    updatePet,
} from "../../../../entities/pet/api";
import { getAgeLabel } from "../../../../entities/pet/format";
import {
    petSizeLabels,
    petStatusMeta,
} from "../../../../entities/pet/presentation";
import { getSession } from "../../../../entities/user/session";
import DashboardPanel from "../../components/DashboardPanel";
import DeletePetModal from "./components/DeletePetModal";
import PetFormModal from "./components/PetFormModal";

import type {
    PetDetail,
    PetInput,
    PetListItem,
    PetSpecies,
} from "../../../../entities/pet/model";

const speciesLabels: Record<PetSpecies, string> = {
    DOG: "Cão",
    CAT: "Gato",
    OTHER: "Outro",
};

type PetModalState =
    | { mode: "create" }
    | { mode: "edit"; pet: PetDetail }
    | null;

export default function PetsPanel() {
    const shelterId = getSession()?.user.shelterId ?? null;
    const [pets, setPets] = useState<PetListItem[]>([]);
    const [isLoading, setIsLoading] = useState(shelterId !== null);
    const [loadError, setLoadError] = useState<string | null>(null);
    const [reloadKey, setReloadKey] = useState(0);
    const [petModal, setPetModal] = useState<PetModalState>(null);
    const [petToDelete, setPetToDelete] = useState<PetListItem | null>(null);
    const closePetModal = useCallback(() => setPetModal(null), []);
    const closeDeleteModal = useCallback(() => setPetToDelete(null), []);
    const error = loadError ?? (shelterId ? null : "Abrigo não identificado.");

    useEffect(() => {
        if (!shelterId) return;

        let active = true;

        listPets({ shelterId })
            .then((data) => {
                if (active) {
                    setPets(data);
                }
            })
            .catch((error) => {
                if (active) {
                    setLoadError(
                        error instanceof Error
                            ? error.message
                            : "Erro ao carregar os pets.",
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
    }, [shelterId, reloadKey]);

    function refreshPets() {
        setIsLoading(true);
        setLoadError(null);
        setReloadKey((current) => current + 1);
    }

    function openCreateModal() {
        setPetModal({ mode: "create" });
    }

    async function openEditModal(pet: PetListItem) {
        try {
            setLoadError(null);
            const detail = await getPet(pet.id);
            setPetModal({ mode: "edit", pet: detail });
        } catch (error) {
            setLoadError(
                error instanceof Error
                    ? error.message
                    : "Erro ao carregar o pet.",
            );
        }
    }

    function openDeleteModal(pet: PetListItem) {
        setPetToDelete(pet);
    }

    async function handleSavePet(pet: PetInput) {
        if (petModal?.mode === "edit") {
            await updatePet(petModal.pet.id, pet);
        } else {
            await createPet(pet);
        }

        refreshPets();
    }

    async function handleDeletePet(pet: { id: number; name: string }) {
        await deletePet(pet.id);
        refreshPets();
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
                {error && (
                    <p className="dashboard-pets-feedback is-error">{error}</p>
                )}

                {isLoading ? (
                    <p className="dashboard-pets-feedback">
                        Carregando pets...
                    </p>
                ) : pets.length === 0 ? (
                    error ? null : (
                        <p className="dashboard-pets-feedback">
                            Nenhum pet cadastrado.
                        </p>
                    )
                ) : (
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
                                    const photo = pet.photoUrl;
                                    const status = petStatusMeta[pet.status];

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
                                            <td>
                                                {speciesLabels[pet.species]}
                                            </td>
                                            <td>
                                                {getAgeLabel(pet.birthDate)}
                                            </td>
                                            <td>
                                                {petSizeLabels[pet.animalSize]}
                                            </td>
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
                                                        onClick={() => {
                                                            void openEditModal(
                                                                pet,
                                                            );
                                                        }}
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
                )}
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
                    onSubmit={handleSavePet}
                />
            )}

            {petToDelete && (
                <DeletePetModal
                    pet={petToDelete}
                    onClose={closeDeleteModal}
                    onConfirm={handleDeletePet}
                />
            )}
        </>
    );
}
