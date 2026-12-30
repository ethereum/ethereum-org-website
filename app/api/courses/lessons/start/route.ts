import { withUser } from "@/lib/courses/server/api"
import { startLesson } from "@/lib/courses/server/lessons"

// Guests too: their lessons are verified like anyone's
export const POST = withUser(startLesson, { guests: true })
