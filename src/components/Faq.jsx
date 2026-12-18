import { ChevronDown } from "lucide-react";
import { FAQS } from "../seo/site";

/* Questions and answers for one page. Edit the text in src/seo/site.js */
export default function Faq({ page }) {
  return (
    <section className="w-full bg-white py-12 sm:py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <div className="text-center">
          <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#1A5FA0]">
            Common Questions
          </span>
          <h2 className="mt-2 text-3xl font-extrabold text-[#1B2A5C] sm:text-4xl">
            Frequently Asked Questions
          </h2>
          <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-[#27B5E8]" />
        </div>

        <div className="mt-10 space-y-4">
          {FAQS[page].map(({ q, a }, i) => (
            <details
              key={q}
              open={i === 0}
              className="group rounded-2xl bg-[#F5F7FB] ring-1 ring-slate-200 transition-colors open:bg-white open:ring-[#27B5E8]/60"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-2xl p-5 focus-visible:outline-2 focus-visible:outline-[#1A5FA0] [&::-webkit-details-marker]:hidden">
                <h3 className="text-base font-bold text-[#1B2A5C] sm:text-lg">{q}</h3>
                <ChevronDown
                  aria-hidden="true"
                  className="h-5 w-5 shrink-0 text-[#1A5FA0] transition-transform duration-300 group-open:rotate-180"
                />
              </summary>
              <p className="px-5 pb-5 leading-relaxed text-slate-600">{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
