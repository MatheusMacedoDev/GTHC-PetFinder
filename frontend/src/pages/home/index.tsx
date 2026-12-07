import "./index.css";

import { useCallback, useState } from "react";
import { useNavigate } from "react-router-dom";

import type { Pet } from "../../entities/pet/model";
import { getSession } from "../../entities/user/session";
import AdoptionApplication from "./features/adoption-application/";
import Banner from "./features/banner/";
import Gallery from "./features/gallery/";
import Header from "./features/header/";

export default function Home() {
    const navigate = useNavigate();
    const [adoptionPet, setAdoptionPet] = useState<Pet | null>(null);
    const closeAdoption = useCallback(() => setAdoptionPet(null), []);

    function handleAdopt(pet: Pet) {
        const session = getSession();

        if (!session) {
            navigate("/login");
            return;
        }

        setAdoptionPet(pet);
    }

    return (
        <div className="home-page">
            <Header />
            <Banner />
            <Gallery onAdopt={handleAdopt} />
            {adoptionPet && (
                <AdoptionApplication
                    pet={adoptionPet}
                    onClose={closeAdoption}
                />
            )}
        </div>
    );
}
