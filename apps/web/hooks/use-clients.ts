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

export type ClientPlan = {
  planId: string;
  title: string;
  description: string | null;
  isActive: boolean;
  createdAt: string;
};

export type ClientWithPlans = {
  id: string;
  name: string;
  email: string;
  image: string | null;
  plans: ClientPlan[];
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

export function useClient(clientId: string) {
  return useQuery<ClientWithPlans>({
    queryKey: ["clients", "detail", clientId],
    queryFn: async () => {
      const res = await client.api.clients[":id"].$get({
        param: { id: clientId },
      });

      if (!res.ok) {
        throw new Error("Failed to fetch client details");
      }

      const data = await res.json();
      return data;
    },
    enabled: !!clientId,
    staleTime: 1000 * 60 * 5,
  });
}
