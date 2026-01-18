import { createInsertSchema, createSelectSchema } from "drizzle-zod";
import { appointment } from "../schema/calendar";
import { z } from "zod";

export const appointmentSelectSchema = createSelectSchema(appointment);

export const appointmentCreateSchema = createInsertSchema(appointment, {
  startTime: z.coerce.date(),
  endTime: z.coerce.date(),
}).omit({
  id: true,
  createdAt: true,
  status: true,
});

export const appointmentUpdateSchema = createInsertSchema(appointment, {
  startTime: z.coerce.date().optional(),
  endTime: z.coerce.date().optional(),
})
  .pick({
    startTime: true,
    endTime: true,
    status: true,
    notes: true,
  })
  .partial();

export type Appointment = z.infer<typeof appointmentSelectSchema>;
export type NewAppointment = z.infer<typeof appointmentCreateSchema>;
