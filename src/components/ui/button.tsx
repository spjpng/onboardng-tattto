import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

// shadcn Button, extended with the site's primary / outline / header variants (design-tokens.md).
export const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg font-bold uppercase tracking-[0.04em] transition-[background-color,color,transform,border-color] duration-200 cursor-pointer disabled:pointer-events-none disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-crimson focus-visible:ring-offset-2 focus-visible:ring-offset-bg [&_svg]:pointer-events-none [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        primary: "bg-crimson text-white hover:bg-crimson-hover hover:-translate-y-px",
        outline: "border border-crimson bg-transparent text-crimson-text hover:bg-crimson hover:text-white",
        header: "bg-crimson text-white hover:bg-crimson-hover hover:-translate-y-px",
      },
      size: {
        default: "px-[30px] py-4 text-[15px] leading-[22px]",
        header: "px-4 py-2.5 text-sm leading-5",
        sm: "px-4 py-2 text-sm leading-5",
      },
    },
    defaultVariants: { variant: "primary", size: "default" },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return <Comp ref={ref} className={cn(buttonVariants({ variant, size }), className)} {...props} />;
  },
);
Button.displayName = "Button";
