import "./index.css";

import { useState, type SubmitEvent } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";

import Button from "../../../../../../components/Button";
import { createAdoptionRequest } from "../../../../../../entities/adoption/api";
import {
    getSession,
    saveSession,
} from "../../../../../../entities/user/session";
import { applicationStages, initialApplicationValues } from "../../data";
import type { ApplicationFormValues } from "../../types";
import HomeRoutineStage from "./stages/HomeRoutineStage";
import PersonalDataStage from "./stages/PersonalDataStage";
import ReviewStage from "./stages/ReviewStage";
import { getValidationErrors } from "./validation";

type ApplicationFormProps = {
    currentStage: number;
    petId: number;
    onBack: () => void;
    onNext: () => void;
    onSubmit: () => void;
};

function getInitialValues(): ApplicationFormValues {
    const session = getSession();
    const adopter = session?.user.adopter;

    return {
        ...initialApplicationValues,
        name: session?.user.name ?? "",
        email: session?.user.email ?? "",
        phone: adopter?.phoneNumber ?? "",
        residence:
            adopter?.housingType === "APARTMENT" ? "apartamento" : "casa",
        household:
            adopter?.peopleLivingWithYou ??
            initialApplicationValues.household,
        timeAway:
            adopter?.timeOutOfHome ?? initialApplicationValues.timeAway,
        experience: adopter?.petExperience ?? "",
    };
}

export default function ApplicationForm({
    currentStage,
    petId,
    onBack,
    onNext,
    onSubmit,
}: ApplicationFormProps) {
    const [values, setValues] =
        useState<ApplicationFormValues>(getInitialValues);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitError, setSubmitError] = useState<string | null>(null);
    const isLastStage = currentStage === applicationStages.length;
    const validationErrors = getValidationErrors(currentStage, values);
    const validationMessage = validationErrors[0] ?? null;
    const errorMessage = submitError ?? validationMessage;
    const isCurrentStageValid = validationErrors.length === 0;

    function updateField<Key extends keyof ApplicationFormValues>(
        key: Key,
        value: ApplicationFormValues[Key],
    ) {
        setSubmitError(null);
        setValues((current) => {
            const next = { ...current };
            next[key] = value;
            return next;
        });
    }

    function handleBack() {
        setSubmitError(null);
        onBack();
    }

    function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
        event.preventDefault();
    }

    function handlePrimaryAction() {
        if (!isCurrentStageValid || isSubmitting) return;

        if (isLastStage) {
            void submitApplication();
            return;
        }

        onNext();
    }

    async function submitApplication() {
        setIsSubmitting(true);
        setSubmitError(null);

        try {
            await createAdoptionRequest({
                petId,
                name: values.name.trim(),
                email: values.email.trim(),
                phone: values.phone.trim(),
                housingType:
                    values.residence === "casa" ? "HOUSE" : "APARTMENT",
                peopleLivingWithYou: values.household,
                timeOutOfHome: values.timeAway,
                petExperience: values.experience.trim(),
                motivation: values.motivation.trim(),
                allInAgreement: values.agreement,
            });

            const session = getSession();

            if (session) {
                saveSession({
                    ...session,
                    user: {
                        ...session.user,
                        name: values.name.trim(),
                        email: values.email.trim().toLowerCase(),
                        adopter: {
                            phoneNumber: values.phone.trim(),
                            housingType:
                                values.residence === "casa"
                                    ? "HOUSE"
                                    : "APARTMENT",
                            peopleLivingWithYou: values.household,
                            timeOutOfHome: values.timeAway,
                            petExperience: values.experience.trim(),
                        },
                    },
                });
            }

            onSubmit();
        } catch (error) {
            setSubmitError(
                error instanceof Error
                    ? error.message
                    : "Erro ao enviar a solicitação de adoção.",
            );
        } finally {
            setIsSubmitting(false);
        }
    }

    function renderStage() {
        if (currentStage === 1) {
            return (
                <PersonalDataStage values={values} updateField={updateField} />
            );
        }

        if (currentStage === 2) {
            return (
                <HomeRoutineStage
                    values={values}
                    updateField={updateField}
                    onEditPersonalData={onBack}
                />
            );
        }

        return <ReviewStage values={values} />;
    }

    return (
        <form className="adoption-application-form" onSubmit={handleSubmit}>
            {renderStage()}

            {errorMessage && (
                <p
                    className="adoption-application-validation"
                    id="adoption-application-validation"
                    role="status"
                >
                    {errorMessage}
                </p>
            )}

            <div className="adoption-application-footer">
                {currentStage > 1 && (
                    <Button
                        variant="secondary"
                        size="md"
                        disabled={isSubmitting}
                        onClick={handleBack}
                    >
                        <ArrowLeft size={14} />
                        Voltar
                    </Button>
                )}
                <Button
                    variant="primary"
                    size="md"
                    disabled={!isCurrentStageValid || isSubmitting}
                    onClick={handlePrimaryAction}
                >
                    {isSubmitting
                        ? "Enviando..."
                        : isLastStage
                          ? "Enviar"
                          : "Continuar"}
                    <ArrowRight size={14} />
                </Button>
            </div>
        </form>
    );
}
