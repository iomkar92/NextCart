import Link from "next/link";
import Button from "@/components/ui/Button";

export default function NotFound() {
  return (
    <div className="container-page py-24 md:py-32 flex flex-col items-center text-center gap-4">
      <span className="font-mono text-signal text-sm">404</span>
      <h1 className="font-display text-4xl md:text-5xl tracking-tight">Page not found</h1>
      <p className="text-ink-soft text-sm max-w-sm">
        The page you&apos;re looking for doesn&apos;t exist or may have moved.
      </p>
      <Link href="/" className="mt-4">
        <Button>Back to home</Button>
      </Link>
    </div>
  );
}
