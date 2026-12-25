import { AppCategoryEnum, AppData } from "@/lib/types"

import { getSheetsHeaders } from "@/data-layer/google"
import { uploadManyToS3, uploadToS3 } from "@/data-layer/s3"

import { fetchRetry } from "./fetchRetry"

/**
 * Fetch apps data from Google Sheets.
 * Returns the fetched apps data organized by category.
 */
export async function fetchApps(): Promise<Record<string, AppData[]>> {
  const sheetId = process.env.GOOGLE_SHEET_ID_DAPPS

  if (!sheetId) {
    throw new Error("Google Sheets ID not set")
  }

  const headers = await getSheetsHeaders()

  console.log("Starting apps data fetch from Google Sheets")

  const metadataUrl = `https://sheets.googleapis.com/v4/spreadsheets/${sheetId}`

  const metadataResponse = await fetchRetry(metadataUrl, { headers })

  if (!metadataResponse.ok) {
    const errorText = await metadataResponse.text()
    throw new Error(
      `Metadata fetch failed: ${metadataResponse.status} ${metadataResponse.statusText}: ${errorText}`
    )
  }

  const metadata = await metadataResponse.json()
  const sheetNames =
    metadata.sheets?.map(
      (sheet: { properties: { title: string } }) => sheet.properties.title
    ) || []

  const appCategorySheetNames = sheetNames.filter((name: string) =>
    Object.values(AppCategoryEnum).includes(name as AppCategoryEnum)
  )

  console.log(`Found ${appCategorySheetNames.length} app category sheets`)

  const appsOfTheWeek = await fetchRetry(
    `https://sheets.googleapis.com/v4/spreadsheets/${sheetId}/values/App%20of%20the%20day!A2:C?majorDimension=ROWS`,
    { headers }
  )

  if (!appsOfTheWeek.ok) {
    console.warn(
      `Failed to fetch from sheet Apps of the day: ${appsOfTheWeek.status} ${appsOfTheWeek.statusText}`
    )
  }

  const appsOfTheWeekData = await appsOfTheWeek.json()

  const result: Record<string, AppData[]> = {}

  for (const sheetName of appCategorySheetNames) {
    const dataUrl = `https://sheets.googleapis.com/v4/spreadsheets/${sheetId}/values/${sheetName}!A:Z?majorDimension=ROWS`
    const dataResponse = await fetchRetry(dataUrl, { headers })

    if (!dataResponse.ok) {
      console.warn(
        `Failed to fetch from sheet ${sheetName}: ${dataResponse.status} ${dataResponse.statusText}`
      )
      result[sheetName] = []
      continue
    }

    const data = await dataResponse.json()
    const rows = data.values || []

    if (rows.length === 0) {
      result[sheetName] = []
      continue
    }

    const dataRows = rows.slice(1).filter((row: string[]) => {
      return row.length > 0 && row[0]?.trim() !== ""
    })

    const apps: AppData[] = dataRows
      .map((row: string[]) => {
        const appData = {
          name: row[0] || "",
          url: row[1] || "",
          description: row[2] || "",
          image: row[3] || "",
          category: sheetName as AppCategoryEnum,
          subCategory: parseCommaSeparated(row[5] || ""),
          networks: parseCommaSeparated(row[6] || ""),
          screenshots: parseCommaSeparated(row[7] || ""),
          bannerImage: row[8] || "",
          platforms: parseCommaSeparated(row[9] || ""),
          twitter: row[10] || "",
          github: row[11] || "",
          discord: row[12] || "",
          kpiUrl: row[13] || "",
          sortingWeight: parseInt(row[14] || "0") || 0,
          discover: row[15]?.toLowerCase() === "true",
          highlight: row[16]?.toLowerCase() === "true",
          languages: parseCommaSeparated(row[17] || ""),
          parentCompany: row[18] || "",
          parentCompanyURL: row[19] || "",
          openSource: row[20]?.toLowerCase() === "true",
          contractAddress: row[21] || "",
          dateOfLaunch: row[22] || "",
          lastUpdated: row[23] || "",
          ready: row[24]?.toLowerCase(),
          devconnect: row[25]?.toLowerCase(),
          ...parseAppOfTheWeekDate(row[0], appsOfTheWeekData),
        }

        return appData as unknown as AppData
      })
      .filter((app: AppData) => app.name && app.url)
      .filter((app: AppData) => app.ready === "true")

    result[sheetName] = await uploadAppImages(apps)
    console.log(`Processed ${apps.length} apps from ${sheetName}`)
  }

  const totalApps = Object.values(result).reduce(
    (sum, apps) => sum + apps.length,
    0
  )

  console.log(
    `Successfully fetched ${totalApps} apps across ${Object.keys(result).length} categories`
  )

  return result
}

async function uploadAppImages(apps: AppData[]): Promise<AppData[]> {
  return Promise.all(
    apps.map(async (app) => {
      const image = app.image
        ? ((await uploadToS3(app.image, "apps/logos")) ?? "")
        : ""
      const bannerImage = app.bannerImage
        ? ((await uploadToS3(app.bannerImage, "apps/banners")) ?? "")
        : ""
      // Drop failed uploads: an external URL would 400 in next/image, since only
      // the S3 host is in remotePatterns.
      const screenshots = (
        await uploadManyToS3(app.screenshots, "apps/screenshots")
      ).filter((url): url is string => Boolean(url))

      return { ...app, image, bannerImage, screenshots }
    })
  )
}

function parseCommaSeparated(value: string): string[] {
  if (!value || value.trim() === "") return []
  return value
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean)
}

const parseAppOfTheWeekDate = (
  appName: string,
  appsOfTheWeekData: { values: Array<[string, string, string]> }
): { appOfTheWeekStartDate: Date | null; appOfTheWeekEndDate: Date | null } => {
  const appOfTheWeek = appsOfTheWeekData.values.find(
    (app: [string, string, string]) => app[0] === appName
  )
  return {
    appOfTheWeekStartDate: appOfTheWeek ? new Date(appOfTheWeek[1]) : null,
    appOfTheWeekEndDate: appOfTheWeek ? new Date(appOfTheWeek[2]) : null,
  }
}
