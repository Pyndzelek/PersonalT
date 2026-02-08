import { useQuery } from "@tanstack/react-query";
import { client } from "@/lib/client";

export type ClientListItem = {
  id: string;
  name: string;
  email: string;
  image: string | null;
  activePlan: {
    id: string;
    title: string;
  } | null;
};

export function useClients() {
  return useQuery<ClientListItem[]>({
    queryKey: ["clients", "list"],
    queryFn: async () => {
      const res = await client.api.clients.$get();

      if (!res.ok) {
        throw new Error("Failed to fetch clients");
      }

      const data = await res.json();
      return data;
    },
    placeholderData: (previousData) => previousData,
    staleTime: 1000 * 60 * 5,
  });
}
