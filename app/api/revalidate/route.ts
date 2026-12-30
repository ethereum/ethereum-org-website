import { revalidatePath } from "next/cache"
import { NextRequest, NextResponse } from "next/server"

import { LOCALES_CODES } from "@/lib/constants"

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams
  const secret = searchParams.get("secret")

  if (secret !== process.env.REVALIDATE_SECRET) {
    return NextResponse.json({ message: "Invalid secret" }, { status: 401 })
  }

  const path = searchParams.get("path")
  console.log("Revalidating", path)

  try {
    if (!path) {
      return NextResponse.json({ message: "No path provided" }, { status: 400 })
    }

    const hasLocaleInPath = LOCALES_CODES.some((locale) =>
      path.startsWith(`/${locale}/`)
    )

    if (hasLocaleInPath) {
      revalidatePath(path)
    } else {
      for (const locale of LOCALES_CODES) revalidatePath(`/${locale}${path}`)
    }

    return NextResponse.json({ revalidated: true })
  } catch (err) {
    console.error(err)
    // If there was an error, Next.js will continue
    // to show the last successfully generated page
    return NextResponse.json({ message: "Error revalidating" }, { status: 500 })
  }
}
