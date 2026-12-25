declare module "*developer-docs-links.yaml" {
  import { DeveloperDocsLink } from "@/lib/interfaces"
  const content: Array<DeveloperDocsLink>
  export default content
}

declare module "*.mp4" {
  const src: string
  export default src
}
