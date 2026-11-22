import "./index.css";

import type { UserRole } from "../../../../entities/user/model";

const roleOptions: { role: UserRole; label: string }[] = [
    { role: "ADOPTER", label: "Adotante" },
    { role: "SHELTER", label: "Abrigo" },
];

type RolePreviewProps = {
    value: UserRole;
    onChange: (role: UserRole) => void;
};

export default function RolePreview({ value, onChange }: RolePreviewProps) {
    return (
        <div className="login-role-preview">
            <div>
                <span>Prévia temporária</span>
                <p>
                    Escolha o perfil para testar o redirecionamento até a
                    integração com a API.
                </p>
            </div>
            <div className="login-role-preview-options">
                {roleOptions.map(({ role, label }) => (
                    <button
                        className={`login-role-preview-option${role === value ? " is-active" : ""}`}
                        type="button"
                        key={role}
                        onClick={() => onChange(role)}
                    >
                        {label}
                    </button>
                ))}
            </div>
        </div>
    );
}
