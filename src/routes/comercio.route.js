import express from "express";
import { comercioController } from "../controllers/comercio.controller.js";

const router = express.Router();

router.get("/", comercioController);

export default router;
