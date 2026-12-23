import Link from "next/link";
import { PROJECTS_ITEMS } from "@/constants/items";
import { CASE_STUDIES } from "@/constants/case-studies";
import Section from "../section";
import ChromaGrid, { type ChromaItem } from "../farsify/chroma-grid";
import Status from "./status";

const CHROMA_PROJECTS: ChromaItem[] = PROJECTS_ITEMS.map((item) => ({
  image: item.image,
  title: item.title,
  subtitle: item.description,
  accent: item.accent,
  alt: item.title,
}));

function Projects() {
  return (
    <Section
      id="projects"
      label="Projects"
      classNameWrapper="flex flex-col gap-5"
    >
      <div dir="ltr">
        <ChromaGrid
          items={CHROMA_PROJECTS}
          columns={3}
          minCardWidth={140}
          gap={14}
          aspectRatio="16/9"
          cardRadius={20}
          radius={260}
          grayscale={0.85}
          dim={0.04}
          glow={0.45}
          borderGlow={0.8}
          reveal="spotlight"
          frame={false}
          theme="light"
        />
      </div>

      <Status />

      <div className="sr-only">
        <table>
          <thead>
            <tr className="border-b border-line text-ink-faint">
              <th className="px-4 py-2.5 font-mono font-medium">Project</th>
              <th className="px-4 py-2.5 font-mono font-medium">Role</th>
              <th className="px-4 py-2.5 font-mono font-medium">Timeline</th>
              <th className="px-4 py-2.5 font-mono font-medium">Core Stack</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line text-ink-muted">
            {CASE_STUDIES.map((study) => (
              <tr key={study.slug}>
                <td className="px-4 py-2.5 font-medium text-ink">
                  <Link
                    href={`/projects/${study.slug}`}
                    className="underline decoration-line-strong underline-offset-4 hover:text-ink"
                  >
                    {study.title}
                  </Link>
                </td>
                <td className="px-4 py-2.5">{study.role}</td>
                <td className="px-4 py-2.5 font-mono">{study.timeline}</td>
                <td className="px-4 py-2.5">
                  {study.stack.slice(0, 4).join(", ")}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <ul className="sr-only">
        <li className="rounded-xl border border-line bg-surface px-4 py-2.5">
          <strong className="text-ink">Vlonefarsi mobile share:</strong> Over
          90% of shoppers purchase via mobile browsers on{" "}
          <a
            href="https://vlonefarsi.ir"
            target="_blank"
            rel="noopener noreferrer"
            className="underline decoration-line-strong underline-offset-4 hover:text-ink"
          >
            vlonefarsi.ir
          </a>
          .
        </li>
        <li className="rounded-xl border border-line bg-surface px-4 py-2.5">
          <strong className="text-ink">Open-source cadence:</strong> GitHub
          profile metrics sync every 10 hours via server-side{" "}
          <a
            href="https://docs.github.com/en/rest"
            target="_blank"
            rel="noopener noreferrer"
            className="underline decoration-line-strong underline-offset-4 hover:text-ink"
          >
            GitHub REST API
          </a>{" "}
          revalidation.
        </li>
      </ul>
    </Section>
  );
}

export default Projects;
