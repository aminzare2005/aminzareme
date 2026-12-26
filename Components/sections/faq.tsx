import { ChevronDown } from "lucide-react";
import Section from "../section";

export const FAQ_ITEMS = [
  {
    question: "What can I build for you?",
    answer:
      "I can build custom high-converting websites and web apps or fast ecommerce storefronts from idea to live website.",
  },
  {
    question: "How fast do I ship?",
    answer:
      "Landing page or simple websites in few days - full web app or ecommerce store in 2-3 weeks - across AI enabled agile method sprints.",
  },
  {
    question: "How can you start working with me?",
    answer:
      "I'm currently open to collaboration on new projects - you can book a quick 30min call on my Google Meet. Also you could contact me via Email, X and WhatsApp.",
  },
] as const;

export default function FAQ() {
  return (
    <Section id="faq">
      <div className="space-y-3">
        {FAQ_ITEMS.map((item, i) => (
          <details
            key={item.question}
            name="faq"
            open={i === 0}
            className="group rounded-2xl border border-line bg-surface transition-colors open:bg-paper"
          >
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-left font-display text-base font-medium tracking-tight text-ink select-none [&::-webkit-details-marker]:hidden">
              <span>{item.question}</span>
              <ChevronDown
                aria-hidden
                className="size-4 shrink-0 text-ink-faint transition-transform duration-200 group-open:rotate-180"
              />
            </summary>
            <p className="px-5 pb-4 text-sm leading-relaxed text-ink-muted">
              {item.answer}
            </p>
          </details>
        ))}
      </div>
    </Section>
  );
}
