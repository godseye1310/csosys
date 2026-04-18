import * as yup from "yup";

export const signupSchema = yup.object({
	name: yup.string().required("Name is required"),
	email: yup.string().email("Invalid email").required("Email is required"),
	password: yup
		.string()
		.min(6, "Minimum 6 characters")
		.required("Password is required"),
	role: yup
		.string()
		.oneOf(["admin", "manager", "user"])
		.required("Role is required"),
});

export const loginSchema = yup.object({
	email: yup.string().email("Invalid email").required("Email required"),
	password: yup.string().required("Password required"),
});
