import axios from "axios";

const API_URL = "http://localhost:8081/ponto/codigo"; // coloque a URL real da sua API

export const resgatarPontosService = async (codigo) => {
  try {
    const response = await axios.get(`${API_URL}/${codigo}`);

    return {
      pontos: response.data.pontos,
    };
  } catch (error) {
    console.error("Erro ao chamar API:", error.message);
    throw {
      status: error.response?.status,
      mensagem: error.response?.data?.mensagem || "Erro na comunicação com a API",
    };
  }
};
