import { BrowserRouter, Routes, Route } from "react-router-dom";

import ProtectedRoute from "./ProtectedRoute";
import RoleBasedRoute from "./RoleBasedRoute";

// Pages
import LoginPage from "../pages/LoginPage";
import SignupPage from "../pages/SignupPage";
import DashboardPage from "../pages/DashboardPage";
import TasksPage from "../pages/TasksPage";

import NotFoundPage from "../pages/NotFoundPage";

// Layout
import ProtectedLayout from "../components/layout/ProtectedLayout";

const AppRoutes = () => {
	return (
		<BrowserRouter>
			<Routes>
				{/* Public Routes */}
				<Route path="/login" element={<LoginPage />} />
				<Route path="/signup" element={<SignupPage />} />

				{/* Protected Routes */}
				<Route element={<ProtectedRoute />}>
					<Route element={<ProtectedLayout />}>
						<Route path="/dashboard" element={<DashboardPage />} />

						<Route path="/tasks" element={<TasksPage />} />

						{/* Admin + Manager only */}
						{/* <Route
							element={
								<RoleBasedRoute
									allowedRoles={["admin", "manager"]}
								/>
							}
						>
							
						</Route> */}
					</Route>
				</Route>

				{/* Default redirect */}
				<Route path="/" element={<LoginPage />} />

				{/* Catch all */}
				<Route path="*" element={<NotFoundPage />} />
			</Routes>
		</BrowserRouter>
	);
};

export default AppRoutes;
