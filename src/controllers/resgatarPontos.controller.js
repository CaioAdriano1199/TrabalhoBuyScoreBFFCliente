import { resgatarPontosService } from "../services/resgatarPontos.service.js";

export const resgatarPontosController = async (req, res) => {
  const { codigo } = req.params;

  if (!codigo) {
    return res.status(400).json({ sucesso: false, mensagem: "Necessario inserir um codigo" });
  }

  try {
    const data = await resgatarPontosService(codigo);
    res.json({ sucesso: true, ...data });
  } catch (error) {
    res.status(error.status || 500).json({
      sucesso: false,
      mensagem: error.mensagem || "Erro interno no BFF",
    });
  }
};
