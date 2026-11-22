import { Heart, House } from "lucide-react";

import type { RegisterFormValues, RoleOption } from "./types";

export const roleOptions: RoleOption[] = [
    {
        role: "ADOPTER",
        title: "Quero adotar",
        description: "Encontrar meu novo melhor amigo.",
        icon: Heart,
    },
    {
        role: "SHELTER",
        title: "Sou um abrigo",
        description: "Divulgar pets e gerenciar adoções.",
        icon: House,
    },
];

export const initialRegisterValues: RegisterFormValues = {
    role: "ADOPTER",
    name: "",
    shelterName: "",
    email: "",
    password: "",
    confirmPassword: "",
};
