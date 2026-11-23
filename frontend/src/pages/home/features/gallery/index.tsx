import "./index.css";

import { useCallback, useEffect, useState, type KeyboardEvent } from "react";

import { ArrowUpRight, Cat, Heart, MapPin, PawPrint } from "lucide-react";

import {
    getPet,
    listPets,
    type ListPetsParams,
} from "../../../../entities/pet/api";
import { getAgeLabel } from "../../../../entities/pet/format";
import {
    petSizeLabels,
    petStatusMeta,
} from "../../../../entities/pet/presentation";

import type {
    Pet,
    PetDetail,
    PetListItem,
    PetSize,
    PetSpecies,
} from "../../../../entities/pet/model";

import PetDetails from "../pet-details";

type GalleryProps = {
    onAdopt: (pet: Pet) => void;
};

type SpeciesFilter = PetSpecies | "ALL";
type SizeFilter = PetSize | "ALL";
type AgeFilter = "ALL" | number;

const ageOptions: { value: AgeFilter; label: string }[] = [
    { value: "ALL", label: "Todas" },
    ...Array.from({ length: 15 }, (_, index) => {
        const years = index + 1;

        return {
            value: years,
            label: `Até ${years} ${years === 1 ? "ano" : "anos"}`,
        };
    }),
];

function getHealth(detail: PetDetail) {
    const suffix = detail.sex === "FEMALE" ? "a" : "o";
    const health: string[] = [];

    if (detail.isVaccinated) health.push(`Vacinad${suffix}`);
    if (detail.isNeutered) health.push(`Castrad${suffix}`);
    if (detail.isDewormed) health.push(`Vermifugad${suffix}`);
    if (detail.isMicrochipped) health.push(`Microchipad${suffix}`);

    return health;
}

function toDisplayPet(detail: PetDetail): Pet {
    return {
        id: detail.id,
        name: detail.name,
        age: getAgeLabel(detail.birthDate),
        breed: detail.breed,
        size: petSizeLabels[detail.animalSize],
        sex: detail.sex === "FEMALE" ? "Fêmea" : "Macho",
        location: `${detail.petCity}, ${detail.petState}`,
        image: detail.photoUrls[0] ?? "",
        gallery: detail.photoUrls,
        description: detail.description,
        health: getHealth(detail),
        shelter: detail.shelter.name,
        shelterVerified: detail.shelter.isVerified,
        status: detail.status,
    };
}

