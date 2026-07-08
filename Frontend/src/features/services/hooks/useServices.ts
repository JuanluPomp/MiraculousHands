import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import * as serviceService from "../services/service.service";
import type { ServiceInput } from "../types/service.types";

const ADMIN_QUERY_KEY = ["services", "admin"];
export const PUBLIC_QUERY_KEY = ["services", "public"];

export function useServiceListAdmin() {
  return useQuery({ queryKey: ADMIN_QUERY_KEY, queryFn: serviceService.listServicesAdmin });
}

export function useServiceListPublic() {
  return useQuery({ queryKey: PUBLIC_QUERY_KEY, queryFn: serviceService.listServicesPublic });
}

export function useCreateService() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (input: ServiceInput) => serviceService.createService(input),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["services"] }),
  });
}

export function useUpdateService() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, input }: { id: string; input: Partial<ServiceInput & { isActive: boolean }> }) =>
      serviceService.updateService(id, input),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["services"] }),
  });
}

export function useDeleteService() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => serviceService.deleteService(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["services"] }),
  });
}
