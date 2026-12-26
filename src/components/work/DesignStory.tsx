import Image from "next/image";
import SideHeading from "@/components/SideHeading";
import type { DesignStory as Story } from "@/lib/case-studies";

/** Design section of a case study: screenshots, what changed and why, and the states covered. */
export default function DesignStory({ design, number }: { design: Story; number: string }) {
  return (
    <section id="design" className="scroll-mt-16">
      <div className="rule-b grid grid-cols-1 md:grid-cols-12">
        <SideHeading number={number} lines={["Designing", "the", "interface"]} note={design.note} />
        <div className="md:col-span-8 px-5 pb-8 md:p-10 grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-8">
          {design.shots.map((shot) => (
            <figure key={shot.src} className="flex flex-col gap-3">
              <div
                className={`relative aspect-[16/10] bg-panel border overflow-hidden ${
                  shot.accent ? "border-lime" : "border-paper"
                }`}
              >
                <Image
                  src={shot.src}
                  alt={shot.alt}
                  fill
                  sizes="(min-width: 768px) 32vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="flex flex-col gap-1.5">
                <span className={`label text-[11px] ${shot.accent ? "text-lime" : "text-muted"}`}>
                  {shot.label}
                </span>
                <span className="text-[13px] md:text-sm leading-relaxed text-soft">{shot.caption}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>

      <div className="rule-b grid grid-cols-1 md:grid-cols-12">
        <SideHeading eyebrow="Iteration" lines={["What", "changed"]} />
        <div className="md:col-span-8 flex flex-col">
          {design.changes.map((c, i) => (
            <div
              key={c.title}
              className={`px-5 py-6 md:px-10 md:py-8 flex flex-col gap-4 ${
                i < design.changes.length - 1 ? "rule-b" : ""
              }`}
            >
              <h3 className="font-semibold text-lg md:text-xl">{c.title}</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8 text-sm md:text-[15px] leading-relaxed">
                <div className="flex flex-col gap-2">
                  <span className="label text-[11px] text-muted">Problem</span>
                  <p className="text-muted">{c.problem}</p>
                </div>
                <div className="flex flex-col gap-2">
                  <span className="label text-[11px] text-lime">Change</span>
                  <p className="text-soft">{c.change}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="rule-b grid grid-cols-1 md:grid-cols-12">
        <SideHeading eyebrow="States & access" lines={["Beyond", "the happy", "path"]} />
        <ul className="md:col-span-8 px-5 pb-8 md:p-10 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6">
          {design.states.map((s) => (
            <li key={s.title} className="flex flex-col gap-1.5">
              <h3 className="font-semibold text-base">{s.title}</h3>
              <p className="text-[13px] md:text-sm leading-relaxed text-muted">{s.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
