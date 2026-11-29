import React from 'react'

import { useLocation, useNavigate, Link } from "react-router";
import { animalAPI } from '../../../services/api.js'

import AnimalForm from '../admin-add-animal-page/AnimalForm.jsx';
import WarningBanner from "../../components/others/WarningBanner.jsx";
import button_Redirect from '../adoption-page/buttons/Button_Redirect.jsx';
import Button_Redirect from '../adoption-page/buttons/Button_Redirect.jsx';

const Body = ({animalID}) => {

    const navigate = useNavigate();
    const location = useLocation();

    const [animalData, setAnimalData] = React.useState(null);
    const [isAnimalDataLoaded, setIsAnimalDataLoaded] = React.useState(false);

    const [imageError, setImageError] = React.useState(false);

    const [loadError, setLoadError] = React.useState(null);
    const [isBusy, setIsBusy] = React.useState(false);
    const [status, setStatus] = React.useState(
        location.state?.message ? { type: "success", message: location.state.message } : null
    );

    const getAnimalFunc = async({animalID}) => {
        try {
            const response = await animalAPI['getAnimal'](animalID);
            setAnimalData(response);
            setIsAnimalDataLoaded(true);
            console.log(response);
        } catch (error) {
            console.error("Error fetching animal:", error);
            setLoadError(error.message);
        }
    };

    {/* Cargar datos de la mascota */}
    React.useEffect(() => {
        getAnimalFunc({animalID});
    }, [animalID]); // ← Runs once on mount


        {/* Guardar cambios (UPDATE) */}
    const handleUpdate = async(payload) => {
        setIsBusy(true);
        setStatus(null);
        try {
            const response = await animalAPI.updateAnimal(animalID, payload);
            setAnimalData(response);
            setStatus({ type: "success", message: "¡Cambios guardados!" });
        } catch (error) {
            console.error("Error updating animal:", error);
            setStatus({ type: "error", message: `No se pudieron guardar los cambios: ${error.message}` });
        } finally {
            setIsBusy(false);
        }
    };

    {/* Eliminar mascota (DELETE) */}
    const handleDelete = async() => {
        const confirmed = window.confirm(
            `¿Seguro que quieres eliminar a ${animalData.name}? También se borrarán sus fotos y solicitudes de adopción. Esta acción no se puede deshacer.`
        );
        if (!confirmed) return;

        setIsBusy(true);
        setStatus(null);
        try {
            await animalAPI.deleteAnimal(animalID);
            navigate("/admin-mascotas", { replace: true });
        } catch (error) {
            console.error("Error deleting animal:", error);
            setStatus({ type: "error", message: `No se pudo eliminar la mascota: ${error.message}` });
            setIsBusy(false);
        }
    };
  
    return (
        <>
            <div className="flex min-h-full flex-col items-center  w-full bg-bg-beige1 py-3 gap-3 font-assistant">
                <WarningBanner />

                {/* Gestión de los datos de la mascota */}

                <div className="max-w-full">
                <h1 className="text-4xl md:text-6xl text-center text-custom-text-color font-bold font-caveatbrush mb-4 max-w-full">
                    ✏️ Editar mascota: {animalData?.name}
                </h1>
                </div>

                {loadError && (
                    <p role="alert" className="text-red-500 bg-red-50 px-4 py-2 rounded-xl">
                        No se pudo cargar la mascota: {loadError}
                    </p>
                )}

                {!animalData && !loadError && <p className="text-gray-600">Cargando información...</p>}

                {/* Mostrar formulario de edición de la mascota */}

                {animalData && (
                    <>
                        <p className="text-xs text-gray-500 px-4 text-center">
                            Si dejas vacío un campo opcional, se conserva el valor que ya estaba guardado.
                        </p>

                        <AnimalForm
                            initialData={animalData}
                            submitLabel={isBusy ? "Procesando..." : "Guardar cambios"}
                            onSubmit={handleUpdate}
                            isBusy={isBusy}
                        />

                        <Button_Redirect url="/admin-mascotas" label="⬅️ Cancelar" />

                        {status && (
                            <p
                                role="status"
                                className={`px-4 py-2 rounded-xl ${status.type === "success" ? "text-emerald-700 bg-emerald-50" : "text-red-500 bg-red-50"}`}
                            >
                                {status.message}
                            </p>
                        )}

                        <div className="flex flex-wrap justify-center gap-3 pb-4">
                            <Link to={`/perfil/${animalID}`} target="_blank" className="bg-white text-custom-text-color px-4 py-2 rounded shadow hover:bg-gray-100">
                                Ver perfil
                            </Link>
                            <Link to="/admin-mascotas/agregar" target="_blank" className="bg-white text-custom-text-color px-4 py-2 rounded shadow hover:bg-gray-100">
                                Agregar nueva mascota
                            </Link>
                            <button
                                type="button"
                                onClick={handleDelete}
                                disabled={isBusy}
                                className="bg-red-500 text-white px-4 py-2 rounded cursor-pointer hover:bg-red-600 disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                Eliminar mascota
                            </button>
                        </div>
                    </>
                )}

            </div>
        </>
        
    )
}

export default Body;