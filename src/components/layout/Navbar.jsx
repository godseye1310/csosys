import { Box, Button, Typography } from "@mui/material";
import { useAuth } from "../../store/context/AuthContext";
import { useNavigate } from "react-router-dom";

const Navbar = () => {
	const { user, logout } = useAuth();
	const navigate = useNavigate();

	const handleLogout = () => {
		logout();
		navigate("/login");
	};

	return (
		<Box
			sx={{
				height: 60,
				borderBottom: "1px solid #ddd",
				display: "flex",
				alignItems: "center",
				justifyContent: "space-between",
				px: 3,
			}}
		>
			<Typography variant="h6">Smart Ops System</Typography>

			<Box display="flex" alignItems="center" gap={2}>
				<Typography variant="body2">
					{user?.name} ({user?.role})
				</Typography>
				<Button variant="outlined" size="small" onClick={handleLogout}>
					Logout
				</Button>
			</Box>
		</Box>
	);
};

export default Navbar;
