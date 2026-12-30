ALTER TABLE "course_lesson_completion" ADD COLUMN "xp" integer DEFAULT 0 NOT NULL;
--> statement-breakpoint
-- Verified rows so far: the first finish and its perfect bonus (replays weren't kept)
UPDATE "course_lesson_completion" SET "xp" = 10 + CASE WHEN "accuracy" = 1 THEN 5 ELSE 0 END WHERE "verified";
