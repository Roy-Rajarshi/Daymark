
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { logoutUser } from "../features/auth/authSlice";

const Navbar = () => {
    const { user } = useSelector((state) => state.auth);
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const handleLogout = async () => {
        await dispatch(logoutUser());
        navigate("/login");
    };

    return (
        <nav className="flex items-center justify-between bg-slate-900 px-6 py-4 text-white">
            <Link to="/" className="text-xl font-bold">
                TodoApp
            </Link>

            {user && (
                <div className="flex items-center gap-4">
                    <span>{user.name}</span>
                    <button
                        onClick={handleLogout}
                        className="rounded bg-red-500 px-4 py-2 hover:bg-red-600"
                    >
                        Logout
                    </button>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
