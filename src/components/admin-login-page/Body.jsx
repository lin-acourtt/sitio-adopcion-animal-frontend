import React from 'react'

import { useNavigate, useLocation } from "react-router";

import WarningBanner from "../others/WarningBanner.jsx";
import TextEntry from './TextEntry.jsx';

import { authAPI } from '../../../services/api.js'
import { saveToken } from '../../../services/session.js'

const Body = () => {

    const navigate = useNavigate();
    const location = useLocation();

    const [username, setUsername] = React.useState("");
    const [password, setPassword] = React.useState("");
    const [errorMessage, setErrorMessage] = React.useState(null);
    const [isBusy, setIsBusy] = React.useState(false);

    const handleLogin = async(e) => {
        e.preventDefault(); // Evita que el formulario recargue la página

        if (!username.trim() || !password) {
            setErrorMessage("Escribe tu usuario y contraseña.");
            return;
        }

        setIsBusy(true);
        setErrorMessage(null);
        try {
            const response = await authAPI.login(username.trim(), password);
            saveToken(response.access_token);
            /* Volver a la página que intentaba visitar, o al panel */
            navigate(location.state?.from || "/admin-mascotas", { replace: true });
        } catch (error) {
            console.error("Error logging in:", error);
            /* 401: datos incorrectos. 422: datos que no cumplen la longitud mínima */
            setErrorMessage(
                error.status === 401 || error.status === 422
                    ? "Usuario o contraseña incorrectos."
                    : "No se pudo iniciar sesión. Inténtalo de nuevo más tarde."
            );
            setIsBusy(false);
        }
    };

    return (
        <>
            <div className="flex min-h-full flex-col items-center  w-full  bg-bg-beige1 py-3 gap-3 font-assistant flex-1">
                <WarningBanner />

                {/* Inicio de sesión para administradores */}

                <div className=" text-custom-text-color max-w-3/7 md:max-w-2/10">
                <h1 className="text-xl text-center font-bold font-assistant mb-4 max-w-full">
                    Iniciar sesión
                </h1>

                <form onSubmit={handleLogin} className="caret-auto">
                    <TextEntry
                        placeholder="Usuario"
                        autoComplete="username"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                    />
                    <TextEntry
                        placeholder="Contraseña"
                        type="password"
                        autoComplete="current-password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />

                    <div className="flex flex-col items-center gap-2 mt-4">
                        {errorMessage && (
                            <p role="alert" className="text-sm text-red-500 bg-red-50 px-3 py-2 rounded-xl text-center">
                                {errorMessage}
                            </p>
                        )}

                        <button
                            type="submit"
                            disabled={isBusy}
                            className="bg-teal-400 cursor-pointer text-custom-text-color px-4 py-2 rounded hover:bg-pink-primary hover:text-white hover:font-bold transition duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {isBusy ? "Ingresando..." : "Iniciar sesión"}
                        </button>

                        <p className="text-sm text-gray-500 mt-2 text-center">
                            ¿Olvidaste tu contraseña? Contacta a un administrador para restablecerla.
                        </p>
                    </div>
                </form>

                </div>

            </div>
        </>
    )
}

export default Body;
