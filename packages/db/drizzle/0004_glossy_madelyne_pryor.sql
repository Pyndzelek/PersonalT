ALTER TABLE "workout_template_exercise" DROP CONSTRAINT "workout_template_exercise_exercise_id_exercise_id_fk";
--> statement-breakpoint
ALTER TABLE "workout_template_exercise" ADD CONSTRAINT "workout_template_exercise_exercise_id_exercise_id_fk" FOREIGN KEY ("exercise_id") REFERENCES "public"."exercise"("id") ON DELETE cascade ON UPDATE no action;