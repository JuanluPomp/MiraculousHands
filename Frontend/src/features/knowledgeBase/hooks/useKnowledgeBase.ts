import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import * as knowledgeBaseService from "../services/knowledgeBase.service";
import type { KnowledgeBaseInput } from "../types/knowledgeBase.types";

const QUERY_KEY = ["knowledge-base"];

export function useKnowledgeBaseList() {
  return useQuery({ queryKey: QUERY_KEY, queryFn: knowledgeBaseService.listKnowledgeBase });
}

export function useCreateKnowledgeBase() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (input: KnowledgeBaseInput) => knowledgeBaseService.createKnowledgeBase(input),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: QUERY_KEY }),
  });
}

export function useUpdateKnowledgeBase() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, input }: { id: string; input: Partial<KnowledgeBaseInput> }) =>
      knowledgeBaseService.updateKnowledgeBase(id, input),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: QUERY_KEY }),
  });
}

export function useDeleteKnowledgeBase() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => knowledgeBaseService.deleteKnowledgeBase(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: QUERY_KEY }),
  });
}
