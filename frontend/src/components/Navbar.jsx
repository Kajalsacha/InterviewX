import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  BookOpenIcon,
  LayoutDashboardIcon,
  SparklesIcon,
  LogOutIcon,
} from "lucide-react";
import { useAuth } from "../hooks/useAuth";
import api from "../lib/axios";

function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, refetch } = useAuth();

  const isActive = (path) => location.pathname === path;

  const logout = async () => {
    try {
      await api.post("/auth/logout");
      refetch();
      navigate("/login");
    } catch (err) {
      console.error("Logout failed", err);
    }
  };

  return (
    <nav className="bg-base-100/80 backdrop-blur-md border-b border-primary/20 sticky top-0 z-50 shadow-lg">
      <div className="max-w-7xl mx-auto p-4 flex items-center justify-between">
        {/* LOGO */}
        <Link
          to="/"
          className="group flex items-center gap-3 hover:scale-105 transition-transform duration-200"
        >
          <div className="size-10 rounded-xl bg-gradient-to-r from-primary via-secondary to-accent flex items-center justify-center shadow-lg">
            <SparklesIcon className="size-6 text-white" />
          </div>

          <div className="flex flex-col">
            <span className="font-black text-xl bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent font-mono tracking-wider">
              InterviewX
            </span>
            <span className="text-xs text-base-content/60 font-medium -mt-1">
              Code Together
            </span>
          </div>
        </Link>

        {/* RIGHT SIDE */}
        {user && (
          <div className="flex items-center gap-1">
            {/* PROBLEMS */}
            <Link
              to="/problems"
              className={`px-4 py-2.5 rounded-lg transition-all duration-200
                ${
                  isActive("/problems")
                    ? "bg-primary text-primary-content"
                    : "hover:bg-base-200 text-base-content/70 hover:text-base-content"
                }
              `}
            >
              <div className="flex items-center gap-x-2.5">
                <BookOpenIcon className="size-4" />
                <span className="font-medium hidden sm:inline">
                  Problems
                </span>
              </div>
            </Link>

            {/* DASHBOARD */}
            <Link
              to="/dashboard"
              className={`px-4 py-2.5 rounded-lg transition-all duration-200
                ${
                  isActive("/dashboard")
                    ? "bg-primary text-primary-content"
                    : "hover:bg-base-200 text-base-content/70 hover:text-base-content"
                }
              `}
            >
              <div className="flex items-center gap-x-2.5">
                <LayoutDashboardIcon className="size-4" />
                <span className="font-medium hidden sm:inline">
                  Dashboard
                </span>
              </div>
            </Link>

            {/* USER + LOGOUT */}
            <div className="ml-4 flex items-center gap-3">
              <div className="text-sm font-medium">
                Hi,{" "}
                <span className="font-bold text-primary">
                  {user.name}
                </span>
              </div>

              <button
                onClick={logout}
                className="btn btn-error btn-sm flex items-center gap-1"
              >
                <LogOutIcon className="size-4" />
                Logout
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
