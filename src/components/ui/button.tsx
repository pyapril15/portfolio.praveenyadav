import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

/**
 * Unified Neo-brutalist Button primitive — single source of truth for
 * buttons, link-buttons, and filter pills across the entire app.
 */
const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl border-2 border-black font-semibold transition-all duration-150 cursor-pointer hover:-translate-y-0.5 hover:shadow-[4px_4px_0_0_#000] active:translate-y-0 active:translate-x-0 active:shadow-[1px_1px_0_0_#000] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0 disabled:hover:shadow-none [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        primary: "bg-[#0B0B0B] text-white hover:bg-black/90",
        default: "bg-[#0B0B0B] text-white hover:bg-black/90",
        secondary: "bg-white text-[#0B0B0B] hover:bg-neutral-50",
        outline: "bg-white text-[#0B0B0B] hover:bg-neutral-50",
        "accent-yellow": "bg-[#FFC224] text-[#0B0B0B] hover:bg-[#f5b713]",
        "accent-blue": "bg-[#2F81F7] text-white hover:bg-[#2371e3]",
        "accent-coral": "bg-[#FF6B7A] text-white hover:bg-[#f45a6a]",
        ghost:
          "border-transparent bg-transparent text-[#0B0B0B] hover:border-black hover:bg-[#FFC224]/30",
        icon: "bg-white text-[#0B0B0B] hover:bg-[#FFC224]/40",
      },
      size: {
        default: "h-11 px-5 py-2.5 text-sm md:text-[15px]",
        sm: "h-9 px-3.5 py-1.5 text-xs md:text-sm rounded-lg",
        pill: "h-9 px-4 py-1.5 text-xs md:text-sm rounded-full",
        lg: "h-14 px-8 py-3.5 text-base md:text-lg",
        icon: "size-11 p-0",
        "icon-sm": "size-9 p-0 rounded-lg",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "default",
    },
  },
)

function Button({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean
  }) {
  const Comp = asChild ? Slot : "button"
  return (
    <Comp
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }
