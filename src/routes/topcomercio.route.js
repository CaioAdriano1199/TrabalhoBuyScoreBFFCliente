import express from "express";
import { topcomercioController } from "../controllers/topcomercio.controller.js";

const router = express.Router();

router.get("/", topcomercioController);

export default router;
