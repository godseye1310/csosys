import { BrowserRouter, Routes, Route } from "react-router-dom";

import ProtectedRoute from "./ProtectedRoute";
import RoleBasedRoute from "./RoleBasedRoute";

// Pages
import LoginPage from "../pages/LoginPage";
import SignupPage from "../pages/SignupPage";
import DashboardPage from "../pages/DashboardPage";
import TasksPage from "../pages/TasksPage";
import UsersPage from "../pages/UserPage";

import NotFoundPage from "../pages/NotFoundPage";

// Layout
import ProtectedLayout from "../components/layout/ProtectedLayout";
import { useAuth } from "../store/context/AuthContext";
import PublicRoute from "./PublicRoute";
import { Navigate } from "react-router-dom";

const RootRedirect = () => {
	const { isAuthenticated } = useAuth();
	return isAuthenticated ? (
		<Navigate to="/dashboard" />
	) : (
		<Navigate to="/login" />
	);
};

const AppRoutes = () => {
	return (
		<BrowserRouter>
			<Routes>
				{/* Public Routes */}
				<Route
					path="/login"
					element={
						<PublicRoute>
							<LoginPage />
						</PublicRoute>
					}
				/>

				<Route
					path="/signup"
					element={
						<PublicRoute>
							<SignupPage />
						</PublicRoute>
					}
				/>

				{/* Protected Routes */}
				<Route element={<ProtectedRoute />}>
					<Route element={<ProtectedLayout />}>
						<Route path="/dashboard" element={<DashboardPage />} />

						<Route path="/tasks" element={<TasksPage />} />

						{/* Admin + Manager only */}
						<Route
							element={
								<RoleBasedRoute
									allowedRoles={["admin", "manager"]}
								/>
							}
						>
							<Route path="/users" element={<UsersPage />} />
						</Route>
					</Route>
				</Route>

				{/* Default redirect */}
				<Route path="/" element={<RootRedirect />} />

				{/* Catch all */}
				<Route path="*" element={<NotFoundPage />} />
			</Routes>
		</BrowserRouter>
	);
};

export default AppRoutes;
