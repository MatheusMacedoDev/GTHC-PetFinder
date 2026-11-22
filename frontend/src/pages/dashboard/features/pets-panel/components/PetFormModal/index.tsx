import "./index.css";

import { useState, type SubmitEvent } from "react";
import { X } from "lucide-react";

import Button from "../../../../../../components/Button";
import Checkbox from "../../../../../../components/Checkbox";
import Modal from "../../../../../../components/Modal";
import Textarea from "../../../../../../components/Textarea";

import type {
    DashboardPet,
    DashboardPetInput,
    PetSex,
    PetSize,
    PetSpecies,
    PetStatus,
} from "../../types";

type PetFormValues = {
    name: string;
    species: PetSpecies;
    birthDate: string;
    animalSize: PetSize;
    description: string;
    photoUrl: string;
    status: PetStatus;
    sex: PetSex;
    breed: string;
    petCity: string;
    petState: string;
    isVaccinated: boolean;
    isNeutered: boolean;
    isDewormed: boolean;
    isMicrochipped: boolean;
};

const initialPetFormValues: PetFormValues = {
    name: "",
    species: "DOG",
    birthDate: "",
    animalSize: "MEDIUM",
    description: "",
    photoUrl: "",
    status: "AVAILABLE",
    sex: "FEMALE",
    breed: "",
    petCity: "",
    petState: "",
    isVaccinated: false,
    isNeutered: false,
    isDewormed: false,
    isMicrochipped: false,
};

function getInitialValues(pet?: DashboardPet): PetFormValues {
    if (!pet) return initialPetFormValues;

    return {
        name: pet.name,
        species: pet.species,
        birthDate: pet.birthDate,
        animalSize: pet.animalSize,
        description: pet.description,
        photoUrl: pet.photoUrls[0] ?? "",
        status: pet.status,
        sex: pet.sex,
        breed: pet.breed,
        petCity: pet.petCity,
        petState: pet.petState,
        isVaccinated: pet.isVaccinated,
        isNeutered: pet.isNeutered,
        isDewormed: pet.isDewormed,
        isMicrochipped: pet.isMicrochipped,
    };
}

function getValidationErrors(values: PetFormValues) {
    const errors: string[] = [];
    const name = values.name.trim();
    const breed = values.breed.trim();
    const city = values.petCity.trim();
    const state = values.petState.trim();
    const description = values.description.trim();
    const photoUrl = values.photoUrl.trim();

    if (name === "") {
        errors.push("Informe o nome do pet.");
    }

    if (values.birthDate === "") {
        errors.push("Informe a data de nascimento.");
    } else {
        const birthDate = new Date(`${values.birthDate}T00:00:00`);

        if (Number.isNaN(birthDate.getTime())) {
            errors.push("Informe uma data de nascimento válida.");
        } else if (birthDate > new Date()) {
            errors.push("A data de nascimento não pode estar no futuro.");
        }
    }

    if (breed === "") {
        errors.push("Informe a raça do pet.");
    }

    if (city === "") {
        errors.push("Informe a cidade do pet.");
    }

    if (state === "") {
        errors.push("Informe o estado do pet.");
    } else if (!/^[A-Za-z]{2}$/.test(state)) {
        errors.push("Informe a UF com duas letras.");
    }

    if (description === "") {
        errors.push("Informe a descrição do pet.");
    }

    if (photoUrl === "") {
        errors.push("Informe a URL da foto do pet.");
    }

    return errors;
}

type PetFormModalProps = {
    mode: "create" | "edit";
    pet?: DashboardPet;
    onClose: () => void;
    onSubmit?: (pet: DashboardPetInput) => void;
};

