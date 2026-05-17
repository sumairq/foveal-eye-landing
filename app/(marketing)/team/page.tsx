import Image from "next/image";
import { buildMetadata } from "@/lib/seo";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { team } from "@/content/team";
import { JsonLd } from "@/components/schema/JsonLd";
import { physicianSchema } from "@/lib/schema";
import { CtaBand } from "@/components/home/CtaBand";
import { getTeamImage } from "@/lib/images";

export const dynamic = "force-static";

export const metadata = buildMetadata({
  title: "Meet the Team",
  description: "Four physician-owners who run Foveal Eye Clinic — refractive, glaucoma, retina, and pediatric specialists.",
  path: "/team",
});

const OBJECT_POSITION: Record<string, string> = {
  "rasha-okonkwo": "50% 18%",
  "henrik-aaltonen": "50% 22%",
  "ana-soriano": "50% 18%",
  "marcus-iyer": "50% 20%",
};

export default function TeamPage() {
  return (
    <>
      <section className="pt-20 pb-16 md:pt-28">
        <Container size="wide">
          <div className="max-w-3xl">
            <Eyebrow>The team — four owners, one practice</Eyebrow>
            <h1 className="display-xl mt-7 text-[var(--color-ink)] leading-[0.96]">
              The doctor who
              <br />
              measures your eyes
              <br />
              <span className="italic-display text-[var(--color-amber)]">treats them.</span>
            </h1>
            <p className="mt-8 text-[1.075rem] text-[var(--color-ink)]/72 leading-[1.65]">
              Every clinician at Foveal has an ownership stake. There are no rotating fellows, no traveling locums, and no commission-paid coordinators. The conversation in the consult room is the same conversation the rest of the way.
            </p>
          </div>
        </Container>
      </section>

      <section className="py-16 md:py-20">
        <Container size="wide">
          <div className="space-y-24 md:space-y-32">
            {team.map((m, i) => {
              const photo = getTeamImage(m.slug);
              const flipped = i % 2 === 1;
              return (
                <div key={m.slug} className="grid grid-cols-12 gap-8 md:gap-12 items-center">
                  <div className={`col-span-12 md:col-span-5 ${flipped ? "md:order-2" : ""}`}>
                    <div className="aspect-[4/5] rounded-2xl relative overflow-hidden shadow-[var(--shadow-photo)] bg-[var(--color-cream)]">
                      {photo && (
                        <Image
                          src={photo.src}
                          alt={photo.alt}
                          fill
                          sizes="(min-width: 768px) 40vw, 100vw"
                          className="object-cover"
                          style={{ objectPosition: OBJECT_POSITION[m.slug] ?? "50% 20%" }}
                          unoptimized={i === 0}
                          quality={100}
                          priority={i === 0}
                        />
                      )}
                      <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[rgba(15,17,29,0.55)] to-transparent pointer-events-none" />
                      <div className="absolute bottom-5 left-5 right-5 flex items-baseline justify-between pointer-events-none">
                        <span className="font-display italic-display text-[var(--color-bone)] text-lg font-semibold">
                          {m.name.split(" ").pop()}
                        </span>
                        <span className="font-sans text-[0.6rem] tracking-[0.3em] uppercase text-[var(--color-bone)]/70">
                          FOVEAL · {String(i + 1).padStart(2, "0")}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className={`col-span-12 md:col-span-7 ${flipped ? "md:order-1" : ""}`}>
                    <Eyebrow>{m.role}</Eyebrow>
                    <h2 className="display-md mt-6 text-[var(--color-ink)] leading-tight">
                      {m.name}
                      <span className="font-sans text-base text-[var(--color-ink)]/45 ml-3 tracking-tight">
                        {m.credentials}
                      </span>
                    </h2>
                    <p className="mt-6 text-[1.02rem] leading-[1.7] text-[var(--color-ink)]/75">
                      {m.bio}
                    </p>

                    <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6 border-t hairline pt-6">
                      <div>
                        <h3 className="text-[0.66rem] tracking-[0.22em] uppercase text-[var(--color-amber)]">Specialties</h3>
                        <ul className="mt-3 space-y-1.5 text-[0.95rem] text-[var(--color-ink)]/72">
                          {m.specialties.map((s) => (
                            <li key={s} className="flex gap-2"><span className="text-[var(--color-amber)]">·</span> {s}</li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h3 className="text-[0.66rem] tracking-[0.22em] uppercase text-[var(--color-amber)]">Training</h3>
                        <ul className="mt-3 space-y-1.5 text-[0.95rem] text-[var(--color-ink)]/72">
                          {m.education.map((e) => (
                            <li key={e} className="flex gap-2"><span className="text-[var(--color-amber)]">·</span> {e}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      <CtaBand />

      <JsonLd data={team.map((m) => physicianSchema(m))} />
    </>
  );
}
