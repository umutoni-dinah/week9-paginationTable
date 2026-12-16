import { useQuery } from "@tanstack/react-query"
import { fetchUsers } from "../../api/users"

export const userKeys = {
  all: ["users"],
  list: (params) => [...userKeys.all, params],
}

export function useUsers(params) {
  return useQuery({
    queryKey: userKeys.list(params),
    queryFn: () => fetchUsers(params),
    placeholderData: (previousData) => previousData,
  })
}