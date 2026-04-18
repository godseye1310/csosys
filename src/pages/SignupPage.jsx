// import React from "react";
import { Container, Paper } from "@mui/material";
import SignupForm from "../components/auth/SignupForm";

const SignupPage = () => {
	return (
		<Container maxWidth="sm">
			<Paper sx={{ p: 4, mt: 8 }}>
				<SignupForm />
			</Paper>
		</Container>
	);
};

export default SignupPage;
