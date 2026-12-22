import Todo from "../models/todo.js";

const createTodo = async(todoData)=>{
    return await Todo.create(todoData);
};
const findTodosByUser = async(userId)=>{
    return await Todo.find({user:userId});
};
const findTodoById = async(todoId,userId)=>{
    return await Todo.findOne({
        _id:todoId,
        user:userId
    });
};
const updateTodo = async(todoId,userId,updateData)=>{
    return await Todo.findOneAndUpdate(
        {
            _id: todoId,
            user:userId
        },
        updateData,
        {
            new:true,
            runValidators:true
        }
    );
};

const deleteTodo = async(todoId,userId)=>{
    return await Todo.findOneAndDelete(
        {
            _id: todoId,
            user: userId
        });
};

const findAllTodos = async () => {
    return await Todo.find().populate("user", "name email");
};

const deleteTodosByUser = async (userId) => {
    return await Todo.deleteMany({ user: userId });
};

const deleteTodoById = async (todoId) => {
    return await Todo.findByIdAndDelete(todoId);
};

export{
    createTodo,findTodosByUser,findTodoById,updateTodo,deleteTodo,findAllTodos,deleteTodosByUser,deleteTodoById
};