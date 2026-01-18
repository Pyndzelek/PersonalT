import { createInsertSchema, createSelectSchema } from "drizzle-zod";
import { message } from "../schema/message";
import { z } from "zod";

export const messageSelectSchema = createSelectSchema(message);

export const messageSendSchema = createInsertSchema(message).omit({
  id: true,
  createdAt: true,
  readAt: true,
});

export type Message = z.infer<typeof messageSelectSchema>;
export type SendMessageInput = z.infer<typeof messageSendSchema>;
