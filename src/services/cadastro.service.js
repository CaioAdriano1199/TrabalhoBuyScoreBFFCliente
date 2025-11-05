import axios from "axios";

const API_URL = "http://localhost:8081/cliente"; // coloque a URL real da sua API

export const CadastroService = async (payload) => {
  try {
    const response = await axios.post(API_URL, payload);

    // Retorna apenas o que o front precisa
    return {
      token: response.data.token,
    };
  } catch (error) {
    console.error("Erro ao chamar API:", error.message);
    throw {
      status: error.response?.status,
      mensagem: error.response?.data?.mensagem || "Erro na comunicação com a API",
    };
  }
};
