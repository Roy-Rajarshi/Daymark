import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../services/api";

const getError = (error) =>
    error.response?.data?.message || "Something went wrong";

export const fetchTodos = createAsyncThunk(
    "todos/fetch",
    async (_, { rejectWithValue }) => {
        try {
            const response = await api.get("/todos");
            return response.data.todos;
        } catch (error) {
            return rejectWithValue(getError(error));
        }
    }
);

export const createTodo = createAsyncThunk(
    "todos/create",
    async (todoData, { rejectWithValue }) => {
        try {
            const response = await api.post("/todos", todoData);
            return response.data.todo;
        } catch (error) {
            return rejectWithValue(getError(error));
        }
    }
);

export const updateTodo = createAsyncThunk(
    "todos/update",
    async ({ id, data }, { rejectWithValue }) => {
        try {
            const response = await api.put(`/todos/${id}`, data);
            return response.data.todo;
        } catch (error) {
            return rejectWithValue(getError(error));
        }
    }
);

export const deleteTodo = createAsyncThunk(
    "todos/delete",
    async (id, { rejectWithValue }) => {
        try {
            await api.delete(`/todos/${id}`);
            return id;
        } catch (error) {
            return rejectWithValue(getError(error));
        }
    }
);

export const fetchAdminTodos = createAsyncThunk(
    "todos/adminFetch",
    async (_, { rejectWithValue }) => {
        try {
            const response = await api.get("/todos/admin/all");
            return response.data.todos;
        } catch (error) {
            return rejectWithValue(getError(error));
        }
    }
);

export const deleteAdminTodo = createAsyncThunk(
    "todos/adminDelete",
    async (id, { rejectWithValue }) => {
        try {
            await api.delete(`/todos/admin/${id}`);
            return id;
        } catch (error) {
            return rejectWithValue(getError(error));
        }
    }
);

export const fetchUsers = createAsyncThunk(
    "todos/fetchUsers",
    async (_, { rejectWithValue }) => {
        try {
            const response = await api.get("/users/all-users");
            return response.data.users;
        } catch (error) {
            return rejectWithValue(getError(error));
        }
    }
);

export const deleteUser = createAsyncThunk(
    "todos/deleteUser",
    async (id, { rejectWithValue }) => {
        try {
            await api.delete(`/users/${id}`);
            return id;
        } catch (error) {
            return rejectWithValue(getError(error));
        }
    }
);

const todoSlice = createSlice({
    name: "todos",

    initialState: {
        todos: [],
        adminTodos: [],
        users: [],
        error: null
    },

    reducers: {
        clearTodoError: (state) => {
            state.error = null;
        }
    },

    extraReducers: (builder) => {
        builder
            .addCase(fetchTodos.fulfilled, (state, action) => {
                state.todos = action.payload;
                state.error = null;
            })

            .addCase(createTodo.fulfilled, (state, action) => {
                state.todos.unshift(action.payload);
                state.error = null;
            })

            .addCase(updateTodo.fulfilled, (state, action) => {
                const updatedTodo = action.payload;

                const index = state.todos.findIndex(
                    (todo) => todo._id === updatedTodo._id
                );

                if (index !== -1) {
                    state.todos[index] = updatedTodo;
                }

                state.error = null;
            })

            .addCase(deleteTodo.fulfilled, (state, action) => {
                state.todos = state.todos.filter(
                    (todo) => todo._id !== action.payload
                );
                state.error = null;
            })

            .addCase(fetchAdminTodos.fulfilled, (state, action) => {
                state.adminTodos = action.payload;
                state.error = null;
            })

            .addCase(deleteAdminTodo.fulfilled, (state, action) => {
                state.adminTodos = state.adminTodos.filter(
                    (todo) => todo._id !== action.payload
                );
                state.error = null;
            })

            .addCase(fetchUsers.fulfilled, (state, action) => {
                state.users = action.payload;
                state.error = null;
            })

            .addCase(deleteUser.fulfilled, (state, action) => {
                state.users = state.users.filter(
                    (user) => user._id !== action.payload
                );
                state.error = null;
            })

            .addMatcher(
                (action) => action.type.endsWith("/rejected"),
                (state, action) => {
                    state.error =
                        action.payload || "Something went wrong";
                }
            );
    }
});

export const { clearTodoError } = todoSlice.actions;

export default todoSlice.reducer;