export default function Gallery({ onAdopt }: GalleryProps) {
    const [pets, setPets] = useState<PetListItem[]>([]);
    const [species, setSpecies] = useState<SpeciesFilter>("ALL");
    const [size, setSize] = useState<SizeFilter>("ALL");
    const [age, setAge] = useState<AgeFilter>("ALL");
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [selectedPet, setSelectedPet] = useState<Pet | null>(null);
    const closePet = useCallback(() => setSelectedPet(null), []);

    useEffect(() => {
        let active = true;
        const params: ListPetsParams = {};

        if (species !== "ALL") params.species = species;
        if (size !== "ALL") params.size = size;
        if (age !== "ALL") params.ageMax = age;

        listPets(params)
            .then((data) => {
                if (active) {
                    setPets(data);
                }
            })
            .catch((error) => {
                if (active) {
                    setError(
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
    }, [species, size, age]);

    function updateSpecies(value: SpeciesFilter) {
        if (value === species) return;
        setIsLoading(true);
        setError(null);
        setSpecies(value);
    }

    function updateSize(value: SizeFilter) {
        if (value === size) return;
        setIsLoading(true);
        setError(null);
        setSize(value);
    }

    function updateAge(value: AgeFilter) {
        if (value === age) return;
        setIsLoading(true);
        setError(null);
        setAge(value);
    }

    async function openPet(id: number) {
        setError(null);

        try {
            const detail = await getPet(id);
            setSelectedPet(toDisplayPet(detail));
        } catch (error) {
            setError(
                error instanceof Error
                    ? error.message
                    : "Erro ao carregar o pet.",
            );
        }
    }

    function startAdoption(pet: Pet) {
        setSelectedPet(null);
        onAdopt(pet);
    }

    function handleCardKeyDown(event: KeyboardEvent<HTMLElement>, id: number) {
        if (event.target !== event.currentTarget) return;

        if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            void openPet(id);
        }
    }

    return (
        <section className="pet-gallery">
            <div className="gallery-toolbar">
                <div className="gallery-filters">
                    <div className="filter-group">
                        <span className="filter-label">Espécie</span>
                        <button
                            className={`filter-chip${species === "ALL" ? " is-active" : ""}`}
                            type="button"
                            onClick={() => updateSpecies("ALL")}
                        >
                            Todos
                        </button>
                        <button
                            className={`filter-chip${species === "DOG" ? " is-active" : ""}`}
                            type="button"
                            onClick={() => updateSpecies("DOG")}
                        >
                            <PawPrint size={13} />
                            Cão
                        </button>
                        <button
                            className={`filter-chip${species === "CAT" ? " is-active" : ""}`}
                            type="button"
                            onClick={() => updateSpecies("CAT")}
                        >
                            <Cat size={13} />
                            Gato
                        </button>
                        <button
                            className={`filter-chip${species === "OTHER" ? " is-active" : ""}`}
                            type="button"
                            onClick={() => updateSpecies("OTHER")}
                        >
                            Outro
                        </button>
                    </div>

                    <div className="filter-group">
                        <span className="filter-label">Porte</span>
                        <button
                            className={`filter-chip${size === "ALL" ? " is-active" : ""}`}
                            type="button"
                            onClick={() => updateSize("ALL")}
                        >
                            Todos
                        </button>
                        <button
                            className={`filter-chip${size === "SMALL" ? " is-active" : ""}`}
                            type="button"
                            onClick={() => updateSize("SMALL")}
                        >
                            Pequeno
                        </button>
                        <button
                            className={`filter-chip${size === "MEDIUM" ? " is-active" : ""}`}
                            type="button"
                            onClick={() => updateSize("MEDIUM")}
                        >
                            Médio
                        </button>
                        <button
                            className={`filter-chip${size === "LARGE" ? " is-active" : ""}`}
                            type="button"
                            onClick={() => updateSize("LARGE")}
                        >
                            Grande
                        </button>
                    </div>

                    <label className="filter-group">
                        <span className="filter-label">Idade</span>
                        <select
                            className="filter-select"
                            value={String(age)}
                            onChange={(event) => {
                                const value = event.target.value;

                                updateAge(
                                    value === "ALL" ? "ALL" : Number(value),
                                );
                            }}
                        >
                            {ageOptions.map((item) => (
                                <option
                                    value={String(item.value)}
                                    key={String(item.value)}
                                >
                                    {item.label}
                                </option>
                            ))}
                        </select>
                    </label>
                </div>

                <div className="gallery-sort">
                    <span className="result-count">
                        {pets.length} amigos encontrados
                    </span>
                </div>
            </div>

            <div className="gallery-intro">
                <div>
                    <h2 id="gallery-title">Conheça quem está por perto</h2>
                    <p>Perfis atualizados por abrigos parceiros.</p>
                </div>
                <p className="gallery-tip">
                    Passe o mouse para descobrir mais
                    <ArrowUpRight size={13} />
                </p>
            </div>

            <div className="gallery-results">
                {isLoading ? (
                    <p className="gallery-feedback is-centered">
                        Carregando pets...
                    </p>
                ) : pets.length === 0 ? (
                    <p
                        className={`gallery-feedback is-centered${error ? " is-error" : ""}`}
                    >
                        {error ?? "Nenhum pet encontrado."}
                    </p>
                ) : (
                    <>
                        {error && (
                            <p className="gallery-feedback is-error">
                                {error}
                            </p>
                        )}
                        <div className="pet-grid">
                            {pets.map((pet) => (
                                <article
                                    className="pet-card"
                                    key={pet.id}
                                    role="button"
                                    tabIndex={0}
                                    onClick={() => {
                                        void openPet(pet.id);
                                    }}
                                    onKeyDown={(event) =>
                                        handleCardKeyDown(event, pet.id)
                                    }
                                >
                                    <div className="pet-image-wrap">
                                        {pet.photoUrl ? (
                                            <img
                                                className="pet-image"
                                                src={pet.photoUrl}
                                                alt={`Foto de ${pet.name}`}
                                            />
                                        ) : (
                                            <div className="pet-image pet-image-empty">
                                                <PawPrint size={28} />
                                            </div>
                                        )}
                                        <span
                                            className={`pet-status ${petStatusMeta[pet.status].tone}`}
                                        >
                                            {petStatusMeta[pet.status].label}
                                        </span>
                                        <button
                                            className="gallery-favorite-button"
                                            type="button"
                                            onClick={(event) =>
                                                event.stopPropagation()
                                            }
                                        >
                                            <Heart size={18} />
                                        </button>
                                        <button
                                            className="profile-button"
                                            type="button"
                                        >
                                            Ver perfil
                                            <ArrowUpRight size={12} />
                                        </button>
                                    </div>
                                    <div className="pet-info">
                                        <div className="pet-title-row">
                                            <h3>{pet.name}</h3>
                                            <span className="pet-age">
                                                {getAgeLabel(pet.birthDate)}
                                            </span>
                                        </div>
                                        <p className="pet-details">
                                            {pet.breed} · porte{" "}
                                            {petSizeLabels[
                                                pet.animalSize
                                            ].toLowerCase()}
                                        </p>
                                        <p className="pet-location">
                                            <MapPin size={13} />
                                            {pet.petCity}, {pet.petState}
                                        </p>
                                    </div>
                                </article>
                            ))}
                        </div>
                    </>
                )}
            </div>

            {selectedPet && (
                <PetDetails
                    key={selectedPet.id}
                    pet={selectedPet}
                    onClose={closePet}
                    onAdopt={startAdoption}
                />
            )}
        </section>
    );
}