export default function PetFormModal({
    mode,
    pet,
    onClose,
    onSubmit,
}: PetFormModalProps) {
    const isEditing = mode === "edit";
    const [values, setValues] = useState(() => getInitialValues(pet));
    const validationErrors = getValidationErrors(values);
    const validationMessage = validationErrors[0] ?? null;
    const isValid = validationErrors.length === 0;

    function updateField<Key extends keyof PetFormValues>(
        key: Key,
        value: PetFormValues[Key],
    ) {
        setValues((current) => {
            const next = { ...current };
            next[key] = value;
            return next;
        });
    }

    function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
        event.preventDefault();

        if (!isValid) return;

        onSubmit?.({
            name: values.name.trim(),
            species: values.species,
            birthDate: values.birthDate,
            animalSize: values.animalSize,
            description: values.description.trim(),
            photoUrls: [values.photoUrl.trim()],
            status: isEditing ? values.status : "AVAILABLE",
            sex: values.sex,
            breed: values.breed.trim(),
            petCity: values.petCity.trim(),
            petState: values.petState.trim().toUpperCase(),
            isVaccinated: values.isVaccinated,
            isNeutered: values.isNeutered,
            isDewormed: values.isDewormed,
            isMicrochipped: values.isMicrochipped,
        });
        onClose();
    }

    return (
        <Modal onClose={onClose} className="pet-form-modal">
            <div className="pet-form-content">
                <header className="pet-form-heading">
                    <div>
                        <h2>{isEditing ? "Editar pet" : "Cadastrar pet"}</h2>
                        <p>
                            {isEditing
                                ? "Atualize os dados do pet."
                                : "Adicione um novo pet ao abrigo."}
                        </p>
                    </div>
                    <button
                        className="pet-form-close"
                        type="button"
                        onClick={onClose}
                    >
                        <X size={18} />
                    </button>
                </header>

                <form className="pet-form" noValidate onSubmit={handleSubmit}>
                    <div className="pet-form-grid">
                        <label className="pet-form-field pet-form-field-full">
                            <span>Nome do pet</span>
                            <input
                                value={values.name}
                                onChange={(event) =>
                                    updateField("name", event.target.value)
                                }
                                required
                            />
                        </label>

                        <label className="pet-form-field">
                            <span>Espécie</span>
                            <select
                                value={values.species}
                                onChange={(event) =>
                                    updateField(
                                        "species",
                                        event.target.value as PetSpecies,
                                    )
                                }
                            >
                                <option value="DOG">Cão</option>
                                <option value="CAT">Gato</option>
                                <option value="OTHER">Outro</option>
                            </select>
                        </label>

                        <label className="pet-form-field">
                            <span>Data de nascimento aproximada</span>
                            <input
                                type="date"
                                value={values.birthDate}
                                onChange={(event) =>
                                    updateField("birthDate", event.target.value)
                                }
                                required
                            />
                        </label>

                        <label className="pet-form-field">
                            <span>Porte</span>
                            <select
                                value={values.animalSize}
                                onChange={(event) =>
                                    updateField(
                                        "animalSize",
                                        event.target.value as PetSize,
                                    )
                                }
                            >
                                <option value="SMALL">Pequeno</option>
                                <option value="MEDIUM">Médio</option>
                                <option value="LARGE">Grande</option>
                            </select>
                        </label>

                        <label className="pet-form-field">
                            <span>Sexo</span>
                            <select
                                value={values.sex}
                                onChange={(event) =>
                                    updateField(
                                        "sex",
                                        event.target.value as PetSex,
                                    )
                                }
                            >
                                <option value="FEMALE">Fêmea</option>
                                <option value="MALE">Macho</option>
                            </select>
                        </label>

                        <label className="pet-form-field">
                            <span>Raça</span>
                            <input
                                value={values.breed}
                                onChange={(event) =>
                                    updateField("breed", event.target.value)
                                }
                                required
                            />
                        </label>

                        <label className="pet-form-field">
                            <span>Cidade</span>
                            <input
                                value={values.petCity}
                                onChange={(event) =>
                                    updateField("petCity", event.target.value)
                                }
                                required
                            />
                        </label>

                        <label className="pet-form-field">
                            <span>Estado (UF)</span>
                            <input
                                value={values.petState}
                                maxLength={2}
                                onChange={(event) =>
                                    updateField(
                                        "petState",
                                        event.target.value.toUpperCase(),
                                    )
                                }
                                required
                            />
                        </label>

                        <fieldset className="pet-form-health">
                            <legend>Saúde</legend>
                            <div className="pet-form-checkboxes">
                                <Checkbox
                                    checked={values.isVaccinated}
                                    onChange={(checked) =>
                                        updateField("isVaccinated", checked)
                                    }
                                >
                                    Vacinação
                                </Checkbox>
                                <Checkbox
                                    checked={values.isNeutered}
                                    onChange={(checked) =>
                                        updateField("isNeutered", checked)
                                    }
                                >
                                    Castração
                                </Checkbox>
                                <Checkbox
                                    checked={values.isDewormed}
                                    onChange={(checked) =>
                                        updateField("isDewormed", checked)
                                    }
                                >
                                    Vermifugação
                                </Checkbox>
                                <Checkbox
                                    checked={values.isMicrochipped}
                                    onChange={(checked) =>
                                        updateField("isMicrochipped", checked)
                                    }
                                >
                                    Microchip
                                </Checkbox>
                            </div>
                        </fieldset>

                        {isEditing && (
                            <label className="pet-form-field">
                                <span>Status</span>
                                <select
                                    value={values.status}
                                    onChange={(event) =>
                                        updateField(
                                            "status",
                                            event.target.value as PetStatus,
                                        )
                                    }
                                >
                                    <option value="AVAILABLE">
                                        Disponível
                                    </option>
                                    <option value="IN_PROGRESS">
                                        Em processo
                                    </option>
                                    <option value="ADOPTED">Adotado</option>
                                </select>
                            </label>
                        )}

                        <label className="pet-form-field pet-form-field-full">
                            <span>Foto (URL)</span>
                            <input
                                type="url"
                                value={values.photoUrl}
                                onChange={(event) =>
                                    updateField("photoUrl", event.target.value)
                                }
                                placeholder="https://exemplo.com/foto.jpg"
                                required
                            />
                        </label>

                        <label className="pet-form-field pet-form-field-full">
                            <span>Descrição</span>
                            <Textarea
                                value={values.description}
                                onChange={(value) =>
                                    updateField("description", value)
                                }
                                placeholder="Conte a história, o temperamento e os cuidados do pet."
                                required
                            />
                        </label>
                    </div>

                    {validationMessage && (
                        <p className="pet-form-validation">
                            {validationMessage}
                        </p>
                    )}

                    <div className="pet-form-footer">
                        <Button variant="secondary" size="md" onClick={onClose}>
                            Cancelar
                        </Button>
                        <Button
                            variant="primary"
                            size="md"
                            type="submit"
                            disabled={!isValid}
                        >
                            {isEditing ? "Salvar alterações" : "Cadastrar pet"}
                        </Button>
                    </div>
                </form>
            </div>
        </Modal>
    );
}
