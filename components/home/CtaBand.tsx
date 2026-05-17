import { clinic } from "@/content/clinic";
import { routes } from "@/lib/routes";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { ButtonLink, ArrowRight } from "@/components/ui/Button";
import { IrisMark } from "@/components/ui/IrisMark";

export function CtaBand() {
  return (
    <section className="bg-[var(--color-ink)] text-[var(--color-bone)] py-24 md:py-32 relative overflow-hidden">
      <div className="absolute -right-32 -top-32 opacity-[0.07]" aria-hidden>
        <IrisMark size={520} tone="paper" />
      </div>
      <Container size="wide" className="relative">
        <div className="grid grid-cols-12 gap-10 items-end">
          <div className="col-span-12 md:col-span-8">
            <Eyebrow tone="light">Step one — a conversation</Eyebrow>
            <h2 className="display-xl mt-7 leading-[0.95] text-[var(--color-bone)]">
              Begin with an
              <br />
              <span className="italic-display text-[var(--color-amber-soft)]">honest</span> exam.
            </h2>
            <p className="mt-8 max-w-xl text-[1.05rem] text-[var(--color-bone)]/70 leading-relaxed">
              Most patients meet us through a comprehensive exam — ninety minutes that becomes the foundation of every other decision we make together.
            </p>
          </div>
          <div className="col-span-12 md:col-span-4 flex flex-col gap-5 md:items-end">
            <ButtonLink href={routes.contact()} variant="light" size="lg" className="self-start md:self-end">
              Reserve a consult <ArrowRight />
            </ButtonLink>
            <a href={`tel:${clinic.phone}`} className="font-display text-3xl italic-display text-[var(--color-bone)] hover:text-[var(--color-amber-soft)] tabular">
              {clinic.phoneDisplay}
            </a>
            <span className="text-[0.72rem] tracking-[0.2em] uppercase text-[var(--color-bone)]/50">
              Mon – Fri · Same-week appointments
            </span>
          </div>
        </div>
      </Container>
    </section>
  );
}
