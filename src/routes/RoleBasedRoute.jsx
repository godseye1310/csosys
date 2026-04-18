import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../store/context/AuthContext";

const RoleBasedRoute = ({ allowedRoles }) => {
	const { role } = useAuth();

	if (!allowedRoles.includes(role)) {
		return <Navigate to="/dashboard" replace />;
	}

	return <Outlet />;
};

export default RoleBasedRoute;
