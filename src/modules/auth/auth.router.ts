import Router from "express";
import { authController } from "./auth.controller";
const router = Router();

// POST /api/v1/auth/register
router.post("/auth/register", authController.authRegister);
// GET /api/v1/auth/register
router.get("/auth/register", authController.authRegisterGet);

export const authRoute = router;
