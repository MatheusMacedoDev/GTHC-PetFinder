import "./index.css";

import { useState, type SubmitEvent } from "react";
import { ArrowRight, Lock, Mail } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

import AuthField from "../../components/AuthField";
import AuthLayout from "../../components/AuthLayout";
import Button from "../../components/Button";
import type { UserRole } from "../../entities/user/model";
import RolePreview from "./components/RolePreview";
import type { LoginFormValues } from "./types";
import { getLoginValidationErrors } from "./validation";

export default function Login() {
    const navigate = useNavigate();
    const [values, setValues] = useState<LoginFormValues>({
        email: "",
        password: "",
    });

    const [previewRole, setPreviewRole] = useState<UserRole>("ADOPTER");
    const validationErrors = getLoginValidationErrors(values);
    const validationMessage = validationErrors[0] ?? null;
    const isValid = validationErrors.length === 0;

    function updateField<Key extends keyof LoginFormValues>(
        key: Key,
        value: LoginFormValues[Key],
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

        navigate(previewRole === "SHELTER" ? "/dashboard" : "/");
    }

    return (
        <AuthLayout variant="login">
            <header className="login-heading">
                <h1>Entrar na sua conta</h1>
                <p>Acesse para adotar ou gerenciar os pets do seu abrigo.</p>
            </header>

            <form className="login-form" noValidate onSubmit={handleSubmit}>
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
                    placeholder="Sua senha"
                    onChange={(password) => updateField("password", password)}
                />

                {validationMessage && (
                    <p className="login-validation">{validationMessage}</p>
                )}

                <Button
                    variant="primary"
                    size="lg"
                    type="submit"
                    fullWidth
                    disabled={!isValid}
                >
                    Entrar
                    <ArrowRight size={16} />
                </Button>
            </form>

            <RolePreview value={previewRole} onChange={setPreviewRole} />

            <p className="login-footer">
                Ainda não tem uma conta? <Link to="/register">Cadastre-se</Link>
            </p>
        </AuthLayout>
    );
}
