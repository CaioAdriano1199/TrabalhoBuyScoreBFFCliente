import axios from "axios";

const API_URL = " http://localhost:8081/comercio//top5/setores-principais";

export const topcomercioService = async () => {
    try {
        const response = await axios.get(API_URL);

        return {
            topcomercios: response.data,
        };
    } catch (error) {
        console.error("Erro ao chamar API:", error.message);
        throw {
            status: error.response?.status,
            mensagem: error.response?.data?.mensagem || "Erro na comunicação com a API",
        };
    }
};
