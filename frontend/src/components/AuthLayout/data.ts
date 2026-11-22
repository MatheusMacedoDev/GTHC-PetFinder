export type AuthLayoutVariant = "login" | "register";

type AuthLayoutContent = {
    eyebrow: string;
    title: string;
    description: string;
};

export const authLayoutContent: Record<AuthLayoutVariant, AuthLayoutContent> = {
    login: {
        eyebrow: "BEM-VINDO DE VOLTA",
        title: "Seu próximo encontro pode começar aqui.",
        description:
            "Entre para acompanhar suas adoções ou gerenciar os pets do seu abrigo.",
    },
    register: {
        eyebrow: "FAÇA PARTE",
        title: "Todo final feliz começa com um cadastro.",
        description:
            "Crie sua conta para adotar ou para ajudar mais pets a encontrarem um lar.",
    },
};
