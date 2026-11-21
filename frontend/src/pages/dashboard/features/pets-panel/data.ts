import NinaImage from "../../../../assets/resources/painel-pet-01.webp";
import BentoImage from "../../../../assets/resources/painel-pet-02.webp";
import LolaImage from "../../../../assets/resources/painel-pet-03.webp";
import TheoImage from "../../../../assets/resources/painel-pet-04.webp";
import MayaImage from "../../../../assets/resources/painel-pet-05.webp";
import FredImage from "../../../../assets/resources/painel-pet-06.webp";
import type { DashboardPet } from "./types";

export const pets: DashboardPet[] = [
    {
        id: 1,
        name: "Nina",
        species: "DOG",
        birthDate: "2024-05-10",
        animalSize: "MEDIUM",
        description:
            "Nina chegou ao abrigo tímida, mas logo mostrou seu lado doce e companheiro. Ama passeios tranquilos, cafuné atrás da orelha e cochilos perto de quem gosta.",
        photoUrls: [NinaImage],
        status: "AVAILABLE",
        sex: "FEMALE",
        breed: "Vira-lata",
        petCity: "Vila Mariana",
        petState: "SP",
    },
    {
        id: 2,
        name: "Bento",
        species: "CAT",
        birthDate: "2026-03-15",
        animalSize: "SMALL",
        description:
            "Bento é um filhote curioso que adora explorar cada cantinho da casa. Depois de brincar, procura um colo quentinho para descansar.",
        photoUrls: [BentoImage],
        status: "IN_PROGRESS",
        sex: "MALE",
        breed: "Gato SRD",
        petCity: "Pinheiros",
        petState: "SP",
    },
    {
        id: 3,
        name: "Lola",
        species: "DOG",
        birthDate: "2022-08-20",
        animalSize: "MEDIUM",
        description:
            "Lola é uma beagle alegre e companheira que adora passeios e novos cheiros. É muito gentil com pessoas e outros cães.",
        photoUrls: [LolaImage],
        status: "AVAILABLE",
        sex: "FEMALE",
        breed: "Beagle",
        petCity: "Moema",
        petState: "SP",
    },
    {
        id: 4,
        name: "Theo",
        species: "CAT",
        birthDate: "2025-07-01",
        animalSize: "SMALL",
        description:
            "Theo é um gato tranquilo e afetuoso que gosta de observar o movimento pela janela. Ele se adapta bem a novos ambientes e adora receber carinho.",
        photoUrls: [TheoImage],
        status: "ADOPTED",
        sex: "MALE",
        breed: "Gato SRD",
        petCity: "Perdizes",
        petState: "SP",
    },
    {
        id: 5,
        name: "Maya",
        species: "DOG",
        birthDate: "2023-03-12",
        animalSize: "MEDIUM",
        description:
            "Maya é uma cadela dócil que gosta de companhia e passeios tranquilos. Procura uma família paciente para compartilhar o dia a dia.",
        photoUrls: [MayaImage],
        status: "AVAILABLE",
        sex: "FEMALE",
        breed: "Vira-lata",
        petCity: "Butantã",
        petState: "SP",
    },
    {
        id: 6,
        name: "Fred",
        species: "CAT",
        birthDate: "2021-06-05",
        animalSize: "SMALL",
        description:
            "Fred é um gato reservado no começo, mas muito afetuoso depois que ganha confiança. Gosta de lugares altos e ambientes tranquilos.",
        photoUrls: [FredImage],
        status: "IN_PROGRESS",
        sex: "MALE",
        breed: "Gato SRD",
        petCity: "Santana",
        petState: "SP",
    },
];
