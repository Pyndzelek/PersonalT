import {
  pgTable,
  text,
  timestamp,
  boolean,
  integer,
  decimal,
  pgEnum,
  jsonb,
  index,
} from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";
import { user } from "./auth";
import { appointment } from "./calendar";
import { message } from "./message";

// EXERCISE LIBRARY

export const muscleGroupEnum = pgEnum("muscle_group", [
  "chest",
  "back",
  "shoulders",
  "biceps",
  "triceps",
  "forearms",
  "abs",
  "obliques",
  "quads",
  "hamstrings",
  "glutes",
  "calves",
  "full_body",
  "cardio",
  "other",
]);

export const exercise = pgTable(
  "exercise",
  {
    id: text("id")
      .primaryKey()
      .$defaultFn(() => crypto.randomUUID()),
    trainerId: text("trainer_id")
      .notNull()
      .references(() => user.id, { onDelete: "cascade" }),

    title: text("title").notNull(),
    description: text("description"),
    instructions: text("instructions"),
    primaryMuscleGroup: muscleGroupEnum("primary_muscle_group").notNull(),
    videoUrl: text("video_url"),

    isArchived: boolean("is_archived").notNull().default(false),
    createdAt: timestamp("created_at").notNull().defaultNow(),
    updatedAt: timestamp("updated_at").notNull().defaultNow(),
  },
  (t) => ({
    trainerIdx: index("ex_trainer_idx").on(t.trainerId),
  }),
);

// WORKOUT TEMPLATES

export const workoutTemplate = pgTable(
  "workout_template",
  {
    id: text("id")
      .primaryKey()
      .$defaultFn(() => crypto.randomUUID()),
    trainerId: text("trainer_id")
      .notNull()
      .references(() => user.id, { onDelete: "cascade" }),

    title: text("title").notNull(),
    description: text("description"),

    createdAt: timestamp("created_at").notNull().defaultNow(),
    updatedAt: timestamp("updated_at").notNull().defaultNow(),
  },
  (t) => ({
    trainerIdx: index("wt_trainer_idx").on(t.trainerId),
  }),
);

export const workoutTemplateExercise = pgTable("workout_template_exercise", {
  id: text("id")
    .primaryKey()
    .$defaultFn(() => crypto.randomUUID()),
  templateId: text("template_id")
    .notNull()
    .references(() => workoutTemplate.id, { onDelete: "cascade" }),
  exerciseId: text("exercise_id")
    .notNull()
    .references(() => exercise.id, { onDelete: "restrict" }),

  orderIndex: integer("order_index").notNull(),

  sets: integer("sets").notNull().default(3),
  reps: text("reps").notNull(),
  weight: decimal("weight", { precision: 10, scale: 2 }),
  tempo: text("tempo"),
  restSeconds: integer("rest_seconds"),
  rir: integer("rir"),
  notes: text("notes"),
});

// WORKOUT PLANS AND WORKOUTS

export const workoutPlan = pgTable(
  "workout_plan",
  {
    id: text("id")
      .primaryKey()
      .$defaultFn(() => crypto.randomUUID()),
    trainerId: text("trainer_id")
      .notNull()
      .references(() => user.id, { onDelete: "cascade" }),

    title: text("title").notNull(),
    description: text("description"),
    durationWeeks: integer("duration_weeks").notNull().default(8),
    isArchived: boolean("is_archived").notNull().default(false),

    createdAt: timestamp("created_at").notNull().defaultNow(),
    updatedAt: timestamp("updated_at").notNull().defaultNow(),
  },
  (t) => ({
    trainerIdx: index("wp_trainer_idx").on(t.trainerId),
  }),
);

export const workout = pgTable(
  "workout",
  {
    id: text("id")
      .primaryKey()
      .$defaultFn(() => crypto.randomUUID()),
    workoutPlanId: text("workout_plan_id")
      .notNull()
      .references(() => workoutPlan.id, { onDelete: "cascade" }),

    title: text("title").notNull(),
    description: text("description"),
    orderIndex: integer("order_index").notNull(),

    createdAt: timestamp("created_at").notNull().defaultNow(),
    updatedAt: timestamp("updated_at").notNull().defaultNow(),
  },
  (t) => ({
    planIdx: index("w_plan_idx").on(t.workoutPlanId),
  }),
);

export const workoutExercise = pgTable("workout_exercise", {
  id: text("id")
    .primaryKey()
    .$defaultFn(() => crypto.randomUUID()),
  workoutId: text("workout_id")
    .notNull()
    .references(() => workout.id, { onDelete: "cascade" }),
  exerciseId: text("exercise_id")
    .notNull()
    .references(() => exercise.id, { onDelete: "restrict" }),

  orderIndex: integer("order_index").notNull(),
  sets: integer("sets").notNull(),
  reps: text("reps").notNull(),

  weight: decimal("weight", { precision: 10, scale: 2 }),
  tempo: text("tempo"),
  restSeconds: integer("rest_seconds"),
  rir: integer("rir"),

  advancedConfig: jsonb("advanced_config"),
  notes: text("notes"),

  createdAt: timestamp("created_at").notNull().defaultNow(),
});

