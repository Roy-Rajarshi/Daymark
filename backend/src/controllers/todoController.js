
import {
    addTodo,
    getTodos,
    getTodo,
    editTodo,
    removeTodo,
    getAllTodos,
    removeAnyTodo
} from "../services/todoService.js";

const create = async (req, res) => {
    try {
        const todo = await addTodo(req.user.userId, req.body);

        return res.status(201).json({
            message: "Todo created successfully",
            todo
        });

    } catch (error) {
        return res.status(error.statusCode || 500).json({
            message: error.message
        });
    }
};

const getAll = async (req, res) => {
    try {
        const todos = await getTodos(req.user.userId);

        return res.status(200).json({
            todos
        });

    } catch (error) {
        return res.status(error.statusCode || 500).json({
            message: error.message
        });
    }
};

const getOne = async (req, res) => {
    try {
        const todo = await getTodo(req.params.id, req.user.userId);

        return res.status(200).json({
            todo
        });

    } catch (error) {
        if (error.name === "CastError") {
            return res.status(400).json({
                message: "Invalid Todo ID"
            });
        }

        return res.status(error.statusCode || 500).json({
            message: error.message
        });
    }
};

const update = async (req, res) => {
    try {
        const todo = await editTodo(
            req.params.id,
            req.user.userId,
            req.body
        );

        return res.status(200).json({
            message: "Todo updated successfully",
            todo
        });

    } catch (error) {
        if (error.name === "CastError") {
            return res.status(400).json({
                message: "Invalid Todo ID"
            });
        }

        return res.status(error.statusCode || 500).json({
            message: error.message
        });
    }
};

const remove = async (req, res) => {
    try {
        const todo = await removeTodo(req.params.id, req.user.userId);

        return res.status(200).json({
            message: "Todo deleted successfully",
            todo
        });

    } catch (error) {
        if (error.name === "CastError") {
            return res.status(400).json({
                message: "Invalid Todo ID"
            });
        }

        return res.status(error.statusCode || 500).json({
            message: error.message
        });
    }
};

const getAllAdminTodos =async(req,res)=>{
    try{
        const todos = await getAllTodos();

        return res.status(200).json({
            count:todos.length,
            todos
        });
    }catch(error){
        return res.status(error.statusCode||500).json({
            message: error.message
        });
    }
};

const removeAdminTodo = async (req, res) => {
    try {
        const todo = await removeAnyTodo(req.params.id);

        return res.status(200).json({
            message: "Todo deleted successfully by admin",
            todo
        });

    } catch (error) {
        if (error.name === "CastError") {
            return res.status(400).json({
                message: "Invalid Todo ID"
            });
        }

        return res.status(error.statusCode || 500).json({
            message: error.message
        });
    }
};
export { create, getAll, getOne, update, remove,getAllAdminTodos,removeAdminTodo };
