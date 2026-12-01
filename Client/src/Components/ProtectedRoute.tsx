import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export const FullScreenLoader = () => (
  <div className="flex h-screen items-center justify-center bg-[var(--ds-bg-canvas)]">
    <div
      role="status"
      aria-label="Loading workspace"
      className="size-8 border-[3px] border-[var(--ds-primary)] border-t-transparent rounded-full animate-spin"
    />
  </div>
);

export const ProtectedRoute = () => {
  const { isAuthenticated, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return <FullScreenLoader />;
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return <Outlet />;
};

export const GuestRoute = () => {
  const { isAuthenticated, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return <FullScreenLoader />;
  }

  if (isAuthenticated) {
    const destination =
      (location.state as { from?: { pathname?: string } } | null)?.from?.pathname ||
      "/dashboard";
    return <Navigate to={destination} replace />;
  }

  return <Outlet />;
};
