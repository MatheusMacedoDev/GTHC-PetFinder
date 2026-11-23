import "./index.css";

import { useState } from "react";

import Button from "../../../../../../components/Button";
import Modal from "../../../../../../components/Modal";

type DeletePet = {
    id: number;
    name: string;
};

type DeletePetModalProps = {
    pet: DeletePet;
    onClose: () => void;
    onConfirm?: (pet: DeletePet) => Promise<void>;
};

export default function DeletePetModal({
    pet,
    onClose,
    onConfirm,
}: DeletePetModalProps) {
    const [isDeleting, setIsDeleting] = useState(false);
    const [error, setError] = useState<string | null>(null);

    async function handleConfirm() {
        if (isDeleting) return;

        setIsDeleting(true);
        setError(null);

        try {
            await onConfirm?.(pet);
            onClose();
        } catch (error) {
            setError(
                error instanceof Error
                    ? error.message
                    : "Erro ao excluir o pet.",
            );
        } finally {
            setIsDeleting(false);
        }
    }

    return (
        <Modal onClose={onClose} className="delete-pet-modal" size="sm">
            <div className="delete-pet-content">
                <h2>Excluir {pet.name}?</h2>
                <p>O pet será removido da listagem do abrigo.</p>

                {error && <p className="delete-pet-error">{error}</p>}

                <div className="delete-pet-footer">
                    <Button
                        variant="secondary"
                        size="md"
                        onClick={onClose}
                        disabled={isDeleting}
                    >
                        Cancelar
                    </Button>
                    <Button
                        variant="danger"
                        size="md"
                        onClick={handleConfirm}
                        disabled={isDeleting}
                    >
                        {isDeleting ? "Excluindo..." : "Excluir"}
                    </Button>
                </div>
            </div>
        </Modal>
    );
}
