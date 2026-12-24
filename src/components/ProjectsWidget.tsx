import SiteLink from "@/components/SiteLink";
import { projects } from "@/app/projects/store";
import { visibleResearch } from "@/lib/profile";
import research from "@/data/research.json";
import Tag from "./Tag";

export default function ProjectsWidget() {
  const items = projects.slice(0, 2).map((project) => ({
    href: `/projects/${project.id}`,
    title: project.title,
    description: project.description,
    tags: project.technologies,
    featured: project.featured,
  }));
  return <Latest title="Latest Projects" path="/projects" items={items} />;
}

export function ResearchWidget() {
  const items = visibleResearch(research).slice(0, 2).map((entry) => ({
    href: `/research/${entry.id}`,
    title: entry.title,
    description: entry.teaser ?? entry.summary,
    tags: entry.tags ?? [entry.type],
  }));
  return <Latest title="Latest Research" path="/research" items={items} />;
}

type Preview = {
  href: string;
  title: string;
  description: string;
  tags: string[];
  featured?: boolean;
};

function Latest({ title, path, items }: { title: string; path: string; items: Preview[] }) {
  if (!items.length) return null;

  return (
    <div className="mb-8">
      <div className="bg-white/60 rounded-2xl p-4 sm:p-6 border border-gray-300/50 shadow-lg">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <h2 className="text-black font-semibold text-xl">{title}</h2>
          <SiteLink
            href={path}
            aria-label={`View all ${path.slice(1)}`}
            className="whitespace-nowrap text-blue-600 hover:text-blue-800 text-sm font-medium transition-colors"
          >
            View All →
          </SiteLink>
        </div>

        <div className="space-y-4">
          {items.map((item) => (
            <SiteLink
              key={item.href}
              href={item.href}
              className="block p-4 bg-white/75 rounded-xl border border-gray-200/25 hover:shadow-md transition-all duration-200 hover:scale-[1.01]"
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <h3 className="text-black font-medium text-lg leading-tight">
                    {item.title}
                  </h3>
                  <p className="line-clamp-3 text-gray-700 text-sm mt-1 leading-relaxed">
                    {item.description}
                  </p>
                  <div className="flex flex-wrap gap-2 mt-3">
                    {item.tags.slice(0, 3).map((tag) => (
                      <Tag key={tag} variant="blue">
                        {tag}
                      </Tag>
                    ))}
                    {item.tags.length > 3 && (
                      <Tag variant="blue">
                        +{item.tags.length - 3} more
                      </Tag>
                    )}
                  </div>
                </div>
                {item.featured && (
                  <div className="ml-4 flex-shrink-0">
                    <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                  </div>
                )}
              </div>
            </SiteLink>
          ))}
        </div>
      </div>
    </div>
  );
}
