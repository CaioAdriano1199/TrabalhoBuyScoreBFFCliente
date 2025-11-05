import express from "express";
import cors from "cors";
import cadastroRoutes from "./routes/cadastro.route.js";
import loginRoutes from "./routes/login.routes.js";
import resgatarPontosRoutes from "./routes/resgatarPontos.route.js";
import comercioRoutes from "./routes/comercio.route.js";
import topcomercioRoutes from "./routes/topcomercio.route.js";

const app = express();
app.use(express.json());
app.use(cors());

app.use("/cadastro", cadastroRoutes);
app.use("/login", loginRoutes);
app.use("/resgatar-pontos", resgatarPontosRoutes);
app.use("/comercios", comercioRoutes);
app.use("/topcomercios", topcomercioRoutes);

const PORT = 2000;
app.listen(PORT, () => {
  console.log(`BFF rodando na porta ${PORT}`);
});
