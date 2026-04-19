import {
	Box,
	List,
	ListItemButton,
	ListItemText,
	ListItemIcon,
} from "@mui/material";
import DashboardIcon from "@mui/icons-material/Dashboard";
import AssignmentIcon from "@mui/icons-material/Assignment";
import GroupIcon from '@mui/icons-material/Group';
import HistoryIcon from "@mui/icons-material/History";
import { useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../../store/context/AuthContext";

const Sidebar = () => {
	const navigate = useNavigate();
	const location = useLocation();
	const { role } = useAuth();

	const menuItems = [
		{
			label: "Dashboard",
			path: "/dashboard",
			roles: ["admin", "manager", "user"],
			icon: <DashboardIcon />,
		},
		{
			label: "Tasks",
			path: "/tasks",
			roles: ["admin", "manager", "user"],
			icon: <AssignmentIcon />,
		},
		{
			label: "Users",
			path: "/users",
			roles: ["admin", "manager"],
			icon: <GroupIcon />,
		},
		{
			label: "Activity Logs",
			path: "/activity-logs",
			roles: ["admin", "manager"],
			icon: <HistoryIcon />,
		},
	];

	return (
		<Box
			sx={{
				width: 240,
				height: "100vh",
				borderRight: "1px solid var(--border)",
				p: 2,
				bgcolor: "var(--sidebar-bg)",
			}}
		>
			<List>
				{menuItems
					.filter((item) => item.roles.includes(role))
					.map((item) => {
						const active = location.pathname === item.path;
						return (
							<ListItemButton
								key={item.path}
								onClick={() => navigate(item.path)}
								sx={{
									borderRadius: 1,
									mb: 0.5,
									bgcolor: active
										? "var(--accent-bg)"
										: "transparent",
								}}
							>
								<ListItemIcon
									sx={{
										color: active
											? "var(--primary)"
											: "var(--muted)",
									}}
								>
									{item.icon}
								</ListItemIcon>
								<ListItemText
									primary={item.label}
									sx={{
										color: active
											? "var(--text-h)"
											: "var(--text)",
									}}
								/>
							</ListItemButton>
						);
					})}
			</List>
		</Box>
	);
};

export default Sidebar;
