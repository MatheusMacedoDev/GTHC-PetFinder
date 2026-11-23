import "./index.css";

import { useEffect, useRef, useState } from "react";

import {
    BadgeCheck,
    CalendarDays,
    CheckCircle2,
    HandHeart,
    Heart,
    House,
    Images,
    MapPin,
    Mars,
    PawPrint,
    Ruler,
    ShieldCheck,
    Venus,
    X,
} from "lucide-react";

import Button from "../../../../components/Button";
import { petStatusMeta } from "../../../../entities/pet/presentation";
import type { Pet } from "../../../../entities/pet/model";

type PetDetailsProps = {
    pet: Pet;
    onClose: () => void;
    onAdopt: (pet: Pet) => void;
};

export default function PetDetails({
    pet,
    onClose,
    onAdopt,
}: PetDetailsProps) {
    const [photoIndex, setPhotoIndex] = useState(0);
    const dialogRef = useRef<HTMLElement>(null);

    useEffect(() => {
        const previousOverflow = document.body.style.overflow;
        const previousFocus = document.activeElement as HTMLElement | null;

        document.body.style.overflow = "hidden";
        dialogRef.current?.focus();

        function handleKeyDown(event: KeyboardEvent) {
            if (event.key === "Escape") {
                onClose();
                return;
            }

            if (event.key !== "Tab") return;

            const focusableElements = Array.from(
                dialogRef.current?.querySelectorAll<HTMLElement>(
                    "a[href], button, input, select, textarea, [tabindex]:not([tabindex='-1'])",
                ) ?? [],
            ).filter((element) => !element.hasAttribute("disabled"));

            if (focusableElements.length === 0) return;

            const first = focusableElements[0];
            const last = focusableElements[focusableElements.length - 1];

            if (
                event.shiftKey &&
                (document.activeElement === first ||
                    document.activeElement === dialogRef.current)
            ) {
                event.preventDefault();
                last.focus();
            } else if (!event.shiftKey && document.activeElement === last) {
                event.preventDefault();
                first.focus();
            }
        }

        window.addEventListener("keydown", handleKeyDown);

        return () => {
            document.body.style.overflow = previousOverflow;
            window.removeEventListener("keydown", handleKeyDown);
            previousFocus?.focus();
        };
    }, [onClose]);

    return (
        <div
            className="pet-modal-backdrop"
            onMouseDown={(event) => {
                if (event.target === event.currentTarget) onClose();
            }}
        >
            <section
                ref={dialogRef}
                className="pet-details-modal"
                role="dialog"
                tabIndex={-1}
            >
                <div className="pet-details-gallery">
                    <div className="pet-main-photo">
                        <img src={pet.gallery[photoIndex]} />
                        <span className="photo-counter">
                            <Images size={13} />
                            {photoIndex + 1} / {pet.gallery.length}
                        </span>
                    </div>
                    <div className="pet-thumbnails">
                        {pet.gallery.map((photo, index) => (
                            <button
                                className={
                                    index === photoIndex ? "is-selected" : ""
                                }
                                type="button"
                                key={photo}
                                onClick={() => setPhotoIndex(index)}
                            >
                                <img src={photo} alt="" />
                            </button>
                        ))}
                    </div>
                    <div className="shelter-card">
                        <House size={19} />
                        <div>
                            <strong>{pet.shelter}</strong>
                            <span>
                                {pet.shelterVerified
                                    ? "Abrigo verificado"
                                    : "Abrigo não verificado"}{" "}
                                · responde em até 1 dia
                            </span>
                        </div>
                        {pet.shelterVerified && <BadgeCheck size={17} />}
                    </div>
                </div>

                <div className="pet-details-content">
                    <div className="pet-details-header">
                        <div className="pet-name-row">
                            <h2 id="pet-details-title">{pet.name}</h2>
                            <span
                                className={`available-badge ${petStatusMeta[pet.status].tone}`}
                            >
                                {petStatusMeta[pet.status].label}
                            </span>
                        </div>
                        <div className="pet-modal-actions">
                            <button type="button">
                                <Heart size={18} />
                            </button>
                            <button type="button" onClick={onClose}>
                                <X size={18} />
                            </button>
                        </div>
                    </div>
                    <p className="pet-details-location">
                        <MapPin size={13} />
                        {pet.location}
                    </p>

                    <div className="pet-metadata">
                        <span className="metadata-age">
                            <CalendarDays size={12} />
                            {pet.age}
                        </span>
                        <span>
                            <Ruler size={12} />
                            Porte {pet.size}
                        </span>
                        <span className="metadata-sex">
                            {pet.sex === "Fêmea" ? (
                                <Venus size={12} />
                            ) : (
                                <Mars size={12} />
                            )}
                            {pet.sex}
                        </span>
                        <span>
                            <PawPrint size={12} />
                            {pet.breed}
                        </span>
                    </div>

                    <section className="pet-profile-section">
                        <h3>Sobre mim</h3>
                        <p className="pet-description">{pet.description}</p>
                    </section>

                    {pet.health.length > 0 && (
                        <section className="pet-profile-section">
                            <h3>Saúde e cuidados</h3>
                            <div className="health-tags">
                                {pet.health.map((item, index) => (
                                    <span key={item}>
                                        {index === 0 ? (
                                            <ShieldCheck size={12} />
                                        ) : (
                                            <CheckCircle2 size={12} />
                                        )}
                                        {item}
                                    </span>
                                ))}
                            </div>
                        </section>
                    )}

                    <div className="adoption-section">
                        <p>
                            <HandHeart size={16} />A adoção é responsável e
                            inclui uma conversa com o abrigo.
                        </p>
                        {pet.status === "ADOPTED" ? (
                            <p className="pet-adopted-note">
                                Este pet já encontrou uma família.
                            </p>
                        ) : (
                            <Button
                                variant="primary"
                                size="md"
                                fullWidth
                                onClick={() => onAdopt(pet)}
                            >
                                <Heart size={15} />
                                Quero Adotar
                            </Button>
                        )}
                    </div>
                </div>
            </section>
        </div>
    );
}
