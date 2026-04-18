import apiHandler from "../network/apiHandler";

export const signupApi = (data) => apiHandler.post("/auth/signup", data);
export const loginApi = (data) => apiHandler.post("/auth/login", data);
