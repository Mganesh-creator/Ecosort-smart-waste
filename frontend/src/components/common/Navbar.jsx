import React, { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { Recycle, LogOut, Menu, X } from "lucide-react";
import { useAuth } from "../../context/AuthContext";

const links = [
  { to: "/classify", label: "Classify" },
  { to: "/chatbot", label: "Chatbot" },
  { to: "/dashboard", label: "Dashboard" },
  { to: "/about", label: "About" },
];

export default function Navbar() {
  const { user, logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [open, setOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="bg-paper/95 backdrop-blur border-b border-mist sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 flex items-center justify-between h-16">
        <Link to="/" className="flex items-center gap-2 font-display font-semibold text-lg text-ink">
          <span className="w-8 h-8 rounded-full bg-moss text-paper flex items-center justify-center">
            <Recycle className="w-4 h-4" />
          </span>
          EcoSort AI
        </Link>

        <div className="hidden md:flex items-center gap-7 text-sm font-medium">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className={`transition-colors ${
                location.pathname === l.to ? "text-moss" : "text-ink/65 hover:text-moss"
              }`}
            >
              {l.label}
            </Link>
          ))}

          {isAuthenticated ? (
            <div className="flex items-center gap-4 pl-2 border-l border-mist">
              <span className="font-mono text-xs text-ink/50">{user.name?.split(" ")[0]}</span>
              <button onClick={handleLogout} className="flex items-center gap-1 text-clay hover:text-clay/80">
                <LogOut className="w-4 h-4" /> Logout
              </button>
            </div>
          ) : (
            <Link to="/login" className="btn-primary !py-2 !px-4 text-sm">
              Log in
            </Link>
          )}
        </div>

        <button className="md:hidden text-ink" onClick={() => setOpen(!open)} aria-label="Toggle menu">
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-mist bg-paper px-4 py-4 flex flex-col gap-4 text-sm font-medium">
          {links.map((l) => (
            <Link key={l.to} to={l.to} onClick={() => setOpen(false)} className="text-ink/70">
              {l.label}
            </Link>
          ))}
          {isAuthenticated ? (
            <button onClick={handleLogout} className="text-clay text-left">Logout</button>
          ) : (
            <Link to="/login" onClick={() => setOpen(false)} className="text-moss font-semibold">Log in</Link>
          )}
        </div>
      )}
    </nav>
  );
}
