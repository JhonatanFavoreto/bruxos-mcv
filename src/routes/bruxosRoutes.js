import express from "express";
import { getAllBruxos, getIdBruxos } from "../controllers/bruxosControllers.js";

const router = express.Router();

// Rotas para bruxos
router.get("/", getAllBruxos);
router.get("/:id", getIdBruxos);

export default router;  