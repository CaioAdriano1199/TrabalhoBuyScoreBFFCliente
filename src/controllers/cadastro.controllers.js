import { CadastroService } from "../services/cadastro.service.js";

export const cadastroController = async (req, res) => {
    const {
        perfilUsuario,
        nome,
        email,
        senha,
        fotoUsuario,
        cep,
        logradouro,
        complemento,
        bairro,
        cidade,
        numero,
        uf
    } = req.body;

    if (!perfilUsuario ||
        !nome ||
        !email ||
        !senha ||
        !fotoUsuario ||
        !cep ||
        !logradouro ||
        !complemento ||
        !bairro ||
        !cidade ||
        numero === undefined ||
        numero === null ||
        !uf
    ) {
        return res.status(400).json({
            sucesso: false,
            mensagem: "Todos os campos são obrigatórios"
        });
    }

    try {
        const data = await CadastroService(perfilUsuario, nome, email, senha, fotoUsuario, cep, logradouro, complemento, bairro, cidade, numero, uf);
        res.json({ sucesso: true, ...data });
    } catch (error) {
        res.status(error.status || 500).json({
            sucesso: false,
            mensagem: error.mensagem || "Erro interno no BFF",
        });
    }
};
