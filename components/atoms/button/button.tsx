import type { ComponentProps } from "react";

type ButtonProps = Readonly<ComponentProps<"button">>;

export default function Button({
  children,
  className = "",
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={`
        inline-flex items-center justify-center gap-1.5
        min-h-11 min-w-11
        rounded-sm
        text-sm font-medium text-muted-foreground
        cursor-pointer
        transition-[color,transform] duration-200 ease-out
        hover:text-foreground
        active:scale-95
        focus-visible:outline-2
        focus-visible:outline-offset-4
        disabled:cursor-not-allowed
        disabled:opacity-50
        disabled:active:scale-100
        motion-reduce:transition-none
        motion-reduce:active:scale-100
        ${className}
      `}
      {...props}
    >
      {children}
    </button>
  );
}