import React from 'react'

import WarningBanner from "../others/WarningBanner.jsx";
import Button_Redirect from '../adoption-page/buttons/Button_Redirect.jsx';

import { animalAPI } from '../../../services/api.js'

import { Link } from "react-router";

const Body = () => {

    const [animalData, setAnimalData] = React.useState([]);
    const [isAnimalDataLoaded, setIsAnimalDataLoaded] = React.useState(false);

    const getAnimalsFunc = async() => {
        try {
            const response = await animalAPI['getAllAnimals']();
            console.log(response)
            setAnimalData(response);
            setIsAnimalDataLoaded(true);
            console.log(response)
        } catch (error) {
            console.error("Error fetching animals:", error);
            throw error;
        }
    };

    React.useEffect(() => {
        getAnimalsFunc();
    }, []); // ← Runs once on mount

    const [deletingID, setDeletingID] = React.useState(null);
    const [deleteError, setDeleteError] = React.useState(null);

    {/* Eliminar mascota (DELETE) */}
    const handleDelete = async(animal) => {
        const confirmed = window.confirm(
            `¿Seguro que quieres eliminar a ${animal.name}? También se borrarán sus fotos y solicitudes de adopción. Esta acción no se puede deshacer.`
        );
        if (!confirmed) return;

        setDeletingID(animal.id);
        setDeleteError(null);
        try {
            await animalAPI.deleteAnimal(animal.id);
            /* Quitamos la mascota de la tabla sin recargar la página */
            setAnimalData((prev) => prev.filter((item) => item.id !== animal.id));
        } catch (error) {
            console.error("Error deleting animal:", error);
            setDeleteError(`No se pudo eliminar a ${animal.name}: ${error.message}`);
        } finally {
            setDeletingID(null);
        }
    };

    
 
    return (
        <>
            <div className="flex min-h-full flex-col items-center w-full  bg-bg-beige1 py-3 gap-3 font-assistant flex-1">
                <WarningBanner />

                {/* Cargar información de las mascotas */}

                <div className="max-w-full">
                <h1 className="text-4xl md:text-6xl text-center text-custom-text-color font-bold font-caveatbrush mb-4 max-w-full">
                    🐾 Mis Mascotas 🐾
                </h1>
                </div>

                {/* Tabla con información de mascotas */}

                <div className="flex flex-col w-full max-w-8/9 md:max-w-3/4 gap-4 p-3 mt-4 px-5">
                    <Button_Redirect 
                        className="bg-bg-blue1 max-w-60 text-white py-2 px-4 rounded-md hover:bg-bg-blue2 transition duration-300"
                        label="➕ Agregar Mascota"
                        url="/admin-mascotas/agregar/"
                    />

                    {deleteError && (
                        <p role="alert" className="text-red-500 bg-red-50 px-4 py-2 rounded-xl">
                            {deleteError}
                        </p>
                    )}

                    {isAnimalDataLoaded && animalData.length > 0 ? (
                        <div className="flex flex-col gap-4 m-5 ">
                            <div className="flex flex-row justify-between bg-sky-600 text-white text-xl font-bold py-2 px-4 rounded-md">
                                <span className="w-1/4 text-center">Nombre</span>
                                <span className="w-1/4 text-center">Especie</span>
                                <span className="w-1/4 hidden md:block text-center">Edad</span>
                                <span className="w-1/4 text-center">Acciones</span>
                            </div>
                            {animalData.map((animal) => (
                                <div key={animal.id} className="flex flex-row justify-between bg-white rounded-lg shadow-md p-4 hover:border hover:border-rose-200 hover:border-3">
                                    <span className="w-1/4 text-center font-bold text-xl">{animal.name}</span>
                                    <span className="w-1/4 text-center text-2xl">{animal.species === 'dog' ? '🐶' : animal.species === 'cat' ? '🐱' : ''}</span>
                                    <span className="w-1/4 hidden md:block text-center">
                                    {
                                        animal.age_years === 0 && animal.age_months === 0
                                        ? ''
                                        : animal.age_years === 0
                                            ? `${animal.age_months} ${animal.age_months === 1 ? 'mes' : 'meses'}`
                                            : animal.age_months === 0
                                            ? `${animal.age_years} ${animal.age_years === 1 ? 'año' : 'años'}`
                                            : `${animal.age_years} ${animal.age_years === 1 ? 'año' : 'años'} y ${animal.age_months} ${animal.age_months === 1 ? 'mes' : 'meses'}`
                                    }
                                    
                                    </span>
                                    <span className="w-1/4 flex flex-row items-center justify-evenly text-center">
                                        <Link to={`/admin-mascotas/editar/${animal.id}`}><button title="Editar" className="cursor-pointer text-white py-1 px-3 rounded-md hover:bg-green-200 transition duration-300 mr-2">
                                            ✏️
                                        </button></Link>
                                        <button
                                            type="button"
                                            title="Eliminar"
                                            onClick={() => handleDelete(animal)}
                                            disabled={deletingID !== null}
                                            className="cursor-pointer text-white py-1 px-3 rounded-md hover:bg-red-200 transition duration-300 disabled:opacity-50 disabled:cursor-not-allowed">
                                            ❌
                                        </button>
                                    </span>
                                </div>
                            ))}

                        </div>
                    ) : (
                        <p className="text-gray-700 mb-4 text-2xl font-assistant">
                            Lo sentimos, no tenemos mascotas disponibles para mostrar en este momento. Por favor, inténtalo de nuevo más tarde. 🐶🐱🐾
                        </p>
                    )}

                </div>
                
                


   



            </div>
        </>
        
    )
}

export default Body;