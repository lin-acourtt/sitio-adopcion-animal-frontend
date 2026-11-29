import React from 'react'

import { Navigate, Outlet, useLocation } from "react-router";

import { authAPI } from '../../../services/api.js'
import { getToken, clearToken } from '../../../services/session.js'

/* Envuelve las rutas de administrador: solo las muestra si la sesión es válida */
const ProtectedRoute = () => {

    const location = useLocation();

    /* "checking" | "allowed" | "denied" | "error" */
    const [sessionStatus, setSessionStatus] = React.useState(getToken() ? "checking" : "denied");

    React.useEffect(() => {
        if (!getToken()) return;

        /* El backend confirma que el token es real y no ha vencido */
        const checkSession = async() => {
            try {
                await authAPI.getCurrentAdmin();
                setSessionStatus("allowed");
            } catch (error) {
                console.error("Error checking session:", error);
                if (error.status === 401) {
                    clearToken();
                    setSessionStatus("denied");
                } else {
                    setSessionStatus("error");
                }
            }
        };
        checkSession();
    }, []);

    /* Sin token (nunca inició sesión o la cerró) */
    if (sessionStatus === "denied" || !getToken()) {
        return <Navigate to="/login" replace state={{ from: location.pathname }} />;
    }

    if (sessionStatus === "checking") {
        return <p className="p-6 text-center font-assistant">Verificando sesión...</p>;
    }

    if (sessionStatus === "error") {
        return (
            <p role="alert" className="p-6 text-center font-assistant text-red-500">
                No se pudo verificar la sesión. Revisa tu conexión y recarga la página.
            </p>
        );
    }

    return <Outlet />;
}

export default ProtectedRoute;
