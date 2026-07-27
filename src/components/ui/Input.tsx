import { InputHTMLAttributes, forwardRef } from "react";
import clsx from "clsx";

type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  label?: string;
  error?: string;
};

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, label, error, id, ...props }, ref) => {
    return (
      <div className="flex flex-col gap-1.5">
        {label && (
          <label
            htmlFor={id}
            className="font-mono text-[11px] uppercase tracking-widest2 text-ink-soft"
          >
            {label}
          </label>
        )}
        <input
          ref={ref}
          id={id}
          className={clsx(
            "w-full border border-line bg-bg px-4 py-3 text-sm text-ink placeholder:text-ink-faint focus:outline-none focus:border-ink transition-colors",
            error && "border-signal",
            className
          )}
          {...props}
        />
        {error && <span className="text-xs text-signal-dark">{error}</span>}
      </div>
    );
  }
);
Input.displayName = "Input";

export default Input;
