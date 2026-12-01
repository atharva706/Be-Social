import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import {
  CalendarDaysIcon,
  LayoutDashboardIcon,
  LogOutIcon,
  UserIcon,
  Wand2Icon,
  XIcon,
} from "lucide-react";
import logo from "../assets/logo.png";
import { useAuth } from "../context/AuthContext";

const NAV_ITEMS = [
  { name: "Dashboard", icon: LayoutDashboardIcon, path: "/dashboard" },
  { name: "Accounts", icon: UserIcon, path: "/accounts" },
  { name: "Scheduler", icon: CalendarDaysIcon, path: "/schedule" },
  { name: "AI Composer", icon: Wand2Icon, path: "/ai-composer" },
];

const Sidebar = ({
  isOpen,
  setIsOpen,
}: {
  isOpen: boolean;
  setIsOpen: (val: boolean) => void;
}) => {
  const location = useLocation();
  const navigate = useNavigate();
  const { logout, user } = useAuth();

  const handleSignOut = async () => {
    setIsOpen(false);
    navigate("/", { replace: true });
    await logout();
  };

  return (
    <aside
      aria-label="Workspace navigation"
      className={`fixed inset-y-0 left-0 z-50 w-64 bg-[var(--ds-bg-surface)] border-r border-[var(--ds-border-subtle)] flex flex-col h-full transform transition-transform duration-200 ease-in-out md:relative md:translate-x-0 ${
        isOpen ? "translate-x-0" : "-translate-x-full"
      }`}
    >
      {/* Top brand accent */}
      <div
        aria-hidden="true"
        className="h-[2px] w-full bg-gradient-to-r from-[var(--ds-primary)] via-[var(--ds-primary)]/60 to-transparent"
      />

      {/* Brand */}
      <div className="px-5 py-4 flex items-center justify-between border-b border-[var(--ds-border-subtle)]">
        <Link
          to="/"
          onClick={() => setIsOpen(false)}
          className="group flex items-center gap-2.5 rounded-lg"
        >
          <span className="size-8 rounded-lg bg-[var(--ds-primary-soft)] border border-[var(--ds-primary-border)] flex items-center justify-center transition-transform duration-200 group-hover:scale-105">
            <img src={logo} alt="Be Social logo" className="size-5 object-contain" />
          </span>
          <span className="font-display text-lg font-extrabold tracking-tight text-[var(--ds-text-primary)]">
            Be <span className="text-[var(--ds-primary-text)]">Social</span>
          </span>
        </Link>

        <button
          type="button"
          onClick={() => setIsOpen(false)}
          aria-label="Close navigation sidebar"
          className="md:hidden inline-flex items-center justify-center size-8 rounded-lg text-[var(--ds-text-muted)] hover:text-[var(--ds-text-primary)] hover:bg-[var(--ds-bg-surface-muted)] cursor-pointer"
        >
          <XIcon className="size-4" aria-hidden="true" />
        </button>
      </div>

      {/* Nav section label */}
      <div className="px-5 pt-5 pb-2">
        <span className="text-[11px] font-semibold text-[var(--ds-text-muted)] uppercase tracking-wider">
          Workspace
        </span>
      </div>

      {/* Nav Links */}
      <nav className="flex-1 px-3 space-y-1">
        {NAV_ITEMS.map((item) => {
          const isActive = location.pathname === item.path;

          return (
            <NavLink
              key={item.name}
              to={item.path}
              end={item.path === "/dashboard"}
              onClick={() => setIsOpen(false)}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-150 border ${
                isActive
                  ? "bg-[var(--ds-primary-soft)] text-[var(--ds-primary-text)] border-[var(--ds-primary-border)]"
                  : "text-[var(--ds-text-secondary)] hover:bg-[var(--ds-bg-surface-muted)] border-transparent hover:text-[var(--ds-text-primary)]"
              }`}
            >
              <item.icon
                className={`size-4 shrink-0 ${
                  isActive ? "text-[var(--ds-primary-text)]" : "text-[var(--ds-text-muted)]"
                }`}
                aria-hidden="true"
              />
              <span>{item.name}</span>
              {isActive && (
                <span className="ml-auto w-1 h-4 rounded-full bg-[var(--ds-primary)]" />
              )}
            </NavLink>
          );
        })}
      </nav>

      {/* User Footer */}
      <div className="p-3.5 border-t border-[var(--ds-border-subtle)] space-y-1.5">
        <div className="flex items-center gap-3 p-2 rounded-xl bg-[var(--ds-bg-surface-muted)]/60">
          <div className="size-8 rounded-full bg-[var(--ds-primary)] flex items-center justify-center text-white text-xs font-semibold shrink-0">
            {user?.name?.charAt(0).toUpperCase() || "U"}
          </div>

          <div className="flex-1 min-w-0">
            <div className="text-sm font-medium text-[var(--ds-text-primary)] truncate">
              {user?.name || "User"}
            </div>
            <div className="text-xs text-[var(--ds-text-muted)] truncate">
              {user?.email || ""}
            </div>
          </div>
        </div>

        <button
          type="button"
          className="flex items-center gap-2.5 px-3 py-2 w-full rounded-lg text-sm font-medium text-[var(--ds-text-secondary)] hover:bg-[var(--ds-primary-soft)] hover:text-[var(--ds-primary-text)] transition-colors duration-150 cursor-pointer"
          onClick={handleSignOut}
        >
          <LogOutIcon className="size-4 shrink-0" aria-hidden="true" />
          <span>Sign Out</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
