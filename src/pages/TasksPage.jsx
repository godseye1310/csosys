// import React from "react";
import { useState } from "react";
import {
	Box,
	Typography,
	CircularProgress,
	Paper,
	Chip,
	Grid,
	Button,
	Modal,
} from "@mui/material";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createTaskApi, getTasksApi } from "../store/services/taskServices.js";
import { useAuth } from "../store/context/AuthContext.jsx";
import toast from "react-hot-toast";
import TaskForm from "../components/tasks/TaskForm.jsx";
import TaskCard from "../components/tasks/TaskCard.jsx";

const modalStyle = {
	position: "absolute",
	top: "50%",
	left: "50%",
	transform: "translate(-50%, -50%)",
	width: 400,
	bgcolor: "white",
	p: 3,
	borderRadius: 2,
};

const TasksPage = () => {
	const [open, setOpen] = useState(false);
	const queryClient = useQueryClient();
	const { role } = useAuth();

	const { data, isLoading, isError } = useQuery({
		queryKey: ["tasks"],
		queryFn: async () => {
			const res = await getTasksApi();
			return res.data;
		},
	});

	// Create task mutation
	const { mutate, isPending } = useMutation({
		mutationFn: createTaskApi,
		onSuccess: () => {
			toast.success("Task created");
			queryClient.invalidateQueries(["tasks"]);
			setOpen(false);
		},
		onError: () => {
			toast.error("Failed to create task");
		},
	});

	const canCreate = ["admin", "manager"].includes(role);

	if (isLoading)
		return (
			<Box sx={{ display: "flex", justifyContent: "center", mt: 6 }}>
				<CircularProgress />
			</Box>
		);
	if (isError)
		return (
			<Typography sx={{ color: "error.main" }}>
				Error loading tasks
			</Typography>
		);

	return (
		<>
			<Box sx={{ width: "100%", maxWidth: 1100, py: 3 }}>
				<Box
					sx={{
						display: "flex",
						alignItems: "center",
						justifyContent: "space-between",
						mb: 2,
					}}
				>
					<Typography variant="h5" sx={{ fontWeight: 600 }}>
						Tasks
					</Typography>

					{canCreate && (
						<Button
							variant="contained"
							onClick={() => setOpen(true)}
							color="secondary"
						>
							Create Task
						</Button>
					)}
				</Box>

				<Grid
					container
					spacing={2}
					sx={
						{
							// display: "flex",
							// flexDirection: "column"
						}
					}
				>
					{data?.map((task) => (
						<TaskCard key={task._id} task={task} />
						// <Grid item key={task._id} xs={12} sm={6} md={4}>
						// 	<Paper
						// 		sx={{
						// 			p: 2,
						// 			minHeight: 140,
						// 			minWidth: 280,
						// 			maxWidth: 480,
						// 			display: "flex",
						// 			flexDirection: "column",
						// 			justifyContent: "space-between",
						// 			borderRadius: 2,
						// 			boxShadow: "var(--shadow)",
						// 			bgcolor: "var(--surface)",
						// 		}}
						// 	>
						// 		<Box>
						// 			<Typography
						// 				variant="h6"
						// 				noWrap
						// 				sx={{ fontWeight: 700 }}
						// 			>
						// 				{task.title}
						// 			</Typography>
						// 			<Typography
						// 				variant="body2"
						// 				sx={{
						// 					color: "var(--muted)",
						// 					mt: 1,
						// 					minHeight: 44,
						// 				}}
						// 			>
						// 				{task.description}
						// 			</Typography>
						// 		</Box>

						// 		<Box
						// 			sx={{
						// 				display: "flex",
						// 				justifyContent: "space-between",
						// 				alignItems: "center",
						// 				mt: 2,
						// 			}}
						// 		>
						// 			<Chip
						// 				label={task.status}
						// 				size="small"
						// 				sx={{
						// 					textTransform: "capitalize",
						// 					bgcolor:
						// 						task.status?.toLowerCase() ===
						// 						"completed"
						// 							? "success.main"
						// 							: task.status?.toLowerCase() ===
						// 								  "in-progress"
						// 								? "warning.main"
						// 								: "grey.400",
						// 					color: "#fff",
						// 					fontWeight: 600,
						// 				}}
						// 			/>

						// 			<Typography
						// 				variant="caption"
						// 				sx={{ color: "var(--muted)" }}
						// 			>
						// 				{new Date(
						// 					task.createdAt,
						// 				).toLocaleDateString()}
						// 			</Typography>
						// 		</Box>
						// 	</Paper>
						// </Grid>
					))}
				</Grid>
			</Box>

			{/* Modal */}
			<Modal open={open} onClose={() => setOpen(false)}>
				<Box sx={modalStyle}>
					<Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
						Create Task
					</Typography>

					<TaskForm
						onSubmit={(data) => mutate(data)}
						isSubmitting={isPending}
					/>
				</Box>
			</Modal>
		</>
	);
};

export default TasksPage;
