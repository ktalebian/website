import { FaChevronRight, FaSquareRootAlt } from "react-icons/fa";
import Breadcrumbs from "@/components/Breadcrumbs";
import PageHeader from "@/components/PageHeader";
import ScrollPanel, { paginate, type ListProps } from "@/components/ScrollPanel";
import SiteLink from "@/components/SiteLink";
import { visibleResearch } from "@/lib/profile";
import research from "@/data/research.json";
import { pageMetadata } from "@/lib/seo";

const entries = visibleResearch(research);
const title = "Mathematics & Research";

export async function generateMetadata({ searchParams }: ListProps) {
  const { url } = await paginate(entries, "/research", searchParams);
  return pageMetadata({
    title,
    description:
      "Kousha Talebian’s research on integer sequences, combinatorial games, adaptive control, closed-loop anesthesia and semiconductor quantum dots.",
    path: url,
  });
}

export default async function Research({ searchParams }: ListProps) {
  const { items, pager } = await paginate(entries, "/research", searchParams);
  return (
    <div className="relative z-10 flex h-full flex-col pt-8 pb-4">
      <Breadcrumbs name={title} path="/research" />
      <ScrollPanel label={title} className="relative h-full rounded-2xl border border-gray-300/50 bg-white/60 shadow-lg">
        <PageHeader
          title={title}
          subtitle="Kousha Talebian"
          icon={<FaSquareRootAlt className="size-8 text-white" />}
          gradientFrom="from-indigo-500"
          gradientTo="to-indigo-700"
          backUrl="/"
        />
        {pager}
        <div className="divide-y divide-gray-300/50">
          {items.map((entry) => (
            <SiteLink
              key={entry.id}
              href={`/research/${entry.id}`}
              className="flex items-center gap-4 p-4 hover:bg-white/40"
            >
              <div className="min-w-0 flex-1">
                <h2 className="text-base font-medium text-balance text-black">{entry.title}</h2>
                <p className="mt-1 text-sm leading-relaxed text-pretty text-gray-700">
                  {entry.teaser ?? entry.summary}
                </p>
                <p className="mt-2 text-xs font-medium text-balance text-indigo-700">
                  {entry.type}
                </p>
              </div>
              <FaChevronRight className="size-5 shrink-0 text-gray-500" aria-hidden="true" />
            </SiteLink>
          ))}
        </div>
        {pager}
      </ScrollPanel>
    </div>
  );
}
