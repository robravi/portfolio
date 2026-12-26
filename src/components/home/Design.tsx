import Link from "next/link";
import { DESIGN } from "@/lib/constants";
import SideHeading from "@/components/SideHeading";

export default function Design() {
  return (
    <section id="design" className="rule-b scroll-mt-16 grid grid-cols-1 md:grid-cols-12">
      <SideHeading eyebrow="Design" lines={["Designed,", "then", "built"]} note={DESIGN.intro} />

      <div className="md:col-span-8 rule-t md:border-t-0 flex flex-col">
        <ul className="grid grid-cols-1 md:grid-cols-2">
          {DESIGN.items.map((item, i) => (
            <li
              key={item.title}
              className={[
                "rule-b flex flex-col gap-2 px-5 py-6 md:px-10 md:py-8",
                i % 2 === 0 ? "md:border-r md:border-paper" : "",
              ].join(" ")}
            >
              <span className="display text-4xl md:text-5xl text-lime">{item.value}</span>
              <h3 className="font-semibold text-base md:text-lg">{item.title}</h3>
              <p className="text-[13px] md:text-sm leading-relaxed text-muted">{item.body}</p>
            </li>
          ))}
        </ul>
        <ul className="flex flex-wrap gap-1.5 md:gap-2 px-5 py-6 md:px-10 md:py-8" aria-label="Design skills">
          {DESIGN.skills.map((s) => (
            <li key={s} className="chip text-[11px] md:text-[13px]">
              {s}
            </li>
          ))}
        </ul>
        <Link
          href={DESIGN.caseStudy.href}
          className="row-link rule-t mt-auto px-5 py-5 md:px-10 md:py-6 label text-xs md:text-[13px] text-lime no-underline hover:text-paper"
        >
          {DESIGN.caseStudy.label} →
        </Link>
      </div>
    </section>
  );
}
