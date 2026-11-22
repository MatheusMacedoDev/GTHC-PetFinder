import "./index.css";

import { useState, type SubmitEvent } from "react";
import { ArrowRight, House, Lock, Mail, User } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

import AuthField from "../../components/AuthField";
import AuthLayout from "../../components/AuthLayout";
import Button from "../../components/Button";
import type { UserRole } from "../../entities/user/model";
import RoleSelector from "./components/RoleSelector";
import { initialRegisterValues } from "./data";
import type { RegisterFormValues } from "./types";
import { getRegisterValidationErrors } from "./validation";

export default function Register() {
    const navigate = useNavigate();
    const [values, setValues] = useState(initialRegisterValues);
    const validationErrors = getRegisterValidationErrors(values);
    const validationMessage = validationErrors[0] ?? null;
    const isValid = validationErrors.length === 0;

    function updateField<Key extends keyof RegisterFormValues>(
        key: Key,
        value: RegisterFormValues[Key],
    ) {
        setValues((current) => {
            const next = { ...current };
            next[key] = value;
            return next;
        });
    }

    function handleRoleChange(role: UserRole) {
        setValues((current) => ({
            ...current,
            role,
            shelterName: role === "ADOPTER" ? "" : current.shelterName,
        }));
    }

    function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
        event.preventDefault();

        if (!isValid) return;

        navigate("/login");
    }

    return (
        <AuthLayout variant="register">
            <header className="register-heading">
                <h1>Crie sua conta</h1>
                <p>Escolha como você quer fazer parte do PetFinder.</p>
            </header>

            <form className="register-form" noValidate onSubmit={handleSubmit}>
                <RoleSelector value={values.role} onChange={handleRoleChange} />

                {values.role === "SHELTER" ? (
                    <>
                        <AuthField
                            label="Nome do responsável"
                            icon={<User size={15} strokeWidth={1.6} />}
                            value={values.name}
                            placeholder="Como devemos chamar você?"
                            onChange={(name) => updateField("name", name)}
                        />
                        <AuthField
                            label="Nome do abrigo"
                            icon={<House size={15} strokeWidth={1.6} />}
                            value={values.shelterName}
                            placeholder="Nome do seu abrigo ou ONG"
                            onChange={(shelterName) =>
                                updateField("shelterName", shelterName)
                            }
                        />
                    </>
                ) : (
                    <AuthField
                        label="Nome completo"
                        icon={<User size={15} strokeWidth={1.6} />}
                        value={values.name}
                        placeholder="Seu nome e sobrenome"
                        onChange={(name) => updateField("name", name)}
                    />
                )}

                <AuthField
                    label="E-mail"
                    icon={<Mail size={15} strokeWidth={1.6} />}
                    type="email"
                    value={values.email}
                    placeholder="Seu e-mail"
                    onChange={(email) => updateField("email", email)}
                />

                <AuthField
                    label="Senha"
                    icon={<Lock size={15} strokeWidth={1.6} />}
                    type="password"
                    value={values.password}
                    placeholder="Crie uma senha"
                    onChange={(password) => updateField("password", password)}
                />

                <AuthField
                    label="Confirmar senha"
                    icon={<Lock size={15} strokeWidth={1.6} />}
                    type="password"
                    value={values.confirmPassword}
                    placeholder="Repita a senha"
                    onChange={(confirmPassword) =>
                        updateField("confirmPassword", confirmPassword)
                    }
                />

                {validationMessage && (
                    <p className="register-validation">{validationMessage}</p>
                )}

                <Button
                    variant="primary"
                    size="lg"
                    type="submit"
                    fullWidth
                    disabled={!isValid}
                >
                    Criar conta
                    <ArrowRight size={16} />
                </Button>
            </form>

            <p className="register-footer">
                Já tem uma conta? <Link to="/login">Entrar</Link>
            </p>
        </AuthLayout>
    );
}
