"use client";

import { useState } from "react";

const faqs = [
  {
    question: "Can the packages be customised?",
    answer:
      "Yes. Every package can be adjusted according to your preferred dates, budget, hotel category, number of travellers and travel style.",
  },
  {
    question: "Are flights included in the package price?",
    answer:
      "Flights are only included when specifically mentioned. We can also help you compare and book suitable flight options separately.",
  },
  {
    question: "Do you arrange private transfers and sightseeing?",
    answer:
      "Yes. We can arrange private transfers, local sightseeing, experienced drivers and selected activities based on your itinerary.",
  },
  {
    question: "How early should I book my trip?",
    answer:
      "For the best hotel and transport availability, we recommend booking at least four to six weeks in advance, especially during peak seasons.",
  },
  {
    question: "Can you plan trips for families and larger groups?",
    answer:
      "Yes. We plan holidays for couples, families, friends, senior travellers, school groups and larger private groups.",
  },
];

export default function DomesticFAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="relative overflow-hidden bg-slate-50 py-24">
      <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-amber-100/70 blur-3xl" />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-sky-100/70 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <div className="flex items-center gap-3">
              <span className="h-px w-10 bg-amber-500" />

              <p className="text-sm font-semibold uppercase tracking-[0.35em] text-amber-500">
                Questions, answered
              </p>
            </div>

            <h2 className="mt-5 max-w-xl text-4xl font-bold leading-tight tracking-tight text-slate-900 md:text-5xl">
              Everything you need to know
              <span className="block text-amber-500">before you travel.</span>
            </h2>

            <p className="mt-6 max-w-lg text-lg leading-8 text-slate-600">
              Planning a holiday should feel exciting, not confusing. Here are
              answers to some of the most common questions travellers ask us.
            </p>

            <a
              href="https://wa.me/919418041414"
              target="_blank"
              rel="noreferrer"
              className="group mt-9 inline-flex items-center gap-3 rounded-full bg-slate-950 px-7 py-4 font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-amber-400 hover:text-slate-950"
            >
              Ask us anything

              <span className="transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </a>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => {
              const isOpen = openIndex === index;

              return (
                <div
                  key={faq.question}
                  className="overflow-hidden rounded-[1.75rem] border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:shadow-lg"
                >
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    className="flex w-full items-center justify-between gap-6 px-6 py-6 text-left md:px-7"
                    aria-expanded={isOpen}
                  >
                    <span className="text-lg font-semibold text-slate-900">
                      {faq.question}
                    </span>

                    <span
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
                        isOpen
                          ? "rotate-45 bg-amber-400 text-slate-950"
                          : "bg-slate-100 text-slate-900"
                      }`}
                    >
                      +
                    </span>
                  </button>

                  <div
                    className={`grid transition-all duration-300 ${
                      isOpen
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="px-6 pb-6 leading-7 text-slate-600 md:px-7">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}