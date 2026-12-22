import { useEffect } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

import { fetchMe } from "./features/auth/authSlice";
import ProtectedRoute from "./components/ProtectedRoute";
import DashboardLayout from "./components/DashboardLayout";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import MyTasks from "./pages/MyTasks";
import AdminDashboard from "./pages/AdminDashboard";

const HomeRedirect = () => {
    const { user, status } = useSelector((state) => state.auth);

    if (status === "loading") {
        return (
            <div className="flex min-h-screen items-center justify-center bg-[#F5F2EA] text-[#34483B]">
                Loading Daymark...
            </div>
        );
    }

    if (!user) return <Navigate to="/login" replace />;

    return (
        <Navigate
            to={user.role === "admin" ? "/admin" : "/dashboard"}
            replace
        />
    );
};

const App = () => {
    const dispatch = useDispatch();

    useEffect(() => {
        dispatch(fetchMe());
    }, [dispatch]);

    return (
        <Routes>
            <Route path="/" element={<HomeRedirect />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

            <Route element={<ProtectedRoute />}>
                <Route element={<DashboardLayout />}>
                    <Route path="/dashboard" element={<Dashboard />} />
                    <Route path="/tasks" element={<MyTasks />} />
                </Route>
            </Route>

            <Route element={<ProtectedRoute adminOnly />}>
                <Route element={<DashboardLayout />}>
                    <Route path="/admin" element={<AdminDashboard />} />
                </Route>
            </Route>

            <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
    );
};

export default App;