
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../services/api";

const getError = (error) =>
    error.response?.data?.message || "Something went wrong";

export const registerUser = createAsyncThunk(
    "auth/register",
    async (userData, { rejectWithValue }) => {
        try {
            const response = await api.post("/users/register", userData);
            return response.data;
        } catch (error) {
            return rejectWithValue(getError(error));
        }
    }
);

export const loginUser = createAsyncThunk(
    "auth/login",
    async (credentials, { rejectWithValue }) => {
        try {
            const response = await api.post("/users/login", credentials);
            return response.data.user;
        } catch (error) {
            return rejectWithValue(getError(error));
        }
    }
);

export const fetchMe = createAsyncThunk(
    "auth/me",
    async (_, { rejectWithValue }) => {
        try {
            const response = await api.get("/users/me");
            return response.data.user;
        } catch (error) {
            return rejectWithValue(getError(error));
        }
    }
);

export const logoutUser = createAsyncThunk(
    "auth/logout",
    async (_, { rejectWithValue }) => {
        try {
            await api.post("/users/logout");
        } catch (error) {
            return rejectWithValue(getError(error));
        }
    }
);

const authSlice = createSlice({
    name: "auth",
    initialState: {
        user: null,
        status: "loading",
        error: null
    },
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(loginUser.fulfilled, (state, action) => {
                state.user = action.payload;
                state.status = "ready";
                state.error = null;
            })
            .addCase(loginUser.rejected, (state, action) => {
                state.error = action.payload;
            })
            .addCase(fetchMe.fulfilled, (state, action) => {
                state.user = action.payload;
                state.status = "ready";
            })
            .addCase(fetchMe.rejected, (state) => {
                state.user = null;
                state.status = "ready";
            })
            .addCase(logoutUser.fulfilled, (state) => {
                state.user = null;
                state.status = "ready";
            })
            .addCase(logoutUser.rejected, (state) => {
                state.user = null;
                state.status = "ready";
            });
    }
});

export default authSlice.reducer;
