import "./index.css";

import type { ReactNode } from "react";

type DashboardPanelProps = {
    title: string;
    description: string;
    action?: ReactNode;
    className?: string;
    children: ReactNode;
};

export default function DashboardPanel({
    title,
    description,
    action,
    className,
    children,
}: DashboardPanelProps) {
    const panelClassName = className
        ? `dashboard-panel ${className}`
        : "dashboard-panel";

    return (
        <section className={panelClassName}>
            <div className="dashboard-panel-heading">
                <div>
                    <h2>{title}</h2>
                    <p>{description}</p>
                </div>
                {action}
            </div>
            {children}
        </section>
    );
}
