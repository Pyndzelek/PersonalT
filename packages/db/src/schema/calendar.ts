import { index, pgEnum, pgTable, text, timestamp } from "drizzle-orm/pg-core";
import { user } from "./auth";
import { relations } from "drizzle-orm";

export const appointmentStatusEnum = pgEnum("appointment_status", [
  "pending",
  "confirmed",
  "cancelled",
  "completed",
]);

export const appointment = pgTable(
  "appointment",
  {
    id: text("id")
      .primaryKey()
      .$defaultFn(() => crypto.randomUUID()),
    trainerId: text("trainer_id")
      .notNull()
      .references(() => user.id, { onDelete: "cascade" }),
    clientId: text("client_id")
      .notNull()
      .references(() => user.id, { onDelete: "cascade" }),

    startTime: timestamp("start_time").notNull(),
    endTime: timestamp("end_time").notNull(),

    status: appointmentStatusEnum("status").default("pending").notNull(),
    notes: text("notes"),

    createdAt: timestamp("created_at").defaultNow(),
  },
  (t) => ({
    trainerTimeIdx: index("appt_trainer_time_idx").on(t.trainerId, t.startTime),
  }),
);

export const appointmentRelations = relations(appointment, ({ one }) => ({
  trainer: one(user, {
    fields: [appointment.trainerId],
    references: [user.id],
    relationName: "trainer_appts",
  }),
  client: one(user, {
    fields: [appointment.clientId],
    references: [user.id],
    relationName: "client_appts",
  }),
}));