// CLIENT ASSIGNMENTS AND COMPLETION

export const clientWorkoutPlan = pgTable("client_workout_plan", {
  id: text("id")
    .primaryKey()
    .$defaultFn(() => crypto.randomUUID()),
  clientId: text("client_id")
    .notNull()
    .references(() => user.id, { onDelete: "cascade" }),
  trainerId: text("trainer_id")
    .notNull()
    .references(() => user.id, { onDelete: "cascade" }),
  workoutPlanId: text("workout_plan_id")
    .notNull()
    .references(() => workoutPlan.id, { onDelete: "cascade" }),

  startDate: timestamp("start_date").notNull(),
  endDate: timestamp("end_date"),
  isActive: boolean("is_active").notNull().default(true),

  currentWeek: integer("current_week").notNull().default(1),

  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const workoutCompletion = pgTable(
  "workout_completion",
  {
    id: text("id")
      .primaryKey()
      .$defaultFn(() => crypto.randomUUID()),
    clientWorkoutPlanId: text("client_workout_plan_id")
      .notNull()
      .references(() => clientWorkoutPlan.id, { onDelete: "cascade" }),
    workoutId: text("workout_id")
      .notNull()
      .references(() => workout.id, { onDelete: "cascade" }),
    clientId: text("client_id")
      .notNull()
      .references(() => user.id, { onDelete: "cascade" }),

    weekNumber: integer("week_number").notNull(),

    dateCompleted: timestamp("date_completed").notNull().defaultNow(),
    durationMinutes: integer("duration_minutes"),
    rating: integer("rating"),
    clientNotes: text("client_notes"),

    createdAt: timestamp("created_at").notNull().defaultNow(),
  },
  (t) => ({
    clientPlanIdx: index("wc_client_plan_idx").on(t.clientWorkoutPlanId),
    weekIdx: index("wc_week_idx").on(t.weekNumber),
  }),
);

// RELATIONS

export const userRelations = relations(user, ({ one, many }) => ({
  trainer: one(user, {
    fields: [user.trainerId],
    references: [user.id],
    relationName: "trainer_client",
  }),
  clients: many(user, { relationName: "trainer_client" }),

  workoutPlans: many(workoutPlan),
  workoutTemplates: many(workoutTemplate),
  assignedPlans: many(clientWorkoutPlan, {
    relationName: "assigned_to_client",
  }),
  appointmentsAsClient: many(appointment, { relationName: "client_appts" }),
  appointmentsAsTrainer: many(appointment, { relationName: "trainer_appts" }),
  sentMessages: many(message, { relationName: "sent_msgs" }),
  receivedMessages: many(message, { relationName: "received_msgs" }),
}));

export const workoutTemplateRelations = relations(
  workoutTemplate,
  ({ one, many }) => ({
    trainer: one(user, {
      fields: [workoutTemplate.trainerId],
      references: [user.id],
    }),
    exercises: many(workoutTemplateExercise),
  }),
);

export const workoutTemplateExerciseRelations = relations(
  workoutTemplateExercise,
  ({ one }) => ({
    template: one(workoutTemplate, {
      fields: [workoutTemplateExercise.templateId],
      references: [workoutTemplate.id],
    }),
    exercise: one(exercise, {
      fields: [workoutTemplateExercise.exerciseId],
      references: [exercise.id],
    }),
  }),
);

export const workoutPlanRelations = relations(workoutPlan, ({ one, many }) => ({
  trainer: one(user, {
    fields: [workoutPlan.trainerId],
    references: [user.id],
  }),
  workouts: many(workout),
  activeAssignments: many(clientWorkoutPlan),
}));

export const workoutRelations = relations(workout, ({ one, many }) => ({
  plan: one(workoutPlan, {
    fields: [workout.workoutPlanId],
    references: [workoutPlan.id],
  }),
  exercises: many(workoutExercise),
  completions: many(workoutCompletion),
}));

export const workoutExerciseRelations = relations(
  workoutExercise,
  ({ one }) => ({
    workout: one(workout, {
      fields: [workoutExercise.workoutId],
      references: [workout.id],
    }),
    exercise: one(exercise, {
      fields: [workoutExercise.exerciseId],
      references: [exercise.id],
    }),
  }),
);

export const clientWorkoutPlanRelations = relations(
  clientWorkoutPlan,
  ({ one, many }) => ({
    client: one(user, {
      fields: [clientWorkoutPlan.clientId],
      references: [user.id],
      relationName: "assigned_to_client",
    }),
    plan: one(workoutPlan, {
      fields: [clientWorkoutPlan.workoutPlanId],
      references: [workoutPlan.id],
    }),
    completions: many(workoutCompletion),
  }),
);

export const workoutCompletionRelations = relations(
  workoutCompletion,
  ({ one }) => ({
    clientPlan: one(clientWorkoutPlan, {
      fields: [workoutCompletion.clientWorkoutPlanId],
      references: [clientWorkoutPlan.id],
    }),
    workout: one(workout, {
      fields: [workoutCompletion.workoutId],
      references: [workout.id],
    }),
    client: one(user, {
      fields: [workoutCompletion.clientId],
      references: [user.id],
    }),
  }),
);
