import express from "express";
import { getAllAnimais, getIdAnimais } from "../controllers/animaisControllers.js";

const router = express.Router();

// Rotas para animais
router.get("/", getAllAnimais);
router.get("/:id", getIdAnimais);

export default router;