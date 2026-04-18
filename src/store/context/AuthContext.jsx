import { createContext, useContext, useEffect, useState } from "react";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
	const [user, setUser] = useState(null);
	const [accessToken, setAccessToken] = useState(null);

	// Load from localStorage on app start
	useEffect(() => {
		const storedUser = localStorage.getItem("user");
		const storedToken = localStorage.getItem("accessToken");

		if (storedUser && storedToken) {
			setUser(JSON.parse(storedUser));
			setAccessToken(storedToken);
		}
	}, []);

	const login = ({ user, token }) => {
		setUser(user);
		setAccessToken(token);

		localStorage.setItem("user", JSON.stringify(user));
		localStorage.setItem("accessToken", token);
	};

	const logout = () => {
		setUser(null);
		setAccessToken(null);

		localStorage.removeItem("user");
		localStorage.removeItem("accessToken");
	};

	return (
		<AuthContext.Provider
			value={{
				user,
				role: user?.role,
				accessToken,
				isAuthenticated: !!user,
				login,
				logout,
			}}
		>
			{children}
		</AuthContext.Provider>
	);
};

// Hook
export const useAuth = () => useContext(AuthContext);
