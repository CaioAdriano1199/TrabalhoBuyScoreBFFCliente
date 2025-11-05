import express from "express";
import { cadastroController } from "../controllers/cadastro.controller.js";

const router = express.Router();

router.post("/", cadastroController);

export default router;
