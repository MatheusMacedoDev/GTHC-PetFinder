import "./index.css";

import type { ChangeEvent, ReactNode } from "react";

type CheckboxProps = {
    checked: boolean;
    onChange: (checked: boolean) => void;
    children: ReactNode;
    className?: string;
};

export default function Checkbox({
    checked,
    onChange,
    children,
    className,
}: CheckboxProps) {
    function handleChange(event: ChangeEvent<HTMLInputElement>) {
        onChange(event.target.checked);
    }

    const classNames = ["app-checkbox", className].filter(Boolean).join(" ");

    return (
        <label className={classNames}>
            <input type="checkbox" checked={checked} onChange={handleChange} />
            <span>{children}</span>
        </label>
    );
}
