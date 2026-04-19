import { Box } from "@mui/material";
import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";

const ProtectedLayout = () => {
	return (
		<Box sx={{ display: "flex" }}>
			{/* Sidebar */}
			<Sidebar sx={{ width: 256, flexShrink: 0 }} />

			{/* Main Content */}
			<Box sx={{ flex: 1 }}>
				<Navbar />

				<Box sx={{ p: 3 }}>
					<Outlet />
				</Box>
			</Box>
		</Box>
	);
};

export default ProtectedLayout;
