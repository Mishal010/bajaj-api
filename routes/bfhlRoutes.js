import { Router } from "express";
import { bfhlController } from "../controllers/bfhlController.js";
const router = Router();

router.post("/", bfhlController);

export default router;
