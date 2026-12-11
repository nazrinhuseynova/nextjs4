import type { ButtonHTMLAttributes } from "react";

const variants = {
  primary: "bg-primary text-white hover:bg-orange-700",
  outline: "border border-primary text-primary hover:bg-primary/10",
  light: "bg-white text-orange-700 hover:bg-orange-100",
};
type Variant = keyof typeof variants;

export function buttonClass(variant: Variant = "primary") {
  return `inline-block cursor-pointer rounded-xl px-4 py-2 font-medium transition disabled:cursor-not-allowed disabled:opacity-50 ${variants[variant]}`;
}

type Props = ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant };

export default function Button({ variant, className = "", ...props }: Props) {
  return <button className={`${buttonClass(variant)} ${className}`} {...props} />;
}