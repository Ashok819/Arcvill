import type { ButtonHTMLAttributes, ReactNode } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: "gold" | "outline";
  icon?: ReactNode;
}

export default function Button({
  children,
  variant = "gold",
  icon,
  className = "",
  ...rest
}: ButtonProps) {
  const base = variant === "gold" ? "btn-gold" : "btn-outline";
  return (
    <button className={`${base} ${className}`} {...rest}>
      {children}
      {icon}
    </button>
  );
}
