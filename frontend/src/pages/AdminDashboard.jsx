
import { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
    fetchUsers,
    fetchAdminTodos,
    deleteUser,
    deleteAdminTodo
} from "../features/todos/todoSlice";

const AdminDashboard = () => {
    const dispatch = useDispatch();

    const { users, adminTodos } = useSelector(
        (state) => state.todos
    );

    const [activeTab, setActiveTab] = useState("users");
    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(true);
    const [actionLoading, setActionLoading] = useState(false);
    const [pageError, setPageError] = useState("");
    const [confirmDelete, setConfirmDelete] = useState(null);
    const [selectedUser, setSelectedUser] = useState(null);

    useEffect(() => {
        const loadAdminData = async () => {
            setLoading(true);
            setPageError("");

            try {
                await Promise.all([
                    dispatch(fetchUsers()).unwrap(),
                    dispatch(fetchAdminTodos()).unwrap()
                ]);
            } catch (err) {
                setPageError(
                    typeof err === "string"
                        ? err
                        : "Unable to load admin data."
                );
            } finally {
                setLoading(false);
            }
        };

        loadAdminData();
    }, [dispatch]);

    const completedTodos = adminTodos.filter(
        (todo) => todo.completed
    ).length;

    const pendingTodos = adminTodos.length - completedTodos;

    // Users search: matches only at the beginning of a field.
    const filteredUsers = useMemo(() => {
        const query = search.trim().toLowerCase();

        return users.filter((user) =>
            [
                user.name || "",
                user.email || "",
                user.role || ""
            ].some((value) =>
                value.toLowerCase().startsWith(query)
            )
        );
    }, [users, search]);

    // All Tasks search: retains the original search behaviour.
    const filteredTodos = useMemo(() => {
        const query = search.toLowerCase();

        return adminTodos.filter((todo) =>
            `${todo.title} ${todo.description || ""} ${todo.user?.name || ""} ${todo.user?.email || ""}`
                .toLowerCase()
                .includes(query)
        );
    }, [adminTodos, search]);

    // Find all tasks belonging to the selected user.
    const selectedUserTodos = useMemo(() => {
        if (!selectedUser) return [];

        return adminTodos.filter((todo) => {
            const ownerId = todo.user?._id || todo.user;

            return String(ownerId) === String(selectedUser._id);
        });
    }, [adminTodos, selectedUser]);

    const selectedCompletedTodos = selectedUserTodos.filter(
        (todo) => todo.completed
    ).length;

    const selectedPendingTodos =
        selectedUserTodos.length - selectedCompletedTodos;

    const formatDate = (date) => {
        if (!date) return "Not available";

        return new Date(date).toLocaleDateString("en-IN", {
            day: "numeric",
            month: "long",
            year: "numeric",
            timeZone: "UTC"
        });
    };

    const handleConfirmDelete = async () => {
        if (!confirmDelete || actionLoading) return;

        setActionLoading(true);
        setPageError("");

        try {
            if (confirmDelete.type === "user") {
                await dispatch(deleteUser(confirmDelete.id)).unwrap();

                if (
                    selectedUser &&
                    selectedUser._id === confirmDelete.id
                ) {
                    setSelectedUser(null);
                }
            } else {
                await dispatch(deleteAdminTodo(confirmDelete.id)).unwrap();
            }

            setConfirmDelete(null);
        } catch (err) {
            setPageError(
                typeof err === "string"
                    ? err
                    : "Unable to complete deletion."
            );
        } finally {
            setActionLoading(false);
        }
    };

    const tabs = [
        { id: "users", label: "Users", count: users.length },
        { id: "tasks", label: "All Tasks", count: adminTodos.length }
    ];

    return (
        <div className="space-y-8">

            {/* Page heading */}
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                    <p className="mb-2 text-sm font-semibold uppercase tracking-[0.16em] text-[#7185a8]">
                        Administration
                    </p>

                    <h1 className="text-3xl font-semibold tracking-tight text-[#17243b]">
                        Admin Overview
                    </h1>

                    <p className="mt-2 text-sm text-slate-500">
                        Manage users and monitor activity across Daymark.
                    </p>
                </div>

                <div className="flex w-fit items-center gap-2 rounded-full border border-[#dce4f0] bg-white px-4 py-2 text-sm font-medium text-[#526f9f]">
                    <span className="h-2 w-2 rounded-full bg-emerald-500" />
                    Administrator
                </div>
            </div>

            {/* Error message */}
            {pageError && (
                <div className="rounded-xl border border-red-100 bg-red-50 px-4 py-3 text-sm text-red-600">
                    {pageError}
                </div>
            )}

            {/* Statistics */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">

                <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm">
                    <div className="flex items-center justify-between">
                        <p className="text-sm font-medium text-slate-500">
                            Total Users
                        </p>
                        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#edf1f8] text-lg text-[#526f9f]">
                            ♙
                        </span>
                    </div>
                    <p className="mt-5 text-3xl font-semibold text-[#17243b]">
                        {loading ? "—" : users.length}
                    </p>
                    <p className="mt-2 text-xs text-slate-400">
                        Registered accounts
                    </p>
                </div>

                <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm">
                    <div className="flex items-center justify-between">
                        <p className="text-sm font-medium text-slate-500">
                            Total Tasks
                        </p>
                        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#f0effb] text-lg text-[#8176b8]">
                            ▤
                        </span>
                    </div>
                    <p className="mt-5 text-3xl font-semibold text-[#17243b]">
                        {loading ? "—" : adminTodos.length}
                    </p>
                    <p className="mt-2 text-xs text-slate-400">
                        Tasks across all accounts
                    </p>
                </div>

                <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm">
                    <div className="flex items-center justify-between">
                        <p className="text-sm font-medium text-slate-500">
                            Completed Tasks
                        </p>
                        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#eaf5ef] text-lg text-emerald-700">
                            ✓
                        </span>
                    </div>
                    <p className="mt-5 text-3xl font-semibold text-[#17243b]">
                        {loading ? "—" : completedTodos}
                    </p>
                    <p className="mt-2 text-xs text-slate-400">
                        Successfully completed
                    </p>
                </div>

                <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm">
                    <div className="flex items-center justify-between">
                        <p className="text-sm font-medium text-slate-500">
                            Pending Tasks
                        </p>
                        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#fff5e8] text-lg text-amber-700">
                            ◷
                        </span>
                    </div>
                    <p className="mt-5 text-3xl font-semibold text-[#17243b]">
                        {loading ? "—" : pendingTodos}
                    </p>
                    <p className="mt-2 text-xs text-slate-400">
                        Still in progress
                    </p>
                </div>
            </div>

            {/* Management section */}
            <section className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm">

                <div className="border-b border-slate-100 p-5 sm:p-6">
                    <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
                        <div>
                            <h2 className="text-xl font-semibold text-[#17243b]">
                                Workspace Management
                            </h2>
                            <p className="mt-1 text-sm text-slate-500">
                                View and manage registered accounts and tasks.
                            </p>
                        </div>

                        <div className="flex flex-wrap gap-2">
                            {tabs.map((tab) => (
                                <button
                                    key={tab.id}
                                    onClick={() => {
                                        setActiveTab(tab.id);
                                        setSearch("");
                                        setSelectedUser(null);
                                    }}
                                    className={`rounded-xl px-4 py-2.5 text-sm font-medium transition ${
                                        activeTab === tab.id
                                            ? "bg-[#17243b] text-white"
                                            : "bg-[#f3f5f8] text-slate-600 hover:bg-[#e9edf3]"
                                    }`}
                                >
                                    {tab.label}
                                    <span className={`ml-2 text-xs ${
                                        activeTab === tab.id
                                            ? "text-slate-300"
                                            : "text-slate-400"
                                    }`}>
                                        {tab.count}
                                    </span>
                                </button>
                            ))}
                        </div>
                    </div>

                    {!selectedUser && (
                        <div className="relative mt-5">
                            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
                                ⌕
                            </span>

                            <input
                                type="text"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                placeholder={
                                    activeTab === "users"
                                        ? "Search by name, email or role..."
                                        : "Search tasks or task owners..."
                                }
                                className="w-full rounded-xl border border-slate-200 bg-[#fafbfc] py-3 pl-11 pr-4 text-sm outline-none transition focus:border-[#718bb8] focus:ring-4 focus:ring-[#718bb8]/10"
                            />
                        </div>
                    )}
                </div>

                {/* Individual user details */}
                {activeTab === "users" && selectedUser && (
                    <div className="p-5 sm:p-6 space-y-6">

                        <button
                            onClick={() => setSelectedUser(null)}
                            className="flex items-center gap-2 text-sm font-semibold text-[#526f9f] transition hover:text-[#17243b]"
                        >
                            <span>←</span>
                            Back to Users
                        </button>

                        {/* User profile */}
                        <div className="rounded-2xl border border-slate-200 bg-[#fafbfc] p-5 sm:p-6">
                            <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-[#edf1f8] text-2xl font-semibold text-[#526f9f]">
                                    {selectedUser.name?.charAt(0).toUpperCase()}
                                </div>

                                <div>
                                    <h3 className="text-xl font-semibold text-[#17243b]">
                                        {selectedUser.name}
                                    </h3>
                                    <p className="mt-1 text-sm text-slate-500">
                                        {selectedUser.email}
                                    </p>
                                    <span className={`mt-3 inline-block rounded-full px-3 py-1 text-xs font-medium ${
                                        selectedUser.role === "admin"
                                            ? "bg-[#edf1f8] text-[#526f9f]"
                                            : "bg-[#f1f3f5] text-slate-600"
                                    }`}>
                                        {selectedUser.role || "user"}
                                    </span>
                                </div>
                            </div>

                            <div className="mt-6 border-t border-slate-200 pt-4">
                                <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
                                    Account created
                                </p>
                                <p className="mt-1 text-sm font-medium text-[#26344b]">
                                    {formatDate(selectedUser.createdAt)}
                                </p>
                            </div>
                        </div>

                        {/* Individual task statistics */}
                        <div>
                            <h3 className="mb-4 text-lg font-semibold text-[#17243b]">
                                Task Overview
                            </h3>

                            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                                <div className="rounded-xl border border-slate-200 p-5">
                                    <p className="text-sm text-slate-500">
                                        Total Tasks
                                    </p>
                                    <p className="mt-3 text-2xl font-semibold text-[#17243b]">
                                        {selectedUserTodos.length}
                                    </p>
                                </div>

                                <div className="rounded-xl border border-slate-200 p-5">
                                    <p className="text-sm text-slate-500">
                                        Completed
                                    </p>
                                    <p className="mt-3 text-2xl font-semibold text-emerald-700">
                                        {selectedCompletedTodos}
                                    </p>
                                </div>

                                <div className="rounded-xl border border-slate-200 p-5">
                                    <p className="text-sm text-slate-500">
                                        Pending
                                    </p>
                                    <p className="mt-3 text-2xl font-semibold text-amber-700">
                                        {selectedPendingTodos}
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Individual user's tasks */}
                        <div>
                            <div className="mb-4">
                                <h3 className="text-lg font-semibold text-[#17243b]">
                                    Tasks
                                </h3>
                                <p className="mt-1 text-sm text-slate-500">
                                    All tasks created by {selectedUser.name}.
                                </p>
                            </div>

                            {selectedUserTodos.length === 0 ? (
                                <div className="rounded-xl border border-dashed border-slate-200 px-5 py-12 text-center">
                                    <p className="text-sm font-medium text-slate-600">
                                        No tasks found for this user.
                                    </p>
                                    <p className="mt-1 text-xs text-slate-400">
                                        Their tasks will appear here when they create them.
                                    </p>
                                </div>
                            ) : (
                                <div className="overflow-x-auto rounded-xl border border-slate-200">
                                    <table className="w-full min-w-[650px] text-left">
                                        <thead className="bg-[#fafbfc] text-xs uppercase tracking-wider text-slate-500">
                                            <tr>
                                                <th className="px-5 py-4 font-semibold">Task</th>
                                                <th className="px-5 py-4 font-semibold">Planned Date</th>
                                                <th className="px-5 py-4 font-semibold">Status</th>
                                                <th className="px-5 py-4 text-right font-semibold">Action</th>
                                            </tr>
                                        </thead>

                                        <tbody className="divide-y divide-slate-100">
                                            {selectedUserTodos.map((todo) => (
                                                <tr key={todo._id} className="transition hover:bg-[#fafbfc]">
                                                    <td className="px-5 py-4">
                                                        <p className="text-sm font-medium text-[#26344b]">
                                                            {todo.title}
                                                        </p>
                                                        <p className="mt-1 max-w-xs truncate text-xs text-slate-400">
                                                            {todo.description || "No description"}
                                                        </p>
                                                    </td>

                                                    <td className="px-5 py-4 text-sm text-slate-500">
                                                        {todo.taskDate
                                                            ? formatDate(todo.taskDate)
                                                            : "Not scheduled"}
                                                    </td>

                                                    <td className="px-5 py-4">
                                                        <span className={`rounded-full px-3 py-1 text-xs font-medium ${
                                                            todo.completed
                                                                ? "bg-[#eaf5ef] text-emerald-700"
                                                                : "bg-[#fff5e8] text-amber-700"
                                                        }`}>
                                                            {todo.completed ? "Completed" : "Pending"}
                                                        </span>
                                                    </td>

                                                    <td className="px-5 py-4 text-right">
                                                        <button
                                                            onClick={() =>
                                                                setConfirmDelete({
                                                                    type: "task",
                                                                    id: todo._id,
                                                                    name: todo.title
                                                                })
                                                            }
                                                            className="rounded-lg border border-red-100 px-3 py-2 text-xs font-semibold text-red-600 transition hover:bg-red-50"
                                                        >
                                                            Delete
                                                        </button>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            )}
                        </div>
                    </div>
                )}

                {/* Users table */}
                {activeTab === "users" && !selectedUser && (
                    <div className="overflow-x-auto">
                        <table className="w-full min-w-[650px] text-left">
                            <thead className="bg-[#fafbfc] text-xs uppercase tracking-wider text-slate-500">
                                <tr>
                                    <th className="px-6 py-4 font-semibold">User</th>
                                    <th className="px-6 py-4 font-semibold">Email</th>
                                    <th className="px-6 py-4 font-semibold">Role</th>
                                    <th className="px-6 py-4 text-right font-semibold">Action</th>
                                </tr>
                            </thead>

                            <tbody className="divide-y divide-slate-100">
                                {loading ? (
                                    <tr>
                                        <td colSpan="4" className="px-6 py-12 text-center text-sm text-slate-400">
                                            Loading users...
                                        </td>
                                    </tr>
                                ) : filteredUsers.length === 0 ? (
                                    <tr>
                                        <td colSpan="4" className="px-6 py-12 text-center text-sm text-slate-400">
                                            No users found.
                                        </td>
                                    </tr>
                                ) : (
                                    filteredUsers.map((user) => (
                                        <tr key={user._id} className="transition hover:bg-[#fafbfc]">
                                            <td className="px-6 py-4">
                                                <div className="flex items-center gap-3">
                                                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#edf1f8] text-sm font-semibold text-[#526f9f]">
                                                        {user.name?.charAt(0).toUpperCase()}
                                                    </div>

                                                    <button
                                                        onClick={() => setSelectedUser(user)}
                                                        className="text-left text-sm font-medium text-[#26344b] underline-offset-4 transition hover:text-[#526f9f] hover:underline"
                                                        title={`View ${user.name}'s details`}
                                                    >
                                                        {user.name}
                                                    </button>
                                                </div>
                                            </td>

                                            <td className="px-6 py-4 text-sm text-slate-500">
                                                {user.email}
                                            </td>

                                            <td className="px-6 py-4">
                                                <span className={`rounded-full px-3 py-1 text-xs font-medium ${
                                                    user.role === "admin"
                                                        ? "bg-[#edf1f8] text-[#526f9f]"
                                                        : "bg-[#f1f3f5] text-slate-600"
                                                }`}>
                                                    {user.role || "user"}
                                                </span>
                                            </td>

                                            <td className="px-6 py-4 text-right">
                                                <button
                                                    onClick={() =>
                                                        setConfirmDelete({
                                                            type: "user",
                                                            id: user._id,
                                                            name: user.name
                                                        })
                                                    }
                                                    disabled={user.role === "admin"}
                                                    title={
                                                        user.role === "admin"
                                                            ? "Admin accounts cannot be deleted here"
                                                            : "Delete user"
                                                    }
                                                    className="rounded-lg border border-red-100 px-3 py-2 text-xs font-semibold text-red-600 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-40"
                                                >
                                                    Delete
                                                </button>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                )}

                {/* All Tasks table */}
                {activeTab === "tasks" && (
                    <div className="overflow-x-auto">
                        <table className="w-full min-w-[700px] text-left">
                            <thead className="bg-[#fafbfc] text-xs uppercase tracking-wider text-slate-500">
                                <tr>
                                    <th className="px-6 py-4 font-semibold">Task</th>
                                    <th className="px-6 py-4 font-semibold">Owner</th>
                                    <th className="px-6 py-4 font-semibold">Status</th>
                                    <th className="px-6 py-4 text-right font-semibold">Action</th>
                                </tr>
                            </thead>

                            <tbody className="divide-y divide-slate-100">
                                {loading ? (
                                    <tr>
                                        <td colSpan="4" className="px-6 py-12 text-center text-sm text-slate-400">
                                            Loading tasks...
                                        </td>
                                    </tr>
                                ) : filteredTodos.length === 0 ? (
                                    <tr>
                                        <td colSpan="4" className="px-6 py-12 text-center text-sm text-slate-400">
                                            No tasks found.
                                        </td>
                                    </tr>
                                ) : (
                                    filteredTodos.map((todo) => (
                                        <tr key={todo._id} className="transition hover:bg-[#fafbfc]">
                                            <td className="px-6 py-4">
                                                <p className="text-sm font-medium text-[#26344b]">
                                                    {todo.title}
                                                </p>
                                                <p className="mt-1 max-w-xs truncate text-xs text-slate-400">
                                                    {todo.description || "No description"}
                                                </p>
                                            </td>

                                            <td className="px-6 py-4">
                                                <p className="text-sm text-[#26344b]">
                                                    {todo.user?.name || "Unknown user"}
                                                </p>
                                                <p className="mt-1 text-xs text-slate-400">
                                                    {todo.user?.email || ""}
                                                </p>
                                            </td>

                                            <td className="px-6 py-4">
                                                <span className={`rounded-full px-3 py-1 text-xs font-medium ${
                                                    todo.completed
                                                        ? "bg-[#eaf5ef] text-emerald-700"
                                                        : "bg-[#fff5e8] text-amber-700"
                                                }`}>
                                                    {todo.completed ? "Completed" : "Pending"}
                                                </span>
                                            </td>

                                            <td className="px-6 py-4 text-right">
                                                <button
                                                    onClick={() =>
                                                        setConfirmDelete({
                                                            type: "task",
                                                            id: todo._id,
                                                            name: todo.title
                                                        })
                                                    }
                                                    className="rounded-lg border border-red-100 px-3 py-2 text-xs font-semibold text-red-600 transition hover:bg-red-50"
                                                >
                                                    Delete
                                                </button>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                )}

                {!selectedUser && (
                    <div className="border-t border-slate-100 px-6 py-4">
                        <p className="text-xs text-slate-400">
                            {activeTab === "users"
                                ? `${filteredUsers.length} of ${users.length} users`
                                : `${filteredTodos.length} of ${adminTodos.length} tasks`}
                        </p>
                    </div>
                )}
            </section>

            <p className="pb-2 text-center text-xs text-slate-400">
                Daymark Admin Workspace · Manage responsibly.
            </p>

            {/* Custom confirmation modal */}
            {confirmDelete && (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center bg-[#17243b]/50 p-4 backdrop-blur-sm"
                    onClick={() => {
                        if (!actionLoading) setConfirmDelete(null);
                    }}
                >
                    <div
                        className="w-full max-w-md rounded-2xl bg-white p-7 shadow-2xl"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-red-50 text-xl font-semibold text-red-600">
                            !
                        </div>

                        <h2 className="text-xl font-semibold text-[#17243b]">
                            Confirm deletion
                        </h2>

                        <p className="mt-3 text-sm leading-6 text-slate-500">
                            Are you sure you want to delete{" "}
                            <strong className="text-[#17243b]">
                                {confirmDelete.name}
                            </strong>?

                            {confirmDelete.type === "user" &&
                                " Their associated tasks will also be deleted."}

                            {" "}This action cannot be undone.
                        </p>

                        <div className="mt-7 flex justify-end gap-3">
                            <button
                                type="button"
                                disabled={actionLoading}
                                onClick={() => setConfirmDelete(null)}
                                className="rounded-xl border border-slate-200 px-5 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-50 disabled:opacity-50"
                            >
                                Cancel
                            </button>

                            <button
                                type="button"
                                disabled={actionLoading}
                                onClick={handleConfirmDelete}
                                className="rounded-xl bg-red-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-50"
                            >
                                {actionLoading ? "Deleting..." : "Delete"}
                            </button>
                        </div>
                    </div>
                </div>
            )}

        </div>
    );
};

export default AdminDashboard;
