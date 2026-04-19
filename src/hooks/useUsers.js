import { useQuery } from "@tanstack/react-query";
import { getUsersApi } from "../store/services/userServices.js";

export const useUsers = (enabled = true) => {
	return useQuery({
		queryKey: ["users"],
		queryFn: async () => {
			const res = await getUsersApi();
			return res.data;
		},
		enabled,
	});
};
