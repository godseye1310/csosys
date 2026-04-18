// import React from "react";
import LoginForm from "../components/auth/LoginForm";
import { Container, Paper } from "@mui/material";

const LoginPage = () => {
	return (
		<Container maxWidth="sm">
			<Paper sx={{ p: 4, mt: 8 }}>
				<LoginForm />
			</Paper>
		</Container>
	)
}

export default LoginPage;
