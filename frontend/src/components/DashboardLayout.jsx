import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { logoutUser } from "../features/auth/authSlice";

const DashboardLayout = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const user = useSelector((state) => state.auth.user);

    const isAdmin = user?.role === "admin";

    const handleLogout = async () => {
        await dispatch(logoutUser());
        navigate("/login");
    };

    const linkClass = ({ isActive }) =>
        `flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition ${
            isActive
                ? "bg-[#263B32] text-[#F8F5ED] shadow-sm"
                : "text-[#687269] hover:bg-[#EAEDE5] hover:text-[#263B32]"
        }`;

    return (
        <div className="min-h-screen bg-[#F5F2EA] text-[#263B32] md:flex">

            {/* Sidebar */}
            <aside className="hidden w-64 shrink-0 flex-col border-r border-[#E3E1D7] bg-[#FBFAF6] p-5 md:flex">

                <div className="mb-12 flex items-center gap-3 px-2">
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#263B32] text-xl font-bold text-white">
                        d.
                    </div>

                    <div>
                        <h1 className="text-xl font-bold tracking-tight text-[#263B32]">
                            daymark.
                        </h1>
                        <p className="text-xs text-[#899087]">
                            Make room for what matters.
                        </p>
                    </div>
                </div>

                <p className="mb-3 px-3 text-[11px] font-bold uppercase tracking-[0.18em] text-[#A0A49A]">
                    Workspace
                </p>

                <nav className="space-y-2">
                    <NavLink
                        to={isAdmin ? "/admin" : "/dashboard"}
                        end
                        className={linkClass}
                    >
                        <span className="text-lg">⌂</span>
                        Dashboard
                    </NavLink>

                    {!isAdmin && (
                        <NavLink to="/tasks" className={linkClass}>
                            <span className="text-lg">☷</span>
                            My Tasks
                        </NavLink>
                    )}
                </nav>

                <div className="mt-auto">
                    <div className="rounded-2xl bg-[#E8EDE4] p-4">
                        <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-xl bg-[#D5E0D1] text-lg text-[#42614B]">
                            ✳
                        </div>

                        <h3 className="text-sm font-bold text-[#34483B]">
                            A little progress adds up.
                        </h3>

                        <p className="mt-2 text-xs leading-5 text-[#748174]">
                            Focus on one thing at a time. You've got this.
                        </p>
                    </div>

                    <div className="mt-5 flex items-center gap-3 rounded-xl border border-[#E7E5DC] bg-white p-3">
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#E9D8CB] text-sm font-bold text-[#805640]">
                            {user?.name?.charAt(0).toUpperCase() || "U"}
                        </div>

                        <div className="min-w-0 flex-1">
                            <p className="truncate text-sm font-semibold text-[#34483B]">
                                {user?.name || "User"}
                            </p>
                            <p className="text-xs capitalize text-[#92978D]">
                                {user?.role || "user"}
                            </p>
                        </div>
                    </div>

                    <button
                        onClick={handleLogout}
                        className="mt-3 flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-[#88716A] transition hover:bg-[#F3E9E3] hover:text-[#9B5945]"
                    >
                        <span className="text-lg">↗</span>
                        Log out
                    </button>
                </div>
            </aside>

            {/* Main content */}
            <div className="min-w-0 flex-1">

                {/* Mobile header */}
                <header className="border-b border-[#E3E1D7] bg-[#FBFAF6] px-4 py-3 md:hidden">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#263B32] font-bold text-white">
                                d.
                            </div>
                            <span className="text-lg font-bold">daymark.</span>
                        </div>

                        <button
                            onClick={handleLogout}
                            className="rounded-lg px-3 py-2 text-sm font-medium text-[#88716A] hover:bg-[#F3E9E3]"
                        >
                            Log out
                        </button>
                    </div>

                    <nav className="mt-3 flex gap-2">
                        <NavLink
                            to={isAdmin ? "/admin" : "/dashboard"}
                            end
                            className={({ isActive }) =>
                                `rounded-lg px-3 py-2 text-xs font-semibold ${
                                    isActive
                                        ? "bg-[#263B32] text-white"
                                        : "bg-[#EAEDE5] text-[#687269]"
                                }`
                            }
                        >
                            Dashboard
                        </NavLink>

                        {!isAdmin && (
                            <NavLink
                                to="/tasks"
                                className={({ isActive }) =>
                                    `rounded-lg px-3 py-2 text-xs font-semibold ${
                                        isActive
                                            ? "bg-[#263B32] text-white"
                                            : "bg-[#EAEDE5] text-[#687269]"
                                    }`
                                }
                            >
                                My Tasks
                            </NavLink>
                        )}
                    </nav>
                </header>

                <main className="mx-auto w-full max-w-[1600px] p-4 sm:p-6 lg:p-10">
                    <Outlet />
                </main>
            </div>
        </div>
    );
};

export default DashboardLayout;