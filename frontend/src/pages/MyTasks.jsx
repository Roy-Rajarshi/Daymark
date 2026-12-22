
import { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
    fetchTodos,
    updateTodo,
    deleteTodo
} from "../features/todos/todoSlice";

const formatTaskDate = (date) => {
    if (!date) return null;

    return new Date(date).toLocaleDateString("en-IN", {
        day: "numeric",
        month: "long",
        year: "numeric",
        timeZone: "UTC"
    });
};

const MyTasks = () => {
    const dispatch = useDispatch();
    const { todos, error } = useSelector((state) => state.todos);

    const [filter, setFilter] = useState("all");
    const [search, setSearch] = useState("");
    const [editingTodo, setEditingTodo] = useState(null);
    const [editTitle, setEditTitle] = useState("");
    const [editDescription, setEditDescription] = useState("");
    const [editTaskDate, setEditTaskDate] = useState("");
    const [editError, setEditError] = useState("");
    const [saving, setSaving] = useState(false);
    const [confirmDelete, setConfirmDelete] = useState(null);
    const [deleting, setDeleting] = useState(false);

    useEffect(() => {
        dispatch(fetchTodos());
    }, [dispatch]);

    const completed = todos.filter((todo) => todo.completed).length;
    const pending = todos.length - completed;

    const filteredTodos = useMemo(() => {
        return todos.filter((todo) => {
            const matchesFilter =
                filter === "all" ||
                (filter === "completed" && todo.completed) ||
                (filter === "pending" && !todo.completed);

            const query = search.toLowerCase();

            const matchesSearch =
                todo.title.toLowerCase().includes(query) ||
                (todo.description || "").toLowerCase().includes(query);

            return matchesFilter && matchesSearch;
        });
    }, [todos, filter, search]);

    const handleToggle = async (todo) => {
        try {
            await dispatch(updateTodo({
                id: todo._id,
                data: { completed: !todo.completed }
            })).unwrap();
        } catch {
            // Redux stores the request error.
        }
    };

    const openEditModal = (todo) => {
        setEditingTodo(todo);
        setEditTitle(todo.title);
        setEditDescription(todo.description || "");
        setEditTaskDate(
            todo.taskDate ? String(todo.taskDate).slice(0, 10) : ""
        );
        setEditError("");
    };

    const closeEditModal = () => {
        if (saving) return;

        setEditingTodo(null);
        setEditTitle("");
        setEditDescription("");
        setEditTaskDate("");
        setEditError("");
    };

    const handleUpdateTodo = async (e) => {
        e.preventDefault();
        setEditError("");

        if (!editTitle.trim()) {
            setEditError("Task title cannot be empty.");
            return;
        }

        setSaving(true);

        try {
            await dispatch(updateTodo({
                id: editingTodo._id,
                data: {
                    title: editTitle.trim(),
                    description: editDescription.trim(),
                    taskDate: editTaskDate
                        ? new Date(`${editTaskDate}T00:00:00.000Z`).toISOString()
                        : null
                }
            })).unwrap();

            setEditingTodo(null);
        } catch (err) {
            setEditError(
                typeof err === "string" ? err : "Could not update task."
            );
        } finally {
            setSaving(false);
        }
    };

    const handleDelete = async () => {
        if (!confirmDelete || deleting) return;

        setDeleting(true);

        try {
            await dispatch(deleteTodo(confirmDelete._id)).unwrap();
            setConfirmDelete(null);
        } catch {
            // Redux stores the request error.
        } finally {
            setDeleting(false);
        }
    };

    const filters = [
        { id: "all", label: "All tasks", count: todos.length },
        { id: "pending", label: "Pending", count: pending },
        { id: "completed", label: "Completed", count: completed }
    ];

    return (
        <div className="space-y-8">

            {/* Heading */}
            <section>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#A06F54]">
                    Your workspace
                </p>

                <h1 className="mt-3 text-3xl font-bold tracking-tight text-[#263B32] sm:text-4xl">
                    My Tasks
                </h1>

                <p className="mt-2 text-sm text-[#858B81]">
                    Keep track of your priorities and celebrate every little win.
                </p>
            </section>

            {/* Summary */}
            <section className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div className="rounded-2xl border border-[#E7E4DA] bg-[#FBFAF6] p-5">
                    <p className="text-sm text-[#858B81]">All tasks</p>
                    <p className="mt-3 text-3xl font-bold text-[#263B32]">
                        {todos.length}
                    </p>
                </div>

                <div className="rounded-2xl border border-[#EAD9CC] bg-[#F1E5DA] p-5">
                    <p className="text-sm text-[#9A705A]">Pending</p>
                    <p className="mt-3 text-3xl font-bold text-[#805640]">
                        {pending}
                    </p>
                </div>

                <div className="rounded-2xl border border-[#DCE5D9] bg-[#E8EDE4] p-5">
                    <p className="text-sm text-[#657968]">Completed</p>
                    <p className="mt-3 text-3xl font-bold text-[#344F3A]">
                        {completed}
                    </p>
                </div>
            </section>

            {/* Task workspace */}
            <section className="overflow-hidden rounded-2xl border border-[#E7E4DA] bg-[#FBFAF6]">

                <div className="border-b border-[#EAE8E0] p-5 sm:p-6">
                    <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
                        <div>
                            <h2 className="text-lg font-bold text-[#263B32]">
                                Your list
                            </h2>
                            <p className="mt-1 text-sm text-[#92978D]">
                                {filteredTodos.length} tasks displayed
                            </p>
                        </div>

                        <div className="flex flex-wrap gap-2">
                            {filters.map((item) => (
                                <button
                                    type="button"
                                    key={item.id}
                                    onClick={() => setFilter(item.id)}
                                    className={`rounded-xl px-4 py-2.5 text-xs font-semibold transition ${
                                        filter === item.id
                                            ? "bg-[#263B32] text-white"
                                            : "bg-[#EAEDE5] text-[#687269] hover:bg-[#DCE5D9]"
                                    }`}
                                >
                                    {item.label}
                                    <span className="ml-2 opacity-70">
                                        {item.count}
                                    </span>
                                </button>
                            ))}
                        </div>
                    </div>

                    <input
                        type="text"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Search your tasks..."
                        className="mt-5 w-full rounded-xl border border-[#E2E1D8] bg-white px-4 py-3 text-sm text-[#263B32] outline-none placeholder:text-[#A3A69E] focus:border-[#789078] focus:ring-2 focus:ring-[#DCE5D9]"
                    />
                </div>

                {/* Error */}
                {error && (
                    <div className="mx-5 mt-5 rounded-xl border border-red-100 bg-red-50 px-4 py-3 text-sm text-red-600 sm:mx-6">
                        {error}
                    </div>
                )}

                {/* Task list */}
                <div className="space-y-3 p-5 sm:p-6">
                    {filteredTodos.length === 0 ? (
                        <div className="rounded-2xl border border-dashed border-[#D9DCCF] px-4 py-14 text-center">
                            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EAEDE5] text-xl text-[#71866E]">
                                ☷
                            </div>

                            <h3 className="mt-4 font-semibold text-[#34483B]">
                                No tasks found
                            </h3>

                            <p className="mt-1 text-sm text-[#92978D]">
                                Try another filter or add a task from your dashboard.
                            </p>
                        </div>
                    ) : (
                        filteredTodos.map((todo) => (
                            <div
                                key={todo._id}
                                className="group flex flex-col gap-4 rounded-xl border border-[#EAE8E0] bg-white p-4 transition hover:border-[#C9D2C4] sm:flex-row sm:items-center sm:p-5"
                            >
                                <button
                                    type="button"
                                    onClick={() => handleToggle(todo)}
                                    aria-label={
                                        todo.completed
                                            ? "Mark task as pending"
                                            : "Mark task as completed"
                                    }
                                    className={`flex h-7 w-7 shrink-0 items-center justify-center self-start rounded-full border text-xs transition sm:self-center ${
                                        todo.completed
                                            ? "border-[#547A5B] bg-[#547A5B] text-white"
                                            : "border-[#C8CEC3] text-transparent hover:border-[#547A5B]"
                                    }`}
                                >
                                    ✓
                                </button>

                                <div className="min-w-0 flex-1">
                                    <p className={`break-words text-sm font-semibold ${
                                        todo.completed
                                            ? "text-[#92978D] line-through"
                                            : "text-[#34483B]"
                                    }`}>
                                        {todo.title}
                                    </p>

                                    {todo.description && (
                                        <p className="mt-1 break-words text-sm leading-5 text-[#92978D]">
                                            {todo.description}
                                        </p>
                                    )}

                                    {todo.taskDate && (
                                        <p className="mt-2 flex items-center gap-1.5 text-xs font-medium text-[#8A715D]">
                                            <span>▦</span>
                                            {formatTaskDate(todo.taskDate)}
                                        </p>
                                    )}
                                </div>

                                <div className="flex flex-wrap items-center justify-between gap-3 sm:justify-end">
                                    <span className={`rounded-full px-3 py-1 text-[11px] font-semibold ${
                                        todo.completed
                                            ? "bg-[#E8EDE4] text-[#527B60]"
                                            : "bg-[#F4E9DF] text-[#956C50]"
                                    }`}>
                                        {todo.completed ? "Completed" : "Pending"}
                                    </span>

                                    <div className="flex gap-1">
                                        <button
                                            type="button"
                                            onClick={() => openEditModal(todo)}
                                            className="rounded-lg px-3 py-2 text-xs font-semibold text-[#687269] hover:bg-[#EAEDE5] hover:text-[#263B32]"
                                        >
                                            Edit
                                        </button>

                                        <button
                                            type="button"
                                            onClick={() => setConfirmDelete(todo)}
                                            className="rounded-lg px-3 py-2 text-xs font-semibold text-[#A15D50] hover:bg-[#F8ECE7]"
                                        >
                                            Delete
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </section>

            {/* Edit modal */}
            {editingTodo && (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-[#1C2B23]/55 p-4 backdrop-blur-sm"
                    onMouseDown={(e) => {
                        if (e.target === e.currentTarget) closeEditModal();
                    }}
                >
                    <div
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="edit-task-title"
                        className="my-auto w-full max-w-lg rounded-2xl border border-[#E7E4DA] bg-[#FBFAF6] p-6 shadow-2xl sm:p-8"
                    >
                        <div className="mb-6 flex items-start justify-between">
                            <div>
                                <p className="text-xs font-bold uppercase tracking-widest text-[#A06F54]">
                                    Make an adjustment
                                </p>

                                <h2
                                    id="edit-task-title"
                                    className="mt-2 text-xl font-bold text-[#263B32]"
                                >
                                    Edit task
                                </h2>

                                <p className="mt-1 text-sm text-[#92978D]">
                                    Update the details below.
                                </p>
                            </div>

                            <button
                                type="button"
                                onClick={closeEditModal}
                                disabled={saving}
                                aria-label="Close edit dialog"
                                className="rounded-lg px-3 py-1 text-xl text-[#92978D] hover:bg-[#EAEDE5] disabled:opacity-50"
                            >
                                ×
                            </button>
                        </div>

                        <form onSubmit={handleUpdateTodo} className="space-y-5">
                            <div>
                                <label className="mb-2 block text-sm font-semibold text-[#526456]">
                                    Task title
                                </label>

                                <input
                                    autoFocus
                                    value={editTitle}
                                    onChange={(e) => setEditTitle(e.target.value)}
                                    className="w-full rounded-xl border border-[#E2E1D8] bg-white px-4 py-3 text-sm text-[#263B32] outline-none focus:border-[#789078] focus:ring-2 focus:ring-[#DCE5D9]"
                                />
                            </div>

                            <div>
                                <label className="mb-2 block text-sm font-semibold text-[#526456]">
                                    Description
                                </label>

                                <textarea
                                    value={editDescription}
                                    onChange={(e) => setEditDescription(e.target.value)}
                                    rows="4"
                                    className="w-full resize-y rounded-xl border border-[#E2E1D8] bg-white px-4 py-3 text-sm text-[#263B32] outline-none focus:border-[#789078] focus:ring-2 focus:ring-[#DCE5D9]"
                                />
                            </div>

                            <div>
                                <label className="mb-2 block text-sm font-semibold text-[#526456]">
                                    Planned date
                                </label>

                                <input
                                    type="date"
                                    value={editTaskDate}
                                    onChange={(e) => setEditTaskDate(e.target.value)}
                                    className="w-full rounded-xl border border-[#E2E1D8] bg-white px-4 py-3 text-sm text-[#263B32] outline-none focus:border-[#789078] focus:ring-2 focus:ring-[#DCE5D9]"
                                />

                                <p className="mt-1.5 text-xs text-[#92978D]">
                                    Choose the day you plan to do this task. Leave it empty if no date is needed.
                                </p>
                            </div>

                            {editError && (
                                <p className="text-sm text-red-600">
                                    {editError}
                                </p>
                            )}

                            <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:justify-end">
                                <button
                                    type="button"
                                    onClick={closeEditModal}
                                    disabled={saving}
                                    className="rounded-xl border border-[#DEDCD2] px-5 py-3 text-sm font-semibold text-[#687269] hover:bg-[#F0EEE6] disabled:opacity-50"
                                >
                                    Cancel
                                </button>

                                <button
                                    type="submit"
                                    disabled={saving}
                                    className="rounded-xl bg-[#263B32] px-5 py-3 text-sm font-semibold text-white hover:bg-[#385343] disabled:opacity-60"
                                >
                                    {saving ? "Saving..." : "Save changes"}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Delete confirmation */}
            {confirmDelete && (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center bg-[#1C2B23]/55 p-4 backdrop-blur-sm"
                    onClick={() => {
                        if (!deleting) setConfirmDelete(null);
                    }}
                >
                    <div
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="delete-task-title"
                        className="w-full max-w-md rounded-2xl border border-[#E7E4DA] bg-[#FBFAF6] p-7 shadow-2xl"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F4E9DF] text-xl text-[#A15D50]">
                            !
                        </div>

                        <h2
                            id="delete-task-title"
                            className="mt-5 text-xl font-bold text-[#263B32]"
                        >
                            Remove this task?
                        </h2>

                        <p className="mt-3 break-words text-sm leading-6 text-[#858B81]">
                            You're about to delete{" "}
                            <strong className="text-[#34483B]">
                                {confirmDelete.title}
                            </strong>.
                            This action cannot be undone.
                        </p>

                        <div className="mt-7 flex justify-end gap-3">
                            <button
                                type="button"
                                disabled={deleting}
                                onClick={() => setConfirmDelete(null)}
                                className="rounded-xl border border-[#DEDCD2] px-5 py-2.5 text-sm font-semibold text-[#687269] hover:bg-[#F0EEE6] disabled:opacity-50"
                            >
                                Cancel
                            </button>

                            <button
                                type="button"
                                disabled={deleting}
                                onClick={handleDelete}
                                className="rounded-xl bg-[#A15D50] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#884B40] disabled:opacity-50"
                            >
                                {deleting ? "Deleting..." : "Delete task"}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default MyTasks;
