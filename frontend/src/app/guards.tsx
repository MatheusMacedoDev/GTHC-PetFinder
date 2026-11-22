import type { ReactNode } from "react";
import { Navigate } from "react-router-dom";

import { getLandingPath, type UserRole } from "../entities/user/model";
import { getSession } from "../entities/user/session";

type RouteGuardProps = {
    children: ReactNode;
};

type RequireRoleProps = RouteGuardProps & {
    role: UserRole;
};

export function GuestRoute({ children }: RouteGuardProps) {
    const session = getSession();

    if (session) {
        return <Navigate to={getLandingPath(session.user.role)} replace />;
    }

    return children;
}

export function RequireRole({ role, children }: RequireRoleProps) {
    const session = getSession();

    if (!session) {
        return <Navigate to="/login" replace />;
    }

    if (session.user.role !== role) {
        return <Navigate to={getLandingPath(session.user.role)} replace />;
    }

    return children;
}
