import express from "express";
import {create,getAll, getOne, update,remove,getAllAdminTodos,removeAdminTodo} from "../controllers/todoController.js";
import protect from "../middlewares/authMiddleware.js";
import { createTodoValidation,updateTodoValidation } from "../middlewares/validators.js";
import adminOnly from "../middlewares/adminMiddleware.js";

const router = express.Router();

router.use(protect);

router.post("/",createTodoValidation, create);
router.get("/", getAll);
router.get("/admin/all", adminOnly, getAllAdminTodos);
router.delete("/admin/:id", adminOnly, removeAdminTodo);
router.get("/:id", getOne);
router.put("/:id",updateTodoValidation, update);
router.delete("/:id", remove);


export default router;
