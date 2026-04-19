import {
	Box,
	Typography,
	Paper,
	Select,
	MenuItem,
	TableContainer,
	Table,
	TableHead,
	TableRow,
	TableCell,
	TableBody,
	Avatar,
} from "@mui/material";
import { useUsers } from "../hooks/useUsers";
import { useAuth } from "../store/context/AuthContext";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateUserRoleApi } from "../store/services/userServices";
import toast from "react-hot-toast";

const UsersPage = () => {
	const { role } = useAuth();
	const queryClient = useQueryClient();

	const { data: users = [] } = useUsers(["admin", "manager"].includes(role));

	const mutation = useMutation({
		mutationFn: ({ id, role }) => updateUserRoleApi(id, role),
		onSuccess: () => {
			toast.success("Role updated");
			queryClient.invalidateQueries(["users"]);
		},
	});

	if (!["admin", "manager"].includes(role)) {
		return <Typography>Unauthorized</Typography>;
	}

	return (
		<Box>
			<Typography
				variant="h5"
				sx={{
					mb: 2,
					fontWeight: 600,
				}}
			>
				Users
			</Typography>

			<TableContainer
				component={Paper}
				sx={{
					borderRadius: 2,
					boxShadow: 1,
					overflow: "hidden",
				}}
			>
				<Table size="small" sx={{ minWidth: 600 }}>
					<TableHead>
						<TableRow sx={{ backgroundColor: "background.paper" }}>
							<TableCell
								sx={{
									fontWeight: 700,
									color: "text.secondary",
								}}
							>
								User
							</TableCell>
							<TableCell
								sx={{
									fontWeight: 700,
									color: "text.secondary",
								}}
							>
								Email
							</TableCell>
							<TableCell
								sx={{
									fontWeight: 700,
									color: "text.secondary",
								}}
							>
								Role
							</TableCell>
							<TableCell
								align="right"
								sx={{
									fontWeight: 700,
									color: "text.secondary",
								}}
							></TableCell>
						</TableRow>
					</TableHead>

					<TableBody>
						{users.length === 0 ? (
							<TableRow>
								<TableCell
									colSpan={4}
									sx={{ py: 4, textAlign: "center" }}
								>
									<Typography color="text.secondary">
										No users found
									</Typography>
								</TableCell>
							</TableRow>
						) : (
							users.map((user) => (
								<TableRow
									key={user._id}
									hover
									sx={{
										"&:hover": {
											backgroundColor: "action.hover",
										},
										"& .MuiTableCell-root": {
											borderBottom: "none",
										},
									}}
								>
									<TableCell
										sx={{
											display: "flex",
											alignItems: "center",
											gap: 2,
										}}
									>
										<Avatar
											sx={{
												width: 36,
												height: 36,
												bgcolor: "primary.main",
											}}
										>
											{user.name
												?.charAt(0)
												?.toUpperCase()}
										</Avatar>
										<Box>
											<Typography
												sx={{ fontWeight: 600 }}
											>
												{user.name}
											</Typography>
											<Typography
												variant="body2"
												sx={{
													color: "text.secondary",
													fontSize: 12,
												}}
											>
												{user.email}
											</Typography>
										</Box>
									</TableCell>

									<TableCell sx={{ color: "text.secondary" }}>
										{user.email}
									</TableCell>

									<TableCell>
										{role === "admin" ? (
											<Select
												size="small"
												value={user.role}
												onChange={(e) =>
													mutation.mutate({
														id: user._id,
														role: e.target.value,
													})
												}
												sx={{ minWidth: 120 }}
											>
												<MenuItem value="admin">
													Admin
												</MenuItem>
												<MenuItem value="manager">
													Manager
												</MenuItem>
												<MenuItem value="user">
													User
												</MenuItem>
											</Select>
										) : (
											<Typography
												variant="caption"
												sx={{ color: "text.secondary" }}
											>
												{user.role}
											</Typography>
										)}
									</TableCell>

									<TableCell align="right">
										<Typography
											variant="body2"
											sx={{ color: "text.secondary" }}
										>
											{/* reserved for future actions */}
										</Typography>
									</TableCell>
								</TableRow>
							))
						)}
					</TableBody>
				</Table>
			</TableContainer>
		</Box>
	);
};

export default UsersPage;
