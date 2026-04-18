import { Box } from "@mui/material";
import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";

const ProtectedLayout = () => {
	return (
		<Box display="flex">
			{/* Sidebar */}
			<Sidebar />

			{/* Main Content */}
			<Box flex={1}>
				<Navbar />

				<Box p={3}>
					<Outlet />
				</Box>
			</Box>
		</Box>
	);
};

export default ProtectedLayout;
