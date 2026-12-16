import { Minus } from "lucide-react"

import { cn } from "@/lib/utils/cn"

export const MinusCircle = ({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) => (
  <div
    className={cn(
      "my-1 grid h-fit place-items-center rounded-full bg-warning/20 p-1",
      className
    )}
    {...props}
  >
    <Minus
      className="size-3 stroke-4 text-warning"
      strokeLinecap="square"
      strokeLinejoin="miter"
    />
  </div>
)
