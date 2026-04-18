import { Box, Button, TextField, Typography } from "@mui/material";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { loginSchema } from "../../utils/formValidationSchema.js";
import { loginApi } from "../../store/services/authServices";
import { useAuth } from "../../store/context/AuthContext.jsx";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

const LoginForm = () => {
	const { login } = useAuth();
	const navigate = useNavigate();

	const {
		register,
		handleSubmit,
		formState: { errors, isSubmitting },
	} = useForm({
		resolver: yupResolver(loginSchema),
	});

	const onSubmit = async (data) => {
		try {
			const res = await loginApi(data);

			const { user, token } = res.data;

			login({ user, token });

			toast.success("Login successful 🎉");

			navigate("/dashboard");
		} catch (err) {
			toast.error(err?.response?.data?.message || "Login failed");
		}
	};

	return (
		<Box component="form" onSubmit={handleSubmit(onSubmit)} sx={{ mt: 2 }}>
			<Typography variant="h5" mb={2}>
				Login
			</Typography>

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
				{isSubmitting ? "Logging in..." : "Login"}
			</Button>
			<br />
			<br />
			<Typography variant="body2" mt={2} textAlign="center">
				Don't have an account? <Link to="/signup">Signup</Link>
			</Typography>
		</Box>
	);
};

export default LoginForm;
