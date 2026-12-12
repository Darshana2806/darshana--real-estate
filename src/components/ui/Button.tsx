import Link from "next/link";
import type { ReactNode } from "react";
import styles from "./Button.module.css";

type Variant = "primary" | "secondary" | "onDark";

interface ButtonProps {
  href: string;
  variant?: Variant;
  className?: string;
  children: ReactNode;
}

export default function Button({ href, variant = "primary", className, children }: ButtonProps) {
  const classes = [styles.button, styles[variant], className].filter(Boolean).join(" ");
  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  );
}
