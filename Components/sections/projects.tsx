import { PROJECTS_ITEMS } from "@/constants/items";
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
      classNameWrapper="flex flex-col gap-4"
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
    </Section>
  );
}

export default Projects;
