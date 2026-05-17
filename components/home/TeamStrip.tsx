import Link from "next/link";
import Image from "next/image";
import { team } from "@/content/team";
import { routes } from "@/lib/routes";
import { getTeamImage } from "@/lib/images";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { ArrowRight } from "@/components/ui/Button";

const OBJECT_POSITION: Record<string, string> = {
  "rasha-okonkwo": "50% 18%",
  "henrik-aaltonen": "50% 22%",
  "ana-soriano": "50% 18%",
  "marcus-iyer": "50% 20%",
};

export function TeamStrip() {
  return (
    <section className="py-24 md:py-32">
      <Container size="wide">
        <div className="grid grid-cols-12 gap-10 mb-14 items-end">
          <div className="col-span-12 md:col-span-7">
            <Eyebrow>The doctors — four owners</Eyebrow>
            <h2 className="display-lg mt-6 text-[var(--color-ink)]">
              Practice owners,
              <br />
              <span className="italic-display">not employees.</span>
            </h2>
          </div>
          <div className="col-span-12 md:col-span-5">
            <p className="text-[var(--color-ink)]/68 leading-[1.7] max-w-md">
              Every clinician at Foveal has an ownership stake. The doctor who measured your eyes is the doctor who treats them — and the doctor whose name is on the door.
            </p>
            <Link
              href={routes.team()}
              className="mt-6 inline-flex items-center gap-2 text-[0.78rem] tracking-[0.18em] uppercase text-[var(--color-ink)] link-underline"
            >
              Meet the team <ArrowRight />
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {team.map((m) => {
            const photo = getTeamImage(m.slug);
            return (
              <Link key={m.slug} href={routes.team()} className="group block">
                <div className="aspect-[4/5] rounded-xl relative overflow-hidden shadow-[var(--shadow-card)] bg-[var(--color-cream)]">
                  {photo && (
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      fill
                      sizes="(min-width: 1024px) 22vw, 45vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                      style={{ objectPosition: OBJECT_POSITION[m.slug] ?? "50% 20%" }}
                      quality={100}
                    />
                  )}
                  {/* readable footer band */}
                  <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[rgba(15,17,29,0.6)] to-transparent pointer-events-none" />
                </div>
                <div className="mt-4">
                  <h3 className="font-display text-xl text-[var(--color-ink)] leading-tight font-semibold">
                    {m.name}
                    <span className="text-[var(--color-ink)]/45 font-sans text-sm font-normal">
                      , {m.credentials}
                    </span>
                  </h3>
                  <p className="text-[0.78rem] tracking-[0.04em] text-[var(--color-ink)]/60 mt-1">
                    {m.role}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
