// Splits longer labels in multiple lines, using the longest word as a max width
// See: https://chartjs-plugin-datalabels.netlify.app/guide/formatting.html#multiline-labels
// Based on https://stackoverflow.com/a/76433452
export const wrapLabel = (str: string) => {
  const result = Math.max(...str.split(" ").map((word) => word.length))
  const regex = new RegExp(
    "(?=\\S).{0," + (result - 1) + "}\\S(?!\\S)|\\S{" + result + "}",
    "gm"
  )

  return Array.from(str.matchAll(regex), (m) => m[0])
}
