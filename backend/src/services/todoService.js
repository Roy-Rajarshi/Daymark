
import {
    createTodo,
    findTodosByUser,
    findTodoById,
    updateTodo,
    deleteTodo,
    findAllTodos,
    deleteTodoById
} from "../repositories/todoRepository.js";

const addTodo = async (userId, todoData) => {
    const todo = await createTodo({
        ...todoData,
        user: userId
    });

    return todo;
};

const getTodos = async (userId) => {
    return await findTodosByUser(userId);
};

const getTodo = async (todoId, userId) => {
    const todo = await findTodoById(todoId, userId);

    if (!todo) {
        const error = new Error("Todo not found");
        error.statusCode = 404;
        throw error;
    }

    return todo;
};

const editTodo = async (todoId, userId, updateData) => {
    const allowedUpdates = {};

    if (updateData.title !== undefined) {
        allowedUpdates.title = updateData.title;
    }

    if (updateData.description !== undefined) {
        allowedUpdates.description = updateData.description;
    }

    if (updateData.completed !== undefined) {
        allowedUpdates.completed = updateData.completed;
    }

    if (updateData.taskDate !== undefined) {
        allowedUpdates.taskDate = updateData.taskDate;
    }

    if (Object.keys(allowedUpdates).length === 0) {
        const error = new Error("No valid fields provided for update");
        error.statusCode = 400;
        throw error;
    }

    const todo = await updateTodo(todoId, userId, allowedUpdates);

    if (!todo) {
        const error = new Error("Todo not found");
        error.statusCode = 404;
        throw error;
    }

    return todo;
};

const removeTodo = async (todoId, userId) => {
    const todo = await deleteTodo(todoId, userId);

    if (!todo) {
        const error = new Error("Todo not found");
        error.statusCode = 404;
        throw error;
    }

    return todo;
};

const getAllTodos = async () => {
    return await findAllTodos();
};

const removeAnyTodo = async (todoId) => {
    const todo = await deleteTodoById(todoId);

    if (!todo) {
        const error = new Error("Todo not found");
        error.statusCode = 404;
        throw error;
    }

    return todo;
};

export {
    addTodo,
    getTodos,
    getTodo,
    editTodo,
    removeTodo,
    getAllTodos,
    removeAnyTodo
};
