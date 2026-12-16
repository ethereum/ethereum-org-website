ALTER TABLE "user" ADD COLUMN "is_anonymous" boolean DEFAULT false;--> statement-breakpoint
CREATE INDEX "user_anonymous_created_idx" ON "user" USING btree ("created_at") WHERE "user"."is_anonymous";