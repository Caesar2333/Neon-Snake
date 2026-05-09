import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-[var(--_btn-radius)] text-sm font-medium outline-none transition-[background-color,border-color,box-shadow,color,transform] duration-200 ease-out motion-reduce:transition-none motion-reduce:transform-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50 hover:[transform:var(--_btn-hover-lift)] active:[transform:var(--_btn-active-press)]",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground shadow-sm hover:bg-primary/90 hover:shadow-primary/25",
        secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80 hover:shadow-[0_4px_6px_-1px_rgba(0,0,0,0.35),0_2px_4px_-2px_rgba(0,0,0,0.3)]",
        outline: "border bg-background/40 text-foreground hover:bg-accent hover:shadow-[0_4px_6px_-1px_rgba(0,0,0,0.35),0_2px_4px_-2px_rgba(0,0,0,0.3)]",
        ghost: "text-foreground hover:bg-accent hover:text-accent-foreground",
        destructive: "bg-destructive text-white hover:bg-destructive/90 hover:shadow-[0_4px_6px_-1px_rgba(0,0,0,0.35),0_2px_4px_-2px_rgba(0,0,0,0.3)]",
      },
      size: {
        default: "h-10 px-4 py-2",
        sm: "h-9 px-3",
        lg: "h-11 px-6",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

function Button({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean;
  }) {
  const Comp = asChild ? Slot : "button";

  return <Comp className={cn(buttonVariants({ variant, size, className }))} {...props} />;
}

export { Button, buttonVariants };
