import Link from "next/link";
import { ReactNode } from "react";

type Props = {
  children: ReactNode;
  href?: string;
  variant?: "primary" | "outline" | "light" | "dark";
  className?: string;
  onClick?: () => void;
  type?: "button" | "submit";
};

const styles = {
  primary: "bg-blue-600 text-white hover:bg-blue-700 shadow-[0_8px_20px_-8px_rgba(37,99,235,0.7)]",
  outline: "border border-slate-200 bg-white text-slate-800 hover:border-blue-600 hover:text-blue-600",
  light: "bg-white text-slate-900 hover:bg-slate-100",
  dark: "bg-[#0b1020] text-white hover:bg-slate-800",
};

export default function Button({ children, href, variant = "primary", className = "", onClick, type = "button" }: Props) {
  const cls = `inline-flex items-center justify-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold transition-all duration-300 hover:-translate-y-0.5 ${styles[variant]} ${className}`;
  if (href) return <Link href={href} className={cls}>{children}</Link>;
  return <button type={type} onClick={onClick} className={cls}>{children}</button>;
}
