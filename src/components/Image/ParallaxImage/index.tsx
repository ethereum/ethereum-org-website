"use client"

import { useState } from "react"
import { ImageProps as NextImageProps } from "next/image"

import { Image } from "@/components/Image"

import { cn } from "@/lib/utils/cn"

import { useEventListener } from "@/hooks/useEventListener"

export type ParallaxImageProps = NextImageProps & {
  className?: string
}

const ParallaxImage = ({
  src,
  alt,
  className,
  ...props
}: ParallaxImageProps) => {
  const [position, setPosition] = useState({ x: 0, y: 0 })

  useEventListener("mousemove", (e: MouseEvent) => {
    const x = (e.clientX / window.innerWidth - 0.5) * 10
    const y = (e.clientY / window.innerHeight - 0.5) * 10

    setPosition({ x, y })
  })

  return (
    <Image
      src={src}
      alt={alt}
      className={cn("motion-reduce:transform-none!", className)}
      style={{ transform: `translate(${position.x}px, ${position.y}px)` }}
      {...props}
    />
  )
}

export default ParallaxImage
