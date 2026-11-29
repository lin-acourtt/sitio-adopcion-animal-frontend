import axios from 'axios';

const baseURL = import.meta.env.VITE_API_BASE_URL;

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
    throw new Error(errorMessage);
}

export const animalAPI = {

    getAllAnimals: async() => {
        try {
            const response = await axios.get(`${baseURL}/animal/`);
            return response.data;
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
            const response = await axios.post(`${baseURL}/animal/add`, animalData);
            return response.data;
        } catch (error) {
            handleError(error);
        }
    },

    updateAnimal: async(animalID, animalData) => {
        try {
            const response = await axios.put(`${baseURL}/animal/${animalID}`, animalData);
            return response.data;
        } catch (error) {
            handleError(error);
        }
    },

    deleteAnimal: async(animalID) => {
        try {
            const response = await axios.delete(`${baseURL}/animal/${animalID}`);
            return response.data;
        } catch (error) {
            handleError(error);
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
