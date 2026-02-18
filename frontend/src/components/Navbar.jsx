import { MenuIcon, X } from "lucide-react";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";

const Navbar = () => {
  const [mobileMenuIsOpen, setMobileMenuIsOpen] = useState(false);

  const navigate = useNavigate();
  const { isAuthenticated, logout } = useAuth();

  const closeMobile = () => setMobileMenuIsOpen(false);

  const handleLogout = () => {
    logout();
    closeMobile();
    navigate("/", { replace: true });
  };

  return (
    <nav className="fixed top-0 w-full z-50 transition-all duration-300 bg-slate-950/20 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-14 sm:h-16 md:h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <img src="/logo.png" alt="Gensei Anime" className="h-10 w-auto" />
            <span className="text-lg sm:text-xl md:text-2xl font-semibold tracking-tight">
              <span className="text-white">Gensei</span>
              <span className="text-blue-400">Anime</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            <Link
              to="/#features"
              className="text-gray-300 hover:text-white text-sm lg:text-base"
            >
              Features
            </Link>

            <Link
              to="/genres"
              className="text-gray-300 hover:text-white text-sm lg:text-base"
            >
              Popular
            </Link>

            <Link
              to="/watchlist"
              className="text-gray-300 hover:text-white text-sm lg:text-base"
            >
              Watchlist
            </Link>

            {/* Far-right auth action */}
            <div className="ml-6 border-l border-white/10 pl-6">
              {!isAuthenticated ? (
                <Link
                  to="/login"
                  className="text-gray-300 hover:text-white text-sm lg:text-base"
                >
                  Login
                </Link>
              ) : (
                <button
                  type="button"
                  onClick={handleLogout}
                  className="text-gray-300 hover:text-white text-sm lg:text-base"
                >
                  Logout
                </button>
              )}
            </div>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 text-gray-300 hover:text-white"
            onClick={() => setMobileMenuIsOpen((prev) => !prev)}
            aria-label="Toggle menu"
          >
            {mobileMenuIsOpen ? (
              <X className="w-5 h-5 sm:w-6 sm:h-6" />
            ) : (
              <MenuIcon className="w-5 h-5 sm:w-6 sm:h-6" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuIsOpen && (
        <div className="md:hidden bg-slate-900/95 backdrop-blur-lg border-t border-slate-800 animate-in slide-in-from-top duration-300">
          <div className="px-4 py-4 sm:py-6 space-y-3 sm:space-y-4">
            <Link
              to="/#features"
              onClick={closeMobile}
              className="block text-gray-300 hover:text-white text-sm lg:text-base"
            >
              Features
            </Link>

            <Link
              to="/genres"
              onClick={closeMobile}
              className="block text-gray-300 hover:text-white text-sm lg:text-base"
            >
              Popular
            </Link>

            <Link
              to="/watchlist"
              onClick={closeMobile}
              className="block text-gray-300 hover:text-white text-sm lg:text-base"
            >
              Watchlist
            </Link>

            {isAuthenticated ? (
              <button
                type="button"
                onClick={handleLogout}
                className="block w-full text-left text-gray-300 hover:text-white text-sm lg:text-base"
              >
                Logout
              </button>
            ) : (
              <Link
                to="/login"
                onClick={closeMobile}
                className="block text-gray-300 hover:text-white text-sm lg:text-base"
              >
                Login
              </Link>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
