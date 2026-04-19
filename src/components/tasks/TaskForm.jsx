import { Box, Button, TextField, MenuItem } from "@mui/material";
import { useForm } from "react-hook-form";
import { useAuth } from "../../store/context/AuthContext";
import { useUsers } from "../../hooks/useUsers";

const TaskForm = ({ onSubmit, isSubmitting }) => {
	const { role } = useAuth();

	const canAssign = ["admin", "manager"].includes(role);
	const { data: users = [] } = useUsers(canAssign);

	const { register, handleSubmit, reset } = useForm();

	const submitHandler = (data) => {
		onSubmit(data);
		reset();
	};

	return (
		<Box
			component="form"
			onSubmit={handleSubmit(submitHandler)}
			sx={{ display: "flex", flexDirection: "column", gap: 2 }}
		>
			<TextField
				label="Title"
				fullWidth
				{...register("title", { required: true })}
			/>

			<TextField
				label="Description"
				fullWidth
				multiline
				rows={3}
				{...register("description")}
			/>

			{canAssign && (
				<TextField select label="Assign To" {...register("assignedTo")}>
					{users.map((user) => (
						<MenuItem key={user._id} value={user._id}>
							{user.name}
						</MenuItem>
					))}
				</TextField>
			)}

			<Button
				type="submit"
				variant="contained"
				disabled={isSubmitting}
				color="secondary"
			>
				{isSubmitting ? "Creating..." : "Create Task"}
			</Button>
		</Box>
	);
};

export default TaskForm;
