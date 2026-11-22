import "./index.css";

import { useEffect, useRef, type MouseEvent, type ReactNode } from "react";

type ModalSize = "sm" | "md";

type ModalProps = {
    children: ReactNode;
    onClose: () => void;
    className?: string;
    size?: ModalSize;
};

export default function Modal({
    children,
    onClose,
    className,
    size = "md",
}: ModalProps) {
    const dialogRef = useRef<HTMLDivElement>(null);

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

    function handleBackdropMouseDown(event: MouseEvent<HTMLDivElement>) {
        if (event.target === event.currentTarget) onClose();
    }

    const modalClassName = [
        "app-modal",
        `app-modal-${size}`,
        className,
    ]
        .filter(Boolean)
        .join(" ");

    return (
        <div
            className="app-modal-backdrop"
            onMouseDown={handleBackdropMouseDown}
        >
            <div
                className={modalClassName}
                ref={dialogRef}
                role="dialog"
                tabIndex={-1}
            >
                {children}
            </div>
        </div>
    );
}
