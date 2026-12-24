import SiteLink from "@/components/SiteLink";
import {
  FaExternalLinkAlt,
  FaGithub,
  FaChevronRight,
  FaFolder,
} from "react-icons/fa";
import PageHeader from "@/components/PageHeader";
import Tag from "@/components/Tag";
import { projects } from "./store";

import ScrollPanel, { paginate, type ListProps } from "@/components/ScrollPanel";
import Breadcrumbs from "@/components/Breadcrumbs";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ searchParams }: ListProps) {
  const { url } = await paginate(projects, "/projects", searchParams);
  return pageMetadata({
    title: "Software Projects and Open Source Tools",
    description:
      "Explore Kousha Talebian’s projects, including Raincouver’s Metro Vancouver weather map, a bilingual teaching archive, developer tools and an event platform.",
    path: url,
  });
}

export default async function Projects({ searchParams }: ListProps) {
  const { items, pager } = await paginate(projects, "/projects", searchParams);
  return (
    <div className="relative z-10 h-full pt-8 pb-4 flex flex-col">
      <Breadcrumbs name="Projects" path="/projects" />
      <div className="bg-white/60 rounded-2xl border border-gray-300/50 shadow-lg overflow-hidden h-full flex flex-col">
        <ScrollPanel label="Projects" className="flex-1">
          <PageHeader
            icon={<FaFolder className="w-8 h-8 text-white" />}
            title="Projects"
            subtitle="Local websites, developer tools and software for events"
            gradientFrom="from-purple-500"
            gradientTo="to-purple-600"
            backUrl="/"
          />

          {pager}
          <div className="divide-y divide-gray-300/30">
            {items.map((project) => (
              <div
                key={project.id}
                className="p-4 hover:bg-white/30 transition-colors"
              >
                <div className="flex items-start gap-4">
                  <div className="flex-1 min-w-0">
                    <SiteLink
                      href={`/projects/${project.id}`}
                      className="block cursor-pointer"
                    >
                      <div className="flex items-center gap-2 mb-1">
                        <h2 className="text-black font-medium text-base">
                          {project.title}
                        </h2>
                        {project.featured && (
                          <span className="text-xs bg-blue-100 text-blue-800 px-2 py-0.5 rounded-full font-medium">
                            ⭐
                          </span>
                        )}
                      </div>

                      <p className="text-gray-600 text-sm mb-2 leading-relaxed">
                        {project.longDescription}
                      </p>
                    </SiteLink>

                    <div className="flex flex-wrap gap-1 mb-3">
                      {project.technologies.slice(0, 3).map((tech) => (
                        <Tag key={tech} variant="blue">
                          {tech}
                        </Tag>
                      ))}
                      {project.technologies.length > 3 && (
                        <Tag variant="gray">
                          +{project.technologies.length - 3}
                        </Tag>
                      )}
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 px-2 py-1 bg-blue-600 text-white text-xs font-medium rounded hover:bg-blue-700 transition-colors"
                        >
                          <FaExternalLinkAlt className="w-3 h-3" />
                          {project.liveUrl.endsWith(".pdf")
                            ? "View PDF"
                            : "View"}
                          <span className="sr-only"> — {project.title}</span>
                        </a>
                      )}

                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 px-2 py-1 bg-gray-800 text-white text-xs font-medium rounded hover:bg-gray-900 transition-colors"
                        >
                          <FaGithub className="w-3 h-3" />
                          Code
                          <span className="sr-only"> for {project.title}</span>
                        </a>
                      )}
                    </div>
                  </div>

                  <SiteLink
                    href={`/projects/${project.id}`}
                    aria-label={`Read about ${project.title}`}
                  >
                    <FaChevronRight className="w-5 h-5 text-gray-400 flex-shrink-0 cursor-pointer" />
                  </SiteLink>
                </div>
              </div>
            ))}
          </div>
          {pager}
        </ScrollPanel>
      </div>
    </div>
  );
}
