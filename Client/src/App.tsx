import { lazy, Suspense } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import { MotionConfig } from "framer-motion";
import Layout from "./Components/Layout";
import { FullScreenLoader, GuestRoute, ProtectedRoute } from "./Components/ProtectedRoute";

const Home = lazy(() => import("./Pages/Home"));
const Login = lazy(() => import("./Pages/Login"));
const Signup = lazy(() => import("./Pages/Signup"));
const VerifyEmail = lazy(() => import("./Pages/VerifyEmail"));
const ForgotPassword = lazy(() => import("./Pages/ForgotPassword"));
const ResetPassword = lazy(() => import("./Pages/ResetPassword"));
const Dashboard = lazy(() => import("./Pages/Dashboard"));
const AIComposer = lazy(() => import("./Pages/AIComposer"));
const Schedule = lazy(() => import("./Pages/Scheduler"));
const Accounts = lazy(() => import("./Pages/Accounts"));

function App() {
    return (
        <MotionConfig reducedMotion="user">
            <Toaster
                position="top-right"
                toastOptions={{
                    style: {
                        background: "var(--ds-bg-surface)",
                        color: "var(--ds-text-primary)",
                        border: "1px solid var(--ds-border-subtle)",
                        boxShadow: "var(--ds-shadow-md)",
                        borderRadius: "var(--ds-radius-control)",
                    },
                }}
            />
            <Suspense fallback={<FullScreenLoader />}>
                <Routes>
                    <Route path="/" element={<Home />} />

                    <Route element={<GuestRoute />}>
                        <Route path="/login" element={<Login />} />
                        <Route path="/signup" element={<Signup />} />
                        <Route path="/verify-email" element={<VerifyEmail />} />
                        <Route path="/forgot-password" element={<ForgotPassword />} />
                        <Route path="/reset-password/:token" element={<ResetPassword />} />
                    </Route>

                    <Route element={<ProtectedRoute />}>
                        <Route element={<Layout />}>
                            <Route path="/dashboard" element={<Dashboard />} />
                            <Route path="/accounts" element={<Accounts />} />
                            <Route path="/schedule" element={<Schedule />} />
                            <Route path="/ai-composer" element={<AIComposer />} />
                        </Route>
                    </Route>

                    <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
            </Suspense>
        </MotionConfig>
    );
}

export default App;
