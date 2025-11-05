import { comercioService } from "../services/comercio.service.js";

export const comercioController = async (req, res) => {
  try {
    const data = await comercioService();
    res.json({ sucesso: true, ...data });
  } catch (error) {
    res.status(error.status || 500).json({
      sucesso: false,
      mensagem: error.mensagem || "Erro interno no BFF",
    });
  }
};
