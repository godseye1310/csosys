import { Box, List, ListItemButton, ListItemText } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../store/context/AuthContext";

const Sidebar = () => {
	const navigate = useNavigate();
	const { role } = useAuth();

	const menuItems = [
		{
			label: "Dashboard",
			path: "/dashboard",
			roles: ["admin", "manager", "user"],
		},
		{ label: "Tasks", path: "/tasks", roles: ["admin", "manager", "user"] },
		{
			label: "Activity Logs",
			path: "/activity-logs",
			roles: ["admin", "manager"],
		},
	];

	return (
		<Box
			sx={{
				width: 220,
				height: "100vh",
				borderRight: "1px solid #ddd",
				p: 2,
			}}
		>
			<List>
				{menuItems
					.filter((item) => item.roles.includes(role))
					.map((item) => (
						<ListItemButton
							key={item.path}
							onClick={() => navigate(item.path)}
						>
							<ListItemText primary={item.label} />
						</ListItemButton>
					))}
			</List>
		</Box>
	);
};

export default Sidebar;
