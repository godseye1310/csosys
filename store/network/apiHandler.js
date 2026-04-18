import axios from "axios";

const apiHandler = axios.create({
	baseURL: import.meta.env.VITE_API_BACKEND_URL || "http://localhost:5170/api",
});

// attach token
apiHandler.interceptors.request.use((config) => {
	const token = localStorage.getItem("accessToken");
	if (token) {
		config.headers.Authorization = `Bearer ${token}`;
	}
	return config;
});

export default apiHandler;
