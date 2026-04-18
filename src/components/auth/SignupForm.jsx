import { Box, Button, TextField, Typography, MenuItem } from "@mui/material";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { signupSchema } from "../../utils/formValidationSchema.js";
import { signupApi } from "../../store/services/authServices.js";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

const SignupForm = () => {
	const navigate = useNavigate();

	const {
		register,
		handleSubmit,
		formState: { errors, isSubmitting },
	} = useForm({
		resolver: yupResolver(signupSchema),
	});

	const onSubmit = async (data) => {
		try {
			await signupApi(data);

			toast.success("Signup successful! Please login.");

			navigate("/login");
		} catch (err) {
			toast.error(err?.response?.data?.message || "Signup failed");
		}
	};

	return (
		<Box component="form" onSubmit={handleSubmit(onSubmit)} sx={{ mt: 2 }}>
			<Typography variant="h5" mb={2}>
				Signup
			</Typography>

			<TextField
				fullWidth
				label="Name"
				margin="normal"
				{...register("name")}
				error={!!errors.name}
				helperText={errors.name?.message}
			/>

			<TextField
				fullWidth
				label="Email"
				margin="normal"
				{...register("email")}
				error={!!errors.email}
				helperText={errors.email?.message}
			/>

			<TextField
				fullWidth
				label="Password"
				type="password"
				margin="normal"
				{...register("password")}
				error={!!errors.password}
				helperText={errors.password?.message}
			/>

			<Button
				type="submit"
				variant="contained"
				fullWidth
				sx={{ mt: 2 }}
				disabled={isSubmitting}
			>
				{isSubmitting ? "Creating..." : "Signup"}
			</Button>
			<br />
			<br />
			<Typography variant="body2" mt={2} textAlign="center">
				Already have an account? <Link to="/login">Login</Link>
			</Typography>
		</Box>
	);
};

export default SignupForm;
