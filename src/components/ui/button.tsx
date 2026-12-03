import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"
import { Slot } from "radix-ui"

// shadcn/ui Button, restyled for Zekaj: square corners, gentian blue primary,
// graphite outlines, and light variants for use on the blue contact band.
const buttonVariants = cva(
  "inline-flex shrink-0 items-center justify-center gap-2.5 font-semibold whitespace-nowrap transition-colors select-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-enzian-dark",
        outline:
          "border-2 border-graphit text-graphit hover:bg-graphit hover:text-kalk",
        light: "bg-kalk text-graphit hover:bg-white",
        "outline-light":
          "border-2 border-kalk/70 text-kalk hover:bg-kalk/10",
        ghost: "hover:bg-muted hover:text-foreground",
      },
      size: {
        default: "px-5 py-3 text-base",
        sm: "px-4 py-2.5 text-[0.95rem]",
        lg: "px-6 py-4 text-lg",
        icon: "size-10",
      },
    },
    compoundVariants: [
      // Bordered buttons lose 2px of padding so they line up with filled ones.
      { variant: ["outline", "outline-light"], size: "default", className: "py-2.5" },
      { variant: ["outline", "outline-light"], size: "sm", className: "py-2" },
      { variant: ["outline", "outline-light"], size: "lg", className: "py-3.5" },
    ],
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function Button({
  className,
  variant = "default",
  size = "default",
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean
  }) {
  const Comp = asChild ? Slot.Root : "button"

  return (
    <Comp
      data-slot="button"
      data-variant={variant}
      data-size={size}
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }
