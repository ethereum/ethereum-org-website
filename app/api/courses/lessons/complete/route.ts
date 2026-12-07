import { withUser } from "@/lib/courses/server/api"
import { completeLesson } from "@/lib/courses/server/lessons"

// Guests too: their lessons are verified like anyone's
export const POST = withUser(completeLesson, { guests: true })
