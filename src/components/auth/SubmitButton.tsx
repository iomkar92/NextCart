"use client";

import { useFormStatus } from "react-dom";
import Button from "@/components/ui/Button";

type Props = {
  children: React.ReactNode;
  pendingLabel: string;
  size?: "sm" | "md" | "lg";
  className?: string;
};

export default function SubmitButton({ children, pendingLabel, size, className }: Props) {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" size={size} className={className} disabled={pending}>
      {pending ? pendingLabel : children}
    </Button>
  );
}
