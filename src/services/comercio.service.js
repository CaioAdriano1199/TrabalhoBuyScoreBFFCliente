import axios from "axios";

const API_URL = "http://localhost:8081/comercio/all"; // coloque a URL real da sua API

export const comercioService = async () => {
    try {
        const response = await axios.get(API_URL);

        return {
            comercios: response.data,
        };
    } catch (error) {
        console.error("Erro ao chamar API:", error.message);
        throw {
            status: error.response?.status,
            mensagem: error.response?.data?.mensagem || "Erro na comunicação com a API",
        };
    }
};
