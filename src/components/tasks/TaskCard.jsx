import {
	Paper,
	Typography,
	Box,
	Button,
	MenuItem,
	Select,
	Chip,
} from "@mui/material";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import {
	assignTaskApi,
	updateTaskStatusApi,
} from "../../store/services/taskServices";
import { useAuth } from "../../store/context/AuthContext";
import { useUsers } from "../../hooks/useUsers";
import toast from "react-hot-toast";

const TaskCard = ({ task }) => {
	const { role, user } = useAuth();
	const queryClient = useQueryClient();

	const canAssign = ["admin", "manager"].includes(role);
	const canUpdateStatus = role === "admin" || task.assignedTo?._id === user?._id;

	const { data: users = [] } = useUsers(canAssign);

	const statusColor = (status) =>
		status === "done" ? "success.main" : status === "in-progress" ? "warning.main" : "primary.main";

	const capitalize = (s) => (s ? s.replace(/(^|-)(\w)/g, (m) => m.toUpperCase()) : "");

	// Status update
	const statusMutation = useMutation({
		mutationFn: ({ id, status }) => updateTaskStatusApi(id, status),
		onSuccess: () => {
			toast.success("Status updated");
			queryClient.invalidateQueries(["tasks"]);
		},
	});

	// Assign task
	const assignMutation = useMutation({
		mutationFn: ({ id, assignedTo }) => assignTaskApi(id, assignedTo),
		onSuccess: () => {
			toast.success("Task assigned");
			queryClient.invalidateQueries(["tasks"]);
		},
	});

	return (
		<Paper
			sx={{
				p: 2,
				mb: 2,
				borderRadius: 2,
				display: "flex",
				flexDirection: "column",
				justifyContent: "space-between",
				minHeight: 180,
				boxShadow: "var(--shadow)",
				bgcolor: "var(--surface)",
			}}
		>
			<Box>
				<Typography variant="h6" sx={{ fontWeight: 700, mb: 1, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
					{task.title}
				</Typography>

				<Typography variant="body2" sx={{ color: "var(--muted)", mb: 2, minHeight: 48 }}>
					{task.description}
				</Typography>
			</Box>

			<Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 1, mt: 1 }}>
				<Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
					{/* STATUS */}
					{canUpdateStatus ? (
						<Select
							size="small"
							value={task.status}
							onChange={(e) =>
								statusMutation.mutate({
									id: task._id,
									status: e.target.value,
								})
							}
							sx={{
								minWidth: 120,
								bgcolor: statusColor(task.status),
								color: "#fff",
								borderRadius: 1,
								'& .MuiSelect-select': { py: 0.5, display: 'flex', alignItems: 'center' },
								'& svg': { color: 'rgba(255,255,255,0.9)' },
							}}
							renderValue={(val) => <Chip label={capitalize(val)} size="small" sx={{ bgcolor: 'transparent', color: '#fff', fontWeight: 700 }} />}
						>
							<MenuItem value="todo">Todo</MenuItem>
							<MenuItem value="in-progress">In Progress</MenuItem>
							<MenuItem value="done">Done</MenuItem>
						</Select>
					) : (
						<Chip label={capitalize(task.status)} size="small" sx={{ bgcolor: statusColor(task.status), color: '#fff', fontWeight:700, minWidth: 96 }} />
					)}

					{/* ASSIGN */}
					{canAssign && (
						<Select
							size="small"
							value={task.assignedTo?._id || ""}
							displayEmpty
							onChange={(e) =>
								assignMutation.mutate({
									id: task._id,
									assignedTo: e.target.value,
								})
							}
							sx={{ minWidth: 160 }}
							renderValue={() => task.assignedTo?.name || 'Unassigned'}
						>
							<MenuItem value="">Unassigned</MenuItem>
							{users.map((u) => (
								<MenuItem key={u._id} value={u._id}>
									{u.name}
								</MenuItem>
							))}
						</Select>
					)}
				</Box>

				<Box>
					{/* {role !== "user" && (
						<Button size="small" sx={{ textTransform: 'none', borderRadius: 1, borderColor: 'var(--border)' }} variant="outlined">
							Update
						</Button>
					)} */}
				</Box>
			</Box>
		</Paper>
	);
};

export default TaskCard;
