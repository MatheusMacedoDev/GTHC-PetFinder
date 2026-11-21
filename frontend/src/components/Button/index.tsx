import "./index.css";

import type { ButtonHTMLAttributes } from "react";

type ButtonVariant = "primary" | "secondary" | "danger";
type ButtonSize = "sm" | "md" | "lg";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
    variant?: ButtonVariant;
    size?: ButtonSize;
    fullWidth?: boolean;
};

export default function Button({
    variant = "primary",
    size = "md",
    fullWidth = false,
    className,
    type = "button",
    children,
    ...props
}: ButtonProps) {
    const classNames = [
        "app-button",
        `app-button-${variant}`,
        `app-button-${size}`,
        fullWidth ? "app-button-full" : "",
        className,
    ];

    return (
        <button
            {...props}
            className={classNames.filter(Boolean).join(" ")}
            type={type}
        >
            {children}
        </button>
    );
}
