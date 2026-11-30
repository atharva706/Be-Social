import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const FullScreenLoader = () => (
    <div className="flex h-screen items-center justify-center bg-slate-50">
        <div className="size-8 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin" />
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
