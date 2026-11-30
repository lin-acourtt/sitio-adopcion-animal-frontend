import axios from 'axios';

import { getToken, clearToken } from './session.js';

const baseURL = import.meta.env.VITE_API_BASE_URL;

/* Encabezado con el token, necesario en las peticiones protegidas */
const authConfig = () => ({
    headers: { Authorization: `Bearer ${getToken()}` },
});

const handleError = (error) => {
    // Si no hubo respuesta (servidor caído, CORS, etc.) error.response no existe
    const data = error.response?.data;
    // En los errores de validación (422) FastAPI devuelve "detail" como un arreglo
    const detail = Array.isArray(data?.detail)
        ? data.detail.map((item) => `${item.loc?.at(-1)}: ${item.msg}`).join(" | ")
        : data?.detail;
    const errorMessage = detail ||
                         data?.error ||
                         error.message ||
                         "Ha ocurrido un error en el consumo de la API";
    const apiError = new Error(errorMessage);
    apiError.status = error.response?.status;
    throw apiError;
}

/* Errores de peticiones protegidas: si el token ya no sirve (401), volver al login */
const handleProtectedError = (error) => {
    if (error.response?.status === 401) {
        clearToken();
        window.location.assign("/login");
    }
    handleError(error);
}

export const authAPI = {

    login: async(username, password) => {
        try {
            const response = await axios.post(`${baseURL}/admin/login`, { username, password });
            return response.data;
        } catch (error) {
            handleError(error);
        }
    },

    getCurrentAdmin: async() => {
        try {
            const response = await axios.get(`${baseURL}/admin/me`, authConfig());
            return response.data;
        } catch (error) {
            handleError(error);
        }
    },
};

export const animalAPI = {

    getAllAnimals: async() => {
        try {
            const response = await axios.get(`${baseURL}/animal/`);
            //condicional por si el endpoint devuelve un array directamente o un objeto con la propiedad results
            if (Array.isArray(response.data)) {
                return response.data;
            }

            if (Array.isArray(response.data?.results)) {
                return response.data.results;
            }

            return [];
        } catch (error) {
            handleError(error);
        }
    },

    getAnimal: async(animalID) => {
        try {
            const response = await axios.get(`${baseURL}/animal/${animalID}/`);
            return response.data;
        } catch (error) {
            handleError(error);
        };
    },

    createAnimal: async(animalData) => {
        try {
            const response = await axios.post(`${baseURL}/animal/add`, animalData, authConfig());
            return response.data;
        } catch (error) {
            handleProtectedError(error);
        }
    },

    updateAnimal: async(animalID, animalData) => {
        try {
            const response = await axios.put(`${baseURL}/animal/${animalID}`, animalData, authConfig());
            return response.data;
        } catch (error) {
            handleProtectedError(error);
        }
    },

    deleteAnimal: async(animalID) => {
        try {
            const response = await axios.delete(`${baseURL}/animal/${animalID}`, authConfig());
            return response.data;
        } catch (error) {
            handleProtectedError(error);
        }
    },
};

export const adoptionAPI = {

    submitAdoptionRequest: async(formData) => {
        try {
            const response = await axios.post(`${baseURL}/adoption-request/add/`, formData);
            return response.data;
        } catch (error) {
            handleError(error);
        }
    },
};
