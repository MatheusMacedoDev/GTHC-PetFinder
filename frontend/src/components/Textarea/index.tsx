import "./index.css";

import type { ChangeEvent, TextareaHTMLAttributes } from "react";

type TextareaProps = Omit<
    TextareaHTMLAttributes<HTMLTextAreaElement>,
    "onChange"
> & {
    onChange: (value: string) => void;
};

export default function Textarea({
    onChange,
    className,
    ...props
}: TextareaProps) {
    function handleChange(event: ChangeEvent<HTMLTextAreaElement>) {
        onChange(event.target.value);
    }

    const classNames = ["app-textarea", className].filter(Boolean).join(" ");

    return (
        <textarea
            {...props}
            className={classNames}
            onChange={handleChange}
        />
    );
}
