import { Box, IconButton, Typography, Avatar } from "@mui/material";
import LogoutIcon from "@mui/icons-material/Logout";
import CircleIcon from "@mui/icons-material/Circle";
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
				height: 64,
				borderBottom: "1px solid var(--border)",
				display: "flex",
				alignItems: "center",
				justifyContent: "space-between",
				px: 3,
				bgcolor: "var(--navbar-bg)",
			}}
		>
			<Box
				sx={{
					display: "flex",
					alignItems: "center",
					gap: 1.5,
					flexDirection: "row",
					whiteSpace: "nowrap",
				}}
			>
				<CircleIcon
					sx={{
						color: "var(--primary)",
						fontSize: 16,
						verticalAlign: "middle",
					}}
				/>
				<Typography
					variant="h6"
					noWrap
					sx={{
						fontWeight: 600,
						color: "var(--text-h)",
						display: "inline-flex",
						alignItems: "center",
					}}
				>
					Smart Ops System
				</Typography>
			</Box>

			<Box
				sx={{
					minHeight: 64,
					display: "flex",
					alignItems: "center",
					flexDirection: "row",
					gap: 1.5,
					whiteSpace: "nowrap",
				}}
			>
				<Box
					sx={{
						display: "flex",
						flexDirection: "column",
						justifyContent: "center",
						alignItems: "flex-end",
						minWidth: 0,
					}}
				>
					<Typography
						variant="body2"
						sx={{ fontWeight: 600, lineHeight: 1 }}
					>
						{user?.name}
					</Typography>
					<Typography
						variant="caption"
						sx={{ color: "var(--muted)", lineHeight: 1 }}
					>
						{user?.role}
					</Typography>
				</Box>

				<Avatar
					sx={{
						bgcolor: "var(--primary)",
						width: 36,
						height: 36,
						alignSelf: "center",
						flexShrink: 0,
					}}
				>
					{user?.name?.[0] ?? "U"}
				</Avatar>

				<IconButton
					aria-label="logout"
					onClick={handleLogout}
					size="small"
					sx={{ p: 0.5, alignSelf: "center", flexShrink: 0 }}
				>
					<LogoutIcon fontSize="small" />
				</IconButton>
			</Box>
		</Box>
	);
};

export default Navbar;
