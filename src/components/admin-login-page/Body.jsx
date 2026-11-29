import React from 'react'

import WarningBanner from "../others/WarningBanner.jsx";
import TextEntry from './TextEntry.jsx';
import Button_Redirect from '../adoption-page/buttons/Button_Redirect.jsx';

const Body = () => {

 
    return (
        <>
            <div className="flex min-h-full flex-col items-center  w-full  bg-bg-beige1 py-3 gap-3 font-assistant flex-1">
                <WarningBanner />

                {/* Inicio de sesión para administradores */}

                <div className=" text-custom-text-color max-w-3/7 md:max-w-2/10">
                <h1 className="text-xl text-center font-bold font-assistant mb-4 max-w-full">
                    Iniciar sesión
                </h1>

                <TextEntry placeholder="Usuario" />
                <TextEntry placeholder="Contraseña" />

                <div className="flex flex-col items-center gap-2 mt-4">
                <Button_Redirect label="Iniciar sesión" url="/admin-mascotas" />

                <p className="text-sm text-gray-500 mt-2 text-center">
                    ¿Olvidaste tu contraseña? Contacta a un administrador para restablecerla.
                </p>
                </div>

                </div>



            </div>
        </>
        
    )
}

export default Body;