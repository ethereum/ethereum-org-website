import { type ReactNode } from "react"
import { X } from "lucide-react"
import { useTranslations } from "next-intl"

import { Flex } from "../ui/flex"
import {
  Popover,
  PopoverClose,
  PopoverContent,
  type PopoverContentProps,
  PopoverTrigger,
} from "../ui/popover"

type NotificationPopoverProps = Omit<
  PopoverContentProps,
  "children" | "className"
> & {
  children: ReactNode
}
export const NotificationPopover = ({
  children,
  content,
  title,
  ...restProps
}: NotificationPopoverProps) => {
  const t = useTranslations("common")
  return (
    <Popover>
      <PopoverTrigger asChild className="text-start">
        <div>{children}</div>
      </PopoverTrigger>
      <PopoverContent
        className="max-w-[15rem] px-4 py-2 text-xs"
        {...restProps}
      >
        <Flex className="gap-2">
          <header className="mt-0.5 mb-2 flex-1 p-0 font-bold">
            {title || ""}
          </header>
          <PopoverClose
            className="absolute end-2 top-1 ms-auto flex size-6 items-center justify-center text-xl leading-none"
            aria-label={t("close")}
          >
            <X />
          </PopoverClose>
        </Flex>
        <div>{content}</div>
      </PopoverContent>
    </Popover>
  )
}
