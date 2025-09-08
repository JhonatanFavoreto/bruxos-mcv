import express from "express";
import { getAllPocoes, getIdPocoes } from "../controllers/pocoesControllers.js";

const router = express.Router();

// Rotas para bruxos
router.get("/", getAllPocoes);
router.get("/:id", getIdPocoes);

export default router;  