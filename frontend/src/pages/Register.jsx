
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { registerUser } from "../features/auth/authSlice";

const Brand = () => (
    <div className="flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#263B32] text-xl font-bold tracking-tight text-white">
            d.
        </div>
        <span className="text-xl font-semibold tracking-tight text-[#263B32]">
            daymark.
        </span>
    </div>
);

const Register = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        confirmPassword: ""
    });

    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
        setError("");
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        if (
            !formData.name.trim() ||
            !formData.email.trim() ||
            !formData.password ||
            !formData.confirmPassword
        ) {
            setError("Please fill in all fields.");
            return;
        }

        if (formData.password.length < 6) {
            setError("Password must be at least 6 characters long.");
            return;
        }

        if (formData.password !== formData.confirmPassword) {
            setError("Passwords do not match.");
            return;
        }

        try {
            setLoading(true);

            await dispatch(
                registerUser({
                    name: formData.name.trim(),
                    email: formData.email.trim(),
                    password: formData.password
                })
            ).unwrap();

            navigate("/login", {
                replace: true,
                state: {
                    message: "Account created successfully. Please sign in."
                }
            });
        } catch (err) {
            setError(
                typeof err === "string"
                    ? err
                    : "Unable to create your account. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <main className="min-h-screen bg-[#F5F2EA] p-4 sm:p-8">
            <div className="mx-auto flex min-h-[calc(100vh-4rem)] max-w-6xl overflow-hidden rounded-[28px] border border-[#E8E5DC] bg-[#FBFAF6] shadow-[0_20px_80px_rgba(38,59,50,0.08)]">

                <section className="relative hidden w-1/2 flex-col justify-between overflow-hidden bg-[#263B32] p-12 text-white lg:flex">
                    <div className="absolute -right-28 -top-24 h-96 w-96 rounded-full border border-white/10" />
                    <div className="absolute -bottom-40 -left-24 h-[450px] w-[450px] rounded-full border border-white/10" />
                    <div className="absolute right-12 top-1/3 h-48 w-48 rounded-full bg-[#B9C9B5]/10 blur-3xl" />

                    <div className="relative z-10">
                        <div className="flex items-center gap-3">
                            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#FBFAF6] text-xl font-bold text-[#263B32]">
                                d.
                            </div>
                            <span className="text-xl font-semibold tracking-tight">
                                daymark.
                            </span>
                        </div>
                    </div>

                    <div className="relative z-10 max-w-md">
                        <p className="mb-5 text-sm font-medium uppercase tracking-[0.22em] text-[#C6D3C2]">
                            Start with a fresh page
                        </p>

                        <h1 className="text-5xl font-semibold leading-[1.15] tracking-tight">
                            Build better days, one task at a time.
                        </h1>

                        <p className="mt-6 max-w-sm text-base leading-7 text-[#D0D8CE]">
                            Create your workspace, organise your priorities,
                            and turn your plans into progress.
                        </p>

                        <div className="mt-12 rounded-2xl border border-white/10 bg-white/[0.07] p-5 backdrop-blur-sm">
                            <div className="flex items-center gap-3">
                                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#C6D3C2]/15 text-xl text-[#DCE6D8]">
                                    ✦
                                </div>
                                <div>
                                    <p className="text-sm font-medium">
                                        Your next chapter starts here.
                                    </p>
                                    <p className="mt-1 text-xs text-[#B8C4B5]">
                                        A little organisation goes a long way.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <p className="relative z-10 text-xs text-[#B8C4B5]">
                        © {new Date().getFullYear()} daymark. Stay focused.
                    </p>
                </section>

                <section className="flex w-full items-center justify-center px-6 py-10 sm:px-12 lg:w-1/2 lg:px-16">
                    <div className="w-full max-w-md">

                        <div className="mb-8 lg:hidden">
                            <Brand />
                        </div>

                        <div className="mb-7">
                            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-[#718574]">
                                Get started
                            </p>
                            <h2 className="text-3xl font-semibold tracking-tight text-[#263B32] sm:text-4xl">
                                Create your account
                            </h2>
                            <p className="mt-3 text-sm leading-6 text-[#858B81]">
                                Sign up and get your personal workspace organised.
                            </p>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label
                                    htmlFor="name"
                                    className="mb-2 block text-sm font-medium text-[#34483B]"
                                >
                                    Full name
                                </label>
                                <input
                                    id="name"
                                    type="text"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    placeholder="Your name"
                                    autoComplete="name"
                                    className="w-full rounded-xl border border-[#DEDCD2] bg-white px-4 py-3 text-sm text-[#263B32] outline-none transition placeholder:text-[#A4A79F] focus:border-[#718B73] focus:ring-4 focus:ring-[#718B73]/10"
                                />
                            </div>

                            <div>
                                <label
                                    htmlFor="email"
                                    className="mb-2 block text-sm font-medium text-[#34483B]"
                                >
                                    Email address
                                </label>
                                <input
                                    id="email"
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    placeholder="you@example.com"
                                    autoComplete="email"
                                    className="w-full rounded-xl border border-[#DEDCD2] bg-white px-4 py-3 text-sm text-[#263B32] outline-none transition placeholder:text-[#A4A79F] focus:border-[#718B73] focus:ring-4 focus:ring-[#718B73]/10"
                                />
                            </div>

                            <div>
                                <label
                                    htmlFor="password"
                                    className="mb-2 block text-sm font-medium text-[#34483B]"
                                >
                                    Password
                                </label>
                                <div className="relative">
                                    <input
                                        id="password"
                                        type={showPassword ? "text" : "password"}
                                        name="password"
                                        value={formData.password}
                                        onChange={handleChange}
                                        placeholder="At least 6 characters"
                                        autoComplete="new-password"
                                        className="w-full rounded-xl border border-[#DEDCD2] bg-white px-4 py-3 pr-20 text-sm text-[#263B32] outline-none transition placeholder:text-[#A4A79F] focus:border-[#718B73] focus:ring-4 focus:ring-[#718B73]/10"
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-semibold text-[#718574] hover:text-[#263B32]"
                                    >
                                        {showPassword ? "Hide" : "Show"}
                                    </button>
                                </div>
                            </div>

                            <div>
                                <label
                                    htmlFor="confirmPassword"
                                    className="mb-2 block text-sm font-medium text-[#34483B]"
                                >
                                    Confirm password
                                </label>
                                <div className="relative">
                                    <input
                                        id="confirmPassword"
                                        type={showConfirmPassword ? "text" : "password"}
                                        name="confirmPassword"
                                        value={formData.confirmPassword}
                                        onChange={handleChange}
                                        placeholder="Re-enter your password"
                                        autoComplete="new-password"
                                        className="w-full rounded-xl border border-[#DEDCD2] bg-white px-4 py-3 pr-20 text-sm text-[#263B32] outline-none transition placeholder:text-[#A4A79F] focus:border-[#718B73] focus:ring-4 focus:ring-[#718B73]/10"
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                        className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-semibold text-[#718574] hover:text-[#263B32]"
                                    >
                                        {showConfirmPassword ? "Hide" : "Show"}
                                    </button>
                                </div>
                            </div>

                            {error && (
                                <div className="rounded-xl border border-red-100 bg-red-50 px-4 py-3 text-sm text-red-600">
                                    {error}
                                </div>
                            )}

                            <button
                                type="submit"
                                disabled={loading}
                                className="flex w-full items-center justify-center rounded-xl bg-[#263B32] px-5 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#263B32]/10 transition hover:-translate-y-0.5 hover:bg-[#344E40] disabled:cursor-not-allowed disabled:opacity-60"
                            >
                                {loading ? "Creating account..." : "Create account"}
                                {!loading && <span className="ml-2">→</span>}
                            </button>
                        </form>

                        <p className="mt-7 text-center text-sm text-[#858B81]">
                            Already have an account?{" "}
                            <Link
                                to="/login"
                                className="font-semibold text-[#547A5B] transition hover:text-[#263B32]"
                            >
                                Sign in
                            </Link>
                        </p>
                    </div>
                </section>
            </div>
        </main>
    );
};

export default Register;
