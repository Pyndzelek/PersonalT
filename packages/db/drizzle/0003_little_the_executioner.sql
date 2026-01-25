CREATE TABLE "workout_template" (
	"id" text PRIMARY KEY NOT NULL,
	"trainer_id" text NOT NULL,
	"title" text NOT NULL,
	"description" text,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "workout_template_exercise" (
	"id" text PRIMARY KEY NOT NULL,
	"template_id" text NOT NULL,
	"exercise_id" text NOT NULL,
	"order_index" integer NOT NULL,
	"sets" integer DEFAULT 3 NOT NULL,
	"reps" text NOT NULL,
	"weight" numeric(10, 2),
	"tempo" text,
	"rest_seconds" integer,
	"rir" integer,
	"notes" text
);
--> statement-breakpoint
ALTER TABLE "workout_template" ADD CONSTRAINT "workout_template_trainer_id_user_id_fk" FOREIGN KEY ("trainer_id") REFERENCES "public"."user"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "workout_template_exercise" ADD CONSTRAINT "workout_template_exercise_template_id_workout_template_id_fk" FOREIGN KEY ("template_id") REFERENCES "public"."workout_template"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "workout_template_exercise" ADD CONSTRAINT "workout_template_exercise_exercise_id_exercise_id_fk" FOREIGN KEY ("exercise_id") REFERENCES "public"."exercise"("id") ON DELETE restrict ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "wt_trainer_idx" ON "workout_template" USING btree ("trainer_id");--> statement-breakpoint
ALTER TABLE "workout" DROP COLUMN "day_of_week";--> statement-breakpoint
ALTER TABLE "workout_plan" DROP COLUMN "is_template";