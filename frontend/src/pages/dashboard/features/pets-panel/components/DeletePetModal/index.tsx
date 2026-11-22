import "./index.css";

import Button from "../../../../../../components/Button";
import Modal from "../../../../../../components/Modal";
import type { DashboardPet } from "../../types";

type DeletePetModalProps = {
    pet: DashboardPet;
    onClose: () => void;
    onConfirm?: (pet: DashboardPet) => void;
};

export default function DeletePetModal({
    pet,
    onClose,
    onConfirm,
}: DeletePetModalProps) {
    function handleConfirm() {
        onConfirm?.(pet);
        onClose();
    }

    return (
        <Modal onClose={onClose} className="delete-pet-modal" size="sm">
            <div className="delete-pet-content">
                <h2>Excluir {pet.name}?</h2>
                <p>O pet será removido da listagem do abrigo.</p>

                <div className="delete-pet-footer">
                    <Button variant="secondary" size="md" onClick={onClose}>
                        Cancelar
                    </Button>
                    <Button variant="danger" size="md" onClick={handleConfirm}>
                        Excluir
                    </Button>
                </div>
            </div>
        </Modal>
    );
}
