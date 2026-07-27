import Link from "next/link";
import { getCategories } from "@/lib/data/queries";

export default async function Footer() {
  const categories = await getCategories();

  return (
    <footer className="bg-ink text-bg mt-24">
      <div className="container-page py-16 grid grid-cols-2 md:grid-cols-5 gap-10">
        <div className="col-span-2">
          <span className="font-display text-2xl">
            NextCart<span className="text-signal">.</span>
          </span>
          <p className="mt-4 text-sm text-bg/60 max-w-xs">
            Considered goods for everyday use. Designed to last, priced to be worth it.
          </p>
        </div>

        <div>
          <p className="font-mono text-[11px] uppercase tracking-widest2 text-bg/50 mb-4">Shop</p>
          <ul className="flex flex-col gap-3 text-sm">
            {categories.slice(0, 4).map((c) => (
              <li key={c.id}>
                <Link href={`/shop?category=${c.slug}`} className="text-bg/80 hover:text-bg">
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="font-mono text-[11px] uppercase tracking-widest2 text-bg/50 mb-4">Help</p>
          <ul className="flex flex-col gap-3 text-sm">
            <li><Link href="/account" className="text-bg/80 hover:text-bg">Track an order</Link></li>
            <li><Link href="/" className="text-bg/80 hover:text-bg">Shipping & returns</Link></li>
            <li><Link href="/" className="text-bg/80 hover:text-bg">Contact us</Link></li>
            <li><Link href="/" className="text-bg/80 hover:text-bg">FAQ</Link></li>
          </ul>
        </div>

        <div>
          <p className="font-mono text-[11px] uppercase tracking-widest2 text-bg/50 mb-4">Company</p>
          <ul className="flex flex-col gap-3 text-sm">
            <li><Link href="/" className="text-bg/80 hover:text-bg">About</Link></li>
            <li><Link href="/" className="text-bg/80 hover:text-bg">Journal</Link></li>
            <li><Link href="/" className="text-bg/80 hover:text-bg">Careers</Link></li>
          </ul>
        </div>
      </div>

      <div className="container-page py-6 border-t border-bg/10 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-bg/50">
        <span>© {new Date().getFullYear()} NextCart. All rights reserved.</span>
        <span className="font-mono">Built with Next.js</span>
      </div>
    </footer>
  );
}
