import { TriangleAlert } from "lucide-react"

import {
  Alert,
  AlertContent,
  AlertDescription,
  AlertIcon,
} from "@/components/ui/alert"
import InlineLink from "@/components/ui/Link"

/** Server-safe: rendered by both the wallet page and the client modal. */
const WalletNotice = ({
  text,
  url,
  learnMore,
}: {
  text: string
  url?: string
  learnMore: string
}) => (
  <Alert variant="warning">
    <AlertIcon>
      <TriangleAlert />
    </AlertIcon>
    <AlertContent>
      <AlertDescription>
        <p>
          {text}
          {url && (
            <>
              {" "}
              <InlineLink href={url}>{learnMore}</InlineLink>
            </>
          )}
        </p>
      </AlertDescription>
    </AlertContent>
  </Alert>
)

export default WalletNotice
