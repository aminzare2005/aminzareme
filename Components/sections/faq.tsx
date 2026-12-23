export const FAQ_ITEMS = [
  {
    question: "Who is Amin Zare (aminzare)?",
    answer:
      "Amin Zare (aminzare, also known online as @cwpslxck) is a digital creator, technical product manager, and frontend developer based in Shiraz, Iran. He co-founded the creative web studio HQ4 and builds AI-enabled web products.",
  },
  {
    question: "What products and case studies has Amin Zare built?",
    answer:
      "Documented case studies include Selka (a multi-tenant Persian storefront builder), Vlonefarsi (high-traffic streetwear e-commerce where over 90% of buyers shop on mobile), and Webha (a modern Persian blogging platform MVP).",
  },
  {
    question: "What technology stack does aminzare use?",
    answer:
      "Amin Zare primarily builds with Next.js, React, TypeScript, Tailwind CSS, Prisma, PostgreSQL, Supabase, and TanStack Query, pairing server-rendered performance with clean visual design systems.",
  },
  {
    question: "How can I contact or collaborate with Amin Zare?",
    answer:
      "You can email 2005aminzare@gmail.com directly, book a meeting via Google Calendar on the Contact page, or connect through GitHub (@aminzare2005), LinkedIn, and X (@aminzarex).",
  },
] as const;

export default function FAQ() {
  return (
    <section id="faq" className="sr-only">
      <h2>Frequently Asked Questions</h2>
      <div>
        {FAQ_ITEMS.map((item) => (
          <div key={item.question}>
            <h3>{item.question}</h3>
            <p>{item.answer}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
