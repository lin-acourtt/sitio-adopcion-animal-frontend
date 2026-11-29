import React from 'react'

import WarningBanner from "../others/WarningBanner.jsx";
import Button_Redirect from '../adoption-page/buttons/Button_Redirect.jsx';
import AnimalForm from '../admin-add-animal-page/AnimalForm.jsx';
import { animalAPI } from '../../../services/api.js'
import { useNavigate } from "react-router";
import { Link } from "react-router";

const Body = () => {

    const navigate = useNavigate();

    const [isBusy, setIsBusy] = React.useState(false);
    const [errorMessage, setErrorMessage] = React.useState(null);

    {/* Crear mascota (CREATE) */}
    const handleCreate = async(payload) => {
        setIsBusy(true);
        setErrorMessage(null);
        try {
            const response = await animalAPI.createAnimal(payload);
            /* Pasamos a la edición de la mascota recién creada, así no se crea dos veces */
            navigate(`/admin-mascotas`, {
                state: { message: `¡${response.name} se agregó correctamente!` },
            });
        } catch (error) {
            console.error("Error creating animal:", error);
            setErrorMessage(`No se pudo agregar la mascota: ${error.message}`);
            setIsBusy(false);
        }
    };
 
    return (
        <>
            <div className="flex min-h-full flex-col items-center w-full  bg-bg-beige1 py-3 gap-3 font-assistant flex-1">
                <WarningBanner />

                {/* Cargar información de las mascotas */}

                <div className="max-w-full">
                <h1 className="text-4xl md:text-6xl text-center text-custom-text-color font-bold font-caveatbrush mb-4 max-w-full">
                    🐾 Nueva Mascota 🐾
                </h1>
                </div>

                <AnimalForm
                    isNew
                    submitLabel={isBusy ? "Guardando..." : "Agregar mascota"}
                    onSubmit={handleCreate}
                    isBusy={isBusy}
                />

                {errorMessage && (
                    <p role="alert" className="text-red-500 bg-red-50 px-4 py-2 rounded-xl mb-4">
                        {errorMessage}
                    </p>
                )}

                <Button_Redirect  url="/admin-mascotas" label="⬅️ Atrás" />
                

            </div>
        </>
        
    )
}

export default Body;