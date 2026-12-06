import Router from "express";
import { authController } from "./auth.controller";
const router = Router();

// POST /api/v1/auth/register
router.post("/auth/register", authController.authRegister);
// GET /api/v1/auth/register
router.get("/auth/register", authController.authRegisterGet);
// POST /api/v1/auth/login
router.post("/auth/login",authController.authLogin)
export const authRoute = router;
