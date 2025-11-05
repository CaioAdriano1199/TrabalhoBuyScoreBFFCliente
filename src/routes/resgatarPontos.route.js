import express from "express";
import { resgatarPontosController } from "../controllers/resgatarPontos.controller.js";

const router = express.Router();

router.get("/:codigo", resgatarPontosController);

export default router;
