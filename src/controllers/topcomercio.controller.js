import { topcomercioService } from "../services/topcomercio.service.js";

export const topcomercioController = async (req, res) => {
  try {
    const data = await topcomercioService();
    res.json({ sucesso: true, ...data });
  } catch (error) {
    res.status(error.status || 500).json({
      sucesso: false,
      mensagem: error.mensagem || "Erro interno no BFF",
    });
  }
};
