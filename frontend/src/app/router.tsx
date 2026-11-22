import { createBrowserRouter } from "react-router-dom";

import Dashboard from "../pages/dashboard";
import Home from "../pages/home";
import Login from "../pages/login";
import Register from "../pages/register";
import { GuestRoute, RequireRole } from "./guards";

export const router = createBrowserRouter([
    {
        path: "/",
        element: <Home />,
    },
    {
        path: "/login",
        element: (
            <GuestRoute>
                <Login />
            </GuestRoute>
        ),
    },
    {
        path: "/register",
        element: (
            <GuestRoute>
                <Register />
            </GuestRoute>
        ),
    },
    {
        path: "/dashboard",
        element: (
            <RequireRole role="SHELTER">
                <Dashboard />
            </RequireRole>
        ),
    },
]);
