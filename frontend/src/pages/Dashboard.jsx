
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import {
    fetchTodos,
    createTodo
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

const Dashboard = () => {
    const dispatch = useDispatch();
    const { todos, error } = useSelector((state) => state.todos);
    const user = useSelector((state) => state.auth.user);

    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [formError, setFormError] = useState("");
    const [saving, setSaving] = useState(false);
    const [selectedDate, setSelectedDate] = useState(new Date());
    const [month, setMonth] = useState(new Date());

    useEffect(() => {
        dispatch(fetchTodos());
    }, [dispatch]);

    const completed = todos.filter((todo) => todo.completed).length;
    const pending = todos.length - completed;

    const today = new Date();

    const greeting = () => {
        const hour = today.getHours();
        if (hour < 12) return "Good morning";
        if (hour < 17) return "Good afternoon";
        return "Good evening";
    };

    const handleAddTodo = async (e) => {
        e.preventDefault();
        setFormError("");

        if (!title.trim()) {
            setFormError("Please enter a task title.");
            return;
        }

        setSaving(true);

        try {
            await dispatch(createTodo({
                title: title.trim(),
                description: description.trim(),
                taskDate: [
                    selectedDate.getFullYear(),
                    String(selectedDate.getMonth() + 1).padStart(2, "0"),
                    String(selectedDate.getDate()).padStart(2, "0")
                ].join("-")
            })).unwrap();

            setTitle("");
            setDescription("");
        } catch (err) {
            setFormError(
                typeof err === "string" ? err : "Could not create task."
            );
        } finally {
            setSaving(false);
        }
    };

    const monthName = month.toLocaleDateString("en-US", {
        month: "long",
        year: "numeric"
    });

    const firstDay = new Date(
        month.getFullYear(),
        month.getMonth(),
        1
    ).getDay();

    const daysInMonth = new Date(
        month.getFullYear(),
        month.getMonth() + 1,
        0
    ).getDate();

    const calendarDays = [
        ...Array(firstDay).fill(null),
        ...Array.from({ length: daysInMonth }, (_, i) => i + 1)
    ];

    const changeMonth = (amount) => {
        setMonth(new Date(
            month.getFullYear(),
            month.getMonth() + amount,
            1
        ));
    };

    const isSelected = (day) =>
        day &&
        selectedDate.getDate() === day &&
        selectedDate.getMonth() === month.getMonth() &&
        selectedDate.getFullYear() === month.getFullYear();

    const isToday = (day) =>
        day &&
        today.getDate() === day &&
        today.getMonth() === month.getMonth() &&
        today.getFullYear() === month.getFullYear();

    const selectedDateText = selectedDate.toLocaleDateString("en-US", {
        weekday: "long",
        month: "long",
        day: "numeric",
        year: "numeric"
    });

    const recentTodos = [...todos]
        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
        .slice(0, 3);

    return (
        <div className="space-y-8">

            {/* Welcome */}
            <section>
                <p className="text-sm font-medium text-[#8B9187]">
                    {today.toLocaleDateString("en-US", {
                        weekday: "long",
                        month: "long",
                        day: "numeric",
                        year: "numeric"
                    })}
                </p>

                <h1 className="mt-2 text-3xl font-bold tracking-tight text-[#263B32] sm:text-4xl">
                    {greeting()}, {user?.name || "there"}.
                </h1>

                <p className="mt-2 text-[#7B8379]">
                    A fresh day, a fresh opportunity to make progress.
                </p>
            </section>

            {/* Statistics */}
            <section className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div className="rounded-2xl border border-[#E7E4DA] bg-[#FBFAF6] p-5">
                    <p className="text-sm font-medium text-[#858B81]">
                        Total tasks
                    </p>
                    <p className="mt-4 text-4xl font-bold text-[#263B32]">
                        {todos.length}
                    </p>
                    <p className="mt-2 text-xs text-[#969B92]">
                        Everything on your list
                    </p>
                </div>

                <div className="rounded-2xl border border-[#DCE5D9] bg-[#E8EDE4] p-5">
                    <p className="text-sm font-medium text-[#657968]">
                        Completed
                    </p>
                    <p className="mt-4 text-4xl font-bold text-[#344F3A]">
                        {completed}
                    </p>
                    <p className="mt-2 text-xs text-[#7D8D7C]">
                        Progress you've made
                    </p>
                </div>

                <div className="rounded-2xl border border-[#EAD9CC] bg-[#F1E5DA] p-5">
                    <p className="text-sm font-medium text-[#9A705A]">
                        Remaining
                    </p>
                    <p className="mt-4 text-4xl font-bold text-[#805640]">
                        {pending}
                    </p>
                    <p className="mt-2 text-xs text-[#A1806D]">
                        One step at a time
                    </p>
                </div>
            </section>

            {/* Progress and quick action */}
            <section className="grid grid-cols-1 gap-6 xl:grid-cols-[1.1fr_0.9fr]">

                <div className="rounded-2xl bg-[#263B32] p-6 text-[#F8F5ED] sm:p-8">
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#B9C8B5]">
                        Your progress
                    </p>

                    <h2 className="mt-4 text-2xl font-semibold">
                        Keep showing up.
                    </h2>

                    <p className="mt-2 max-w-md text-sm leading-6 text-[#C5CEC1]">
                        Every completed task is a small win. Keep moving
                        forward at your own pace.
                    </p>

                    <div className="mt-8">
                        <div className="mb-2 flex justify-between text-xs text-[#C5CEC1]">
                            <span>Completion rate</span>
                            <span>
                                {todos.length
                                    ? Math.round((completed / todos.length) * 100)
                                    : 0}%
                            </span>
                        </div>

                        <div className="h-2 overflow-hidden rounded-full bg-white/15">
                            <div
                                className="h-full rounded-full bg-[#C9D7B8] transition-all"
                                style={{
                                    width: `${
                                        todos.length
                                            ? (completed / todos.length) * 100
                                            : 0
                                    }%`
                                }}
                            />
                        </div>
                    </div>

                    <Link
                        to="/tasks"
                        className="mt-8 inline-flex items-center gap-2 rounded-xl bg-[#F5F2EA] px-5 py-3 text-sm font-semibold text-[#263B32] transition hover:bg-white"
                    >
                        View my tasks <span>→</span>
                    </Link>
                </div>

                {/* Quick task form */}
                <div className="rounded-2xl border border-[#E7E4DA] bg-[#FBFAF6] p-6 sm:p-8">
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#A06F54]">
                        Quick addition
                    </p>

                    <h2 className="mt-3 text-xl font-bold text-[#263B32]">
                        Something on your mind?
                    </h2>

                    <p className="mt-1 text-sm text-[#858B81]">
                        Get it out of your head and onto your list.
                    </p>

                    <form onSubmit={handleAddTodo} className="mt-6 space-y-4">
                        <input
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            placeholder="Give your task a title"
                            className="w-full rounded-xl border border-[#E2E1D8] bg-white px-4 py-3 text-sm text-[#263B32] outline-none placeholder:text-[#A3A69E] focus:border-[#789078] focus:ring-2 focus:ring-[#DCE5D9]"
                        />

                        <textarea
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            placeholder="Add a few details (optional)"
                            rows="3"
                            className="w-full resize-y rounded-xl border border-[#E2E1D8] bg-white px-4 py-3 text-sm text-[#263B32] outline-none placeholder:text-[#A3A69E] focus:border-[#789078] focus:ring-2 focus:ring-[#DCE5D9]"
                        />

                        <div>
                            <label className="mb-2 block text-sm font-semibold text-[#526456]">
                                Planned date
                            </label>

                            <input
                                type="date"
                                value={[
                                    selectedDate.getFullYear(),
                                    String(selectedDate.getMonth() + 1).padStart(2, "0"),
                                    String(selectedDate.getDate()).padStart(2, "0")
                                ].join("-")}
                                onChange={(e) => {
                                    if (!e.target.value) return;

                                    const [year, monthValue, day] =
                                        e.target.value.split("-").map(Number);

                                    setSelectedDate(new Date(
                                        year,
                                        monthValue - 1,
                                        day
                                    ));
                                }}
                                className="w-full rounded-xl border border-[#E2E1D8] bg-white px-4 py-3 text-sm text-[#263B32] outline-none focus:border-[#789078] focus:ring-2 focus:ring-[#DCE5D9]"
                            />

                            <p className="mt-1.5 text-xs text-[#92978D]">
                                Currently selected: {selectedDateText}
                            </p>
                        </div>

                        {formError && (
                            <p className="text-sm text-red-600">{formError}</p>
                        )}

                        {error && (
                            <p className="text-sm text-red-600">{error}</p>
                        )}

                        <button
                            type="submit"
                            disabled={saving}
                            className="w-full rounded-xl bg-[#263B32] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#385343] disabled:opacity-60"
                        >
                            {saving ? "Adding..." : "+ Add to my tasks"}
                        </button>
                    </form>
                </div>
            </section>

            {/* Calendar and recent tasks */}
            <section className="grid grid-cols-1 gap-6 xl:grid-cols-[350px_minmax(0,1fr)]">

                {/* Calendar */}
                <div className="h-fit rounded-2xl border border-[#E7E4DA] bg-[#FBFAF6] p-5">
                    <div className="flex items-center justify-between">
                        <h2 className="font-bold text-[#263B32]">
                            Calendar
                        </h2>

                        <div className="flex gap-1">
                            <button
                                type="button"
                                onClick={() => changeMonth(-1)}
                                aria-label="Previous month"
                                className="rounded-lg px-3 py-1 text-[#687269] hover:bg-[#EAEDE5]"
                            >
                                ‹
                            </button>

                            <button
                                type="button"
                                onClick={() => changeMonth(1)}
                                aria-label="Next month"
                                className="rounded-lg px-3 py-1 text-[#687269] hover:bg-[#EAEDE5]"
                            >
                                ›
                            </button>
                        </div>
                    </div>

                    <p className="my-5 text-center text-sm font-semibold text-[#526456]">
                        {monthName}
                    </p>

                    <div className="grid grid-cols-7 gap-y-3 text-center">
                        {["S", "M", "T", "W", "T", "F", "S"].map(
                            (day, index) => (
                                <span
                                    key={`${day}-${index}`}
                                    className="text-xs font-semibold text-[#A0A49A]"
                                >
                                    {day}
                                </span>
                            )
                        )}

                        {calendarDays.map((day, index) => (
                            <button
                                type="button"
                                key={index}
                                disabled={!day}
                                onClick={() => setSelectedDate(
                                    new Date(
                                        month.getFullYear(),
                                        month.getMonth(),
                                        day
                                    )
                                )}
                                className={`mx-auto flex h-9 w-9 items-center justify-center rounded-xl text-sm transition ${
                                    isSelected(day)
                                        ? "bg-[#263B32] font-bold text-white"
                                        : isToday(day)
                                          ? "bg-[#DCE5D9] font-bold text-[#344F3A]"
                                          : day
                                            ? "text-[#626E62] hover:bg-[#EAEDE5]"
                                            : "invisible"
                                }`}
                            >
                                {day}
                            </button>
                        ))}
                    </div>

                    <div className="mt-5 rounded-xl bg-[#F0EEE6] p-3">
                        <p className="text-xs text-[#92978D]">Selected date</p>
                        <p className="mt-1 text-sm font-semibold text-[#526456]">
                            {selectedDateText}
                        </p>
                    </div>
                </div>

                {/* Recent tasks */}
                <div className="rounded-2xl border border-[#E7E4DA] bg-[#FBFAF6] p-5 sm:p-6">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                        <div>
                            <h2 className="text-lg font-bold text-[#263B32]">
                                Recently added
                            </h2>
                            <p className="mt-1 text-sm text-[#858B81]">
                                A quick look at what's on your list.
                            </p>
                        </div>

                        <Link
                            to="/tasks"
                            className="text-sm font-semibold text-[#71866E] hover:text-[#263B32]"
                        >
                            All tasks →
                        </Link>
                    </div>

                    <div className="mt-5 space-y-3">
                        {recentTodos.length === 0 ? (
                            <div className="rounded-xl border border-dashed border-[#D9DCCF] py-10 text-center">
                                <p className="text-sm font-medium text-[#687269]">
                                    Your list is waiting.
                                </p>
                                <p className="mt-1 text-xs text-[#999E94]">
                                    Add a task to get started.
                                </p>
                            </div>
                        ) : (
                            recentTodos.map((todo) => (
                                <div
                                    key={todo._id}
                                    className="flex items-center gap-3 rounded-xl border border-[#EAE8E0] bg-white p-4"
                                >
                                    <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs ${
                                        todo.completed
                                            ? "bg-[#DCE5D9] text-[#42614B]"
                                            : "bg-[#F1E5DA] text-[#9A705A]"
                                    }`}>
                                        {todo.completed ? "✓" : "•"}
                                    </span>

                                    <div className="min-w-0 flex-1">
                                        <p className={`truncate text-sm font-semibold ${
                                            todo.completed
                                                ? "text-[#92978D] line-through"
                                                : "text-[#34483B]"
                                        }`}>
                                            {todo.title}
                                        </p>

                                        {todo.description && (
                                            <p className="mt-1 truncate text-xs text-[#92978D]">
                                                {todo.description}
                                            </p>
                                        )}

                                        {todo.taskDate && (
                                            <p className="mt-1 text-xs font-medium text-[#8A715D]">
                                                ▦ {formatTaskDate(todo.taskDate)}
                                            </p>
                                        )}
                                    </div>

                                    <span className={`shrink-0 rounded-full px-3 py-1 text-[10px] font-semibold ${
                                        todo.completed
                                            ? "bg-[#E8EDE4] text-[#527B60]"
                                            : "bg-[#F4E9DF] text-[#956C50]"
                                    }`}>
                                        {todo.completed ? "Done" : "Pending"}
                                    </span>
                                </div>
                            ))
                        )}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Dashboard;
