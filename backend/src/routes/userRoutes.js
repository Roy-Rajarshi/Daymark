import express from "express";
import { register,login,refresh,logout,getAll,removeUser,me } from "../controllers/userController.js";
import { registerValidation,loginValidation } from "../middlewares/validators.js";
import protect from "../middlewares/authMiddleware.js";
import adminOnly from "../middlewares/adminMiddleware.js";

const router = express.Router();

router.post("/register",registerValidation,register);
router.post("/login",loginValidation,login);
router.post("/refresh",refresh);
router.post("/logout",logout);
router.get("/me", protect, me);
router.get("/all-users", protect, adminOnly, getAll);
router.delete("/:id", protect, adminOnly, removeUser);
export default router;