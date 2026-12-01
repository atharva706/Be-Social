import { Route, Routes } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import { MotionConfig } from "framer-motion";
import Home from "./Pages/Home";
import Layout from "./Components/Layout";
import { GuestRoute, ProtectedRoute } from "./Components/ProtectedRoute";
import Login from "./Pages/Login";
import Signup from "./Pages/Signup";
import VerifyEmail from "./Pages/VerifyEmail";
import ForgotPassword from "./Pages/ForgotPassword";
import ResetPassword from "./Pages/ResetPassword";
import Dashboard from "./Pages/Dashboard";
import AIComposer from "./Pages/AIComposer";
import Schedule from "./Pages/Scheduler";
import Accounts from "./Pages/Accounts";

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
            </Routes>
        </MotionConfig>
    );
}

export default App;
