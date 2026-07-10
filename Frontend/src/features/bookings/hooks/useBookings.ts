import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import * as bookingService from "../services/booking.service";
import type { BookingPayload, UpdateBookingInput } from "../types/booking.types";

const ADMIN_QUERY_KEY = ["bookings", "admin"];

export function useBookingListAdmin() {
  return useQuery({ queryKey: ADMIN_QUERY_KEY, queryFn: bookingService.listBookingsAdmin });
}

export function useCreateBookingAdmin() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: BookingPayload) => bookingService.createBooking(payload),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ADMIN_QUERY_KEY }),
  });
}

export function useUpdateBooking() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, input }: { id: string; input: UpdateBookingInput }) =>
      bookingService.updateBooking(id, input),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ADMIN_QUERY_KEY }),
  });
}

export function useDeleteBooking() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => bookingService.deleteBooking(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ADMIN_QUERY_KEY }),
  });
}
