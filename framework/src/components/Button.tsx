import type { ComponentProps } from "react";

type ButtonProps = ComponentProps<"button">;

export default function Button({
  children,
  className = "",
  ...props
}: ButtonProps) {
  return (
    <button {...props} className={`button ${className}`}>
      {children}
    </button>
  );
}
