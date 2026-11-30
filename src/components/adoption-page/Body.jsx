/* Body of adoption page, contains the main content of the page */
import React from 'react';

import { animalAPI } from '../../../services/api.js';
import Animal_Card from './gallery/Animal_Card.jsx';
import WarningBanner from "../../components/others/WarningBanner.jsx";

const Body = () => {
    const [animalData, setAnimalData] = React.useState([]);
    const [isAnimalDataLoaded, setIsAnimalDataLoaded] = React.useState(false);
    const [filter, setFilter] = React.useState("all");

    const getAnimalsFunc = async () => {
        try {
            const response = await animalAPI['getAllAnimals']();
            console.log(response);
            setAnimalData(response);
            setIsAnimalDataLoaded(true);
            console.log(response);
        } catch (error) {
            console.error("Error fetching animals:", error);
            throw error;
        }
    };

    React.useEffect(() => {
        getAnimalsFunc();
    }, []); // ← Runs once on mount

    const filteredAnimals = animalData.filter((animal) => {
        if (filter === "all") return true;
        if (filter === "dogs") return animal?.species === "dog";
        if (filter === "cats") return animal?.species === "cat";
        return true;
    });

    const filterLabels = {
        all: "Todos",
        dogs: "Perros",
        cats: "Gatos",
    };

    return (
        <>
            <div className="flex min-h-full flex-col items-center w-full bg-bg-beige1 py-3 flex-1">
                <WarningBanner />

                {/* Filtro */}
                <div className="flex justify-center gap-6 my-8">
                    <button
                        className={`flex flex-col items-center justify-center w-24 h-24 rounded-full bg-white shadow-md hover:shadow-lg hover:scale-105 transition duration-300 border-2 ${filter === "all" ? "border-teal-500 ring-2 ring-teal-200" : "border-transparent hover:border-teal-400"}`}
                        onClick={() => setFilter("all")}
                    >
                        <span className="text-3xl">🐾</span>
                        <span className="text-sm font-medium mt-1">Todos</span>
                    </button>

                    <button
                        className={`flex flex-col items-center justify-center w-24 h-24 rounded-full bg-white shadow-md hover:shadow-lg hover:scale-105 transition duration-300 border-2 ${filter === "dogs" ? "border-teal-500 ring-2 ring-teal-200" : "border-transparent hover:border-teal-400"}`}
                        onClick={() => setFilter("dogs")}
                    >
                        <span className="text-3xl">🐶</span>
                        <span className="text-sm font-medium mt-1">Perros</span>
                    </button>

                    <button
                        className={`flex flex-col items-center justify-center w-24 h-24 rounded-full bg-white shadow-md hover:shadow-lg hover:scale-105 transition duration-300 border-2 ${filter === "cats" ? "border-teal-500 ring-2 ring-teal-200" : "border-transparent hover:border-teal-400"}`}
                        onClick={() => setFilter("cats")}
                    >
                        <span className="text-3xl">🐱</span>
                        <span className="text-sm font-medium mt-1">Gatos</span>
                    </button>
                </div>

                {/* Galería de mascotas */}
                {isAnimalDataLoaded ? (
                    <>
                        <p className="text-sm text-gray-700 mb-4 px-5 w-full text-center font-medium">
                            Mostrando {filteredAnimals.length} {filteredAnimals.length === 1 ? "mascota" : "mascotas"} en la categoría: {filterLabels[filter]}
                        </p>

                        {filteredAnimals.length > 0 ? (
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full px-5">
                                {filteredAnimals.map((animal) => (
                                    <Animal_Card
                                        key={animal.id || animal._id || animal.ID}
                                        imageSrc={animal.imageSrc}
                                        altText={animal.altText}
                                        name={animal.name}
                                        gender={animal.gender}
                                        age={animal.age}
                                        ID={animal.id || animal._id || animal.ID}
                                        status={animal.estado || animal.status || "Disponible"}
                                    />
                                ))}
                            </div>
                        ) : (
                            <p className="text-gray-600 my-8">
                                No hay mascotas disponibles en esta categoría.
                            </p>
                        )}
                    </>
                ) : (
                    <p className="text-gray-600 my-8">Cargando mascotas...</p>
                )}
            </div>
        </>
    );
};

export default Body;
