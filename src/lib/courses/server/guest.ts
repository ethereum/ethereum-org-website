// The auth server imports this, so it can't import `./api` (which imports the auth server)

import { eq, sql } from "drizzle-orm"

import { getDb } from "@/lib/db"
import {
  courseLessonCompletion as lessons,
  courseLessonSession,
  courseStreakDay as days,
} from "@/lib/db/schema"

/**
 * A guest's progress joins the account it signed in to, the way two
 * devices' progress joins: verified wins, the better accuracy and XP stay,
 * and the days add up. Lessons still open keep their tokens. Guests can't
 * take Course Mastery, so there's no exam progress to move.
 */
export const adoptGuestProgress = (guestId: string, userId: string) =>
  getDb().transaction(async (tx) => {
    await tx.execute(sql`
      insert into ${lessons} (user_id, course_id, lesson_id, verified, accuracy, xp, completed_at)
      select ${userId}, course_id, lesson_id, verified, accuracy, xp, completed_at
      from ${lessons} where user_id = ${guestId}
      on conflict (user_id, course_id, lesson_id) do update set
        verified = ${lessons.verified} or excluded.verified,
        accuracy = greatest(${lessons.accuracy}, excluded.accuracy),
        xp = greatest(${lessons.xp}, excluded.xp),
        completed_at = case
          when ${lessons.verified} = excluded.verified then least(${lessons.completedAt}, excluded.completed_at)
          when excluded.verified then excluded.completed_at
          else ${lessons.completedAt}
        end`)
    await tx.execute(sql`
      insert into ${days} (user_id, day, utc_offset, first_at, last_at, verified)
      select ${userId}, day, utc_offset, first_at, last_at, verified
      from ${days} where user_id = ${guestId}
      on conflict (user_id, day) do update set
        utc_offset = case when excluded.first_at < ${days.firstAt} then excluded.utc_offset else ${days.utcOffset} end,
        first_at = least(${days.firstAt}, excluded.first_at),
        last_at = greatest(${days.lastAt}, excluded.last_at),
        verified = ${days.verified} or excluded.verified`)
    await tx
      .update(courseLessonSession)
      .set({ userId })
      .where(eq(courseLessonSession.userId, guestId))
  })
