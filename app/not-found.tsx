import Link from "next/link";
import { routes } from "@/lib/routes";
import { IrisMark } from "@/components/ui/IrisMark";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[var(--color-paper)] px-6">
      <div className="text-center max-w-xl">
        <div className="flex justify-center mb-10 opacity-30">
          <IrisMark size={80} />
        </div>
        <p className="rule-eyebrow no-rule justify-center text-[var(--color-amber)]">404 — Not found</p>
        <h1 className="display-xl mt-7 text-[var(--color-ink)] leading-[0.96]">
          The page you sought
          <br />
          <span className="italic-display">isn't here.</span>
        </h1>
        <p className="mt-7 text-[var(--color-ink)]/72 text-[1.05rem] leading-[1.7]">
          The link may be old or the page has been moved. Start again from the home page, or reach the front desk directly.
        </p>
        <div className="mt-10 flex items-center justify-center gap-4">
          <Link href={routes.home()} className="px-7 py-4 rounded-full bg-[var(--color-ink)] text-[var(--color-paper)] hover:bg-[var(--color-deep)] transition-colors text-[0.94rem]">
            Return home
          </Link>
          <Link href={routes.contact()} className="px-7 py-4 rounded-full text-[var(--color-ink)] hover:bg-[var(--color-cream)] transition-colors text-[0.94rem]">
            Contact the clinic
          </Link>
        </div>
      </div>
    </div>
  );
}
