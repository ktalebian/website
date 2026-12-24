import { origin } from "@/lib/seo";
import JsonLd from "./JsonLd";

const labels = { projects: "Projects", experiences: "Experience", research: "Mathematics & Research" };

interface BreadcrumbsProps {
  section?: keyof typeof labels;
  name: string;
  path: string;
}

export default function Breadcrumbs({ section, name, path }: BreadcrumbsProps) {
  const trail = [{ name: "Home", path: "/" }];
  if (section) trail.push({ name: labels[section], path: `/${section}` });
  trail.push({ name, path });

  return (
    <JsonLd
      data={{
        "@type": "BreadcrumbList",
        itemListElement: trail.map((entry, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: entry.name,
          item: origin + entry.path,
        })),
      }}
    />
  );
}
