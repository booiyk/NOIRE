import Link from "next/link";
import type { ReactNode } from "react";
import { Reveal, RevealLine } from "@/components/ui/Reveal";

export interface LegalSection {
  id: string;
  title: string;
  paragraphs?: string[];
  bullets?: string[];
}

interface LegalPageProps {
  eyebrow: string;
  title: string;
  accent: string;
  intro: string;
  updated: string;
  sections: LegalSection[];
  related: { href: string; label: string }[];
  footnote?: ReactNode;
}

/**
 * Tata letak bersama untuk halaman informasi: privacy, terms, shipping, care.
 * Kolom kiri berisi daftar isi yang menempel saat halaman digulir.
 */
export function LegalPage({
  eyebrow,
  title,
  accent,
  intro,
  updated,
  sections,
  related,
  footnote,
}: LegalPageProps) {
  return (
    <div className="pt-28 md:pt-32 lg:pt-36">
      <section className="mx-auto max-w-[1600px] px-5 pb-8 sm:px-8 lg:px-12">
        <Reveal>
          <p className="label text-ash">{eyebrow}</p>
          <h1 className="mt-5 max-w-[20ch] font-display text-[clamp(2.3rem,6vw,4.6rem)] leading-[0.96]">
            {title} <span className="italic">{accent}</span>.
          </h1>
          <p className="mt-6 max-w-[58ch] text-[0.92rem] leading-relaxed text-ink/60">{intro}</p>
          <p className="label mt-8 text-ash">Terakhir diperbarui — {updated}</p>
        </Reveal>
      </section>

      <section className="mx-auto max-w-[1600px] px-5 pb-16 sm:px-8 lg:px-12">
        <RevealLine />

        <div className="mt-8 grid gap-12 lg:grid-cols-[0.32fr_1fr] lg:gap-20">
          <nav aria-label="Isi halaman ini" className="hidden lg:block">
            <div className="sticky top-32">
              <p className="label-sm text-ash">Isi halaman</p>
              <ol className="mt-5 space-y-3">
                {sections.map((section, index) => (
                  <li key={section.id}>
                    <a
                      href={`#${section.id}`}
                      className="flex items-baseline gap-3 text-[0.82rem] leading-snug text-ink/55 transition-colors hover:text-ink"
                    >
                      <span className="label-sm text-ash">{String(index + 1).padStart(2, "0")}</span>
                      {section.title}
                    </a>
                  </li>
                ))}
              </ol>

              <div className="mt-10 border-t border-rule pt-6">
                <p className="label-sm text-ash">Juga</p>
                <ul className="mt-4 space-y-2.5">
                  {related.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className="link-line text-[0.82rem] text-ink/60 transition-colors hover:text-ink"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </nav>

          <div>
            {sections.map((section, index) => (
              <section
                key={section.id}
                id={section.id}
                className="scroll-mt-32 border-t border-rule py-8 first:border-t-0 first:pt-0 first:pb-8"
              >
                <p className="label-sm text-ash">{String(index + 1).padStart(2, "0")}</p>
                <h2 className="mt-3 font-display text-[clamp(1.4rem,2.6vw,1.9rem)] leading-tight">
                  {section.title}
                </h2>

                {section.paragraphs?.map((paragraph) => (
                  <p key={paragraph} className="mt-4 max-w-[68ch] text-[0.9rem] leading-relaxed text-ink/60">
                    {paragraph}
                  </p>
                ))}

                {section.bullets && (
                  <ul className="mt-5 space-y-2.5">
                    {section.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex max-w-[68ch] gap-3 text-[0.9rem] leading-relaxed text-ink/60"
                      >
                        <span aria-hidden className="mt-[0.7em] h-px w-4 shrink-0 bg-ink/30" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}

            {footnote && (
              <div className="border-t border-rule pt-8 text-[0.78rem] leading-relaxed text-ash">
                {footnote}
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
