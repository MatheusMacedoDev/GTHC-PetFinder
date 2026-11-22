import "./index.css";

import type { ChangeEvent, ReactNode } from "react";

type AuthFieldProps = {
    label: string;
    icon: ReactNode;
    value: string;
    type?: "text" | "email" | "password";
    placeholder?: string;
    hint?: string;
    onChange: (value: string) => void;
};

export default function AuthField({
    label,
    icon,
    value,
    type = "text",
    placeholder,
    onChange,
}: AuthFieldProps) {
    function handleChange(event: ChangeEvent<HTMLInputElement>) {
        onChange(event.target.value);
    }

    return (
        <label className="auth-field">
            <span className="auth-field-label">{label}</span>
            <span className="auth-field-control">
                {icon}
                <input
                    type={type}
                    value={value}
                    placeholder={placeholder}
                    required
                    onChange={handleChange}
                />
            </span>
        </label>
    );
}
