import { ButtonHTMLAttributes, forwardRef } from "react";
import clsx from "clsx";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "ghost" | "outline";
  size?: "sm" | "md" | "lg";
};

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={clsx(
          "inline-flex items-center justify-center gap-2 font-medium transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink disabled:cursor-not-allowed disabled:opacity-50",
          {
            primary: "bg-ink text-bg hover:bg-signal",
            secondary: "bg-surface2 text-ink hover:bg-surface",
            ghost: "bg-transparent text-ink hover:bg-surface",
            outline: "bg-transparent text-ink border border-ink hover:bg-ink hover:text-bg",
          }[variant],
          {
            sm: "text-xs px-3 py-2",
            md: "text-sm px-5 py-3",
            lg: "text-base px-7 py-4",
          }[size],
          className
        )}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export default Button;
