/* Body of adoption page, contains the main content of the page */
import React from 'react'


import { animalAPI } from '../../../services/api.js'
import Animal_Card from './gallery/Animal_Card.jsx'

import WarningBanner from "../../components/others/WarningBanner.jsx";


const Body = () => {

    const [animalData, setAnimalData] = React.useState([]);
    const [isAnimalDataLoaded, setIsAnimalDataLoaded] = React.useState(false);

    const [filter, setFilter] = React.useState("all");
    const [genderFilter, setGenderFilter] = React.useState("all");
    const [ageFilter, setAgeFilter] = React.useState("all");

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

    const filteredAnimals = animalData.filter((animal) => {
        const matchesSpecies =
            filter === "all" ||
            (filter === "dogs" && animal?.species === "dog") ||
            (filter === "cats" && animal?.species === "cat");

        const matchesGender =
            genderFilter === "all" || animal?.gender === genderFilter;

        const matchesAge =
            ageFilter === "all" || Number(animal?.age_years) === Number(ageFilter);

        return matchesSpecies && matchesGender && matchesAge;
    });
  
    return (
        //filers
        <>
            <div className="flex min-h-full flex-col items-center  w-full bg-bg-beige1 py-3 flex-1">
                <WarningBanner />

                

                <div className="flex justify-center items-start gap-6 my-8 px-4 w-full overflow-x-auto">
                    <div className="flex flex-col items-center shrink-0">
                        
                        <div className="flex justify-center gap-3">
                            <button
                                className={`flex flex-col items-center justify-center w-24 h-24 rounded-full bg-white shadow-md hover:shadow-lg hover:scale-105 transition duration-300 border-2 ${filter === "all" ? "border-teal-400" : "border-transparent hover:border-teal-400"}`}
                                onClick={() => setFilter("all")}
                            >
                                <span className="text-3xl">🐾</span>
                                <span className="text-sm font-medium mt-1">Todos</span>
                            </button>

                            <button
                                className={`flex flex-col items-center justify-center w-24 h-24 rounded-full bg-white shadow-md hover:shadow-lg hover:scale-105 transition duration-300 border-2 ${filter === "dogs" ? "border-teal-400" : "border-transparent hover:border-teal-400"}`}
                                onClick={() => setFilter("dogs")}
                            >
                                <span className="text-3xl">🐶</span>
                                <span className="text-sm font-medium mt-1">Perros</span>
                            </button>

                            <button
                                className={`flex flex-col items-center justify-center w-24 h-24 rounded-full bg-white shadow-md hover:shadow-lg hover:scale-105 transition duration-300 border-2 ${filter === "cats" ? "border-teal-400" : "border-transparent hover:border-teal-400"}`}
                                onClick={() => setFilter("cats")}
                            >
                                <span className="text-3xl">🐱</span>
                                <span className="text-sm font-medium mt-1">Gatos</span>
                            </button>
                        </div>
                    </div>

                    <div className="flex flex-col items-center shrink-0">
                       
                        <div className="flex justify-center gap-3">
                            <button
                                type="button"
                                onClick={() => setGenderFilter("male")}
                                className={`flex flex-col items-center justify-center w-24 h-24 rounded-full bg-white shadow-md hover:shadow-lg hover:scale-105 transition duration-300 border-2 ${genderFilter === "male" ? "border-teal-400" : "border-transparent hover:border-teal-400"}`}
                            >
                                <span className="text-3xl">♂️</span>
                                <span className="text-sm font-medium mt-1">Machos</span>
                            </button>

                            <button
                                type="button"
                                onClick={() => setGenderFilter("female")}
                                className={`flex flex-col items-center justify-center w-24 h-24 rounded-full bg-white shadow-md hover:shadow-lg hover:scale-105 transition duration-300 border-2 ${genderFilter === "female" ? "border-teal-400" : "border-transparent hover:border-teal-400"}`}
                            >
                                <span className="text-3xl">♀️</span>
                                <span className="text-sm font-medium mt-1">Hembras</span>
                            </button>
                        </div>
                    </div>

                    <div className="flex flex-col items-center shrink-0">
                       
                        <input
                            type="number"
                            min="0"
                            max="20"
                            value={ageFilter !== "all" ? ageFilter : ""}
                            onChange={(event) => {
                                const value = event.target.value;
                                setAgeFilter(value === "" ? "all" : value);
                            }}
                            className={`w-24 h-24 rounded-full bg-white shadow-md border-2 transition duration-300 text-center text-2xl font-bold outline-none ${ageFilter !== "all" ? "border-teal-400" : "border-transparent focus:border-teal-400"}`}
                            placeholder="Edad"
                            aria-label="Filtrar por edad en años"
                        />
                    </div>

                    {(genderFilter !== "all" || ageFilter !== "all") && (
                        <div className="flex flex-col items-center shrink-0">
                            <span className="mb-3 text-sm font-semibold text-transparent">Limpiar</span>
                            <button
                                type="button"
                                onClick={() => {
                                    setGenderFilter("all");
                                    setAgeFilter("all");
                                }}
                                className="rounded-full bg-rose-100 w-24 h-24 px-3 font-medium text-rose-700 hover:bg-rose-200 hover:scale-105 transition"
                            >
                                Limpiar
                            </button>
                        </div>
                    )}
                </div>

                {/* Galería de mascotas */}

                
                {isAnimalDataLoaded ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full px-5 ">

                    
                        {filteredAnimals.length > 0 ? (
                            filteredAnimals.map((animal) => (

                           
                            <div key={animal.id} className="shadow-lg w-full overflow-hidden border border-white hover:border-rose-200 hover:border-3 hover:shadow-lg hover:shadow-pink-200 rounded-lg transition duration-300">
                                <Animal_Card
                                    className="w-full overflow-hidden"
                                    imageSrc={animal.cover_photo_url}
                                    altText={animal.name}
                                    name={` ${animal.name} ${animal.species === 'dog' ? '🐶' : animal.species === 'cat' ? '🐱' : ''}`}
                                    gender={`${animal.gender === 'male' ? '♂️ Macho' : '♀️ Hembra'}`}
                                    age={
                                        animal.age_years === 0 && animal.age_months === 0
                                        ? ''
                                        : animal.age_years === 0
                                            ? `🎂 ${animal.age_months} ${animal.age_months === 1 ? 'mes' : 'meses'}`
                                            : animal.age_months === 0
                                            ? `🎂 ${animal.age_years} ${animal.age_years === 1 ? 'año' : 'años'}`
                                            : `🎂 ${animal.age_years} ${animal.age_years === 1 ? 'año' : 'años'} y ${animal.age_months} ${animal.age_months === 1 ? 'mes' : 'meses'}`
                                    }
                                    ID={animal.id}
                                    
                                />
                            </div>
                            ))
                        ) : (
                            <p className="text-gray-700 mb-4 text-2xl font-assistant col-span-3 text-center">
                                No se encontraron mascotas que coincidan con los filtros aplicados. Intenta ajustar los filtros o{" "}
                                <button
                                    onClick={() => {
                                        setGenderFilter("all");
                                        setAgeFilter("all");
                                    }}
                                    className="text-teal-500 hover:underline"
                                >
                                    limpiar los filtros
                                </button>
                                .
                            </p>
                        )}

                    </div>
                ) : (
                    <p className="text-gray-700 mb-4 text-2xl font-assistant">
                        Lo sentimos, no tenemos mascotas disponibles para mostrar en este momento. Por favor, inténtalo de nuevo más tarde. 🐶🐱🐾
                    </p>
                )}


            </div>
        </>
        
    )
}

export default Body;