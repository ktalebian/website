import { notFound } from "next/navigation";
import { FaArrowLeft, FaExternalLinkAlt } from "react-icons/fa";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd from "@/components/JsonLd";
import ScrollPanel, { listUrl, pageSize } from "@/components/ScrollPanel";
import SiteLink from "@/components/SiteLink";
import research from "@/data/research.json";
import { visibleResearch, type ResearchEntry } from "@/lib/profile";
import { author, origin, pageMetadata } from "@/lib/seo";

const entries = visibleResearch(research);
type Props = { params: Promise<{ id: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return entries.map(({ id }) => ({ id }));
}

function getEntry(id: string) {
  const entry = entries.find((item) => item.id === id);
  if (!entry) notFound();
  return entry;
}

export async function generateMetadata({ params }: Props) {
  const entry = getEntry((await params).id);
  const metadata = pageMetadata({
    title: entry.pageTitle ?? entry.title,
    description: entry.description ?? entry.summary,
    path: `/research/${entry.id}`,
  });
  if (entry.citation && entry.authors && entry.date) {
    metadata.authors = entry.authors.map((name) => ({ name }));
    metadata.other = {
      citation_title: entry.title,
      citation_author: entry.authors,
      citation_publication_date: entry.date,
    };
    for (const [key, value] of Object.entries(entry.citation)) {
      if (value) metadata.other[`citation_${key}`] = value;
    }
  }
  return metadata;
}

function Publication({ entry }: { entry: ResearchEntry }) {
  const { citation, authors } = entry;
  if (!citation || !authors || !entry.date) return null;
  const institution = citation.dissertation_institution;
  return <JsonLd data={{
    "@type": institution ? "Thesis" : "ScholarlyArticle",
    url: `${origin}/research/${entry.id}`,
    name: entry.title,
    author: authors.map((name) => ({
      "@type": "Person", name,
      "@id": name === author ? `${origin}/#person` : undefined,
    })),
    datePublished: entry.date,
    abstract: entry.abstract,
    description: entry.summary,
    sameAs: citation.doi && `https://doi.org/${citation.doi}`,
    publisher: institution && { "@type": "CollegeOrUniversity", name: institution },
    isPartOf: citation.journal_title && {
      "@type": "PublicationVolume",
      volumeNumber: citation.volume,
      isPartOf: { "@type": "Periodical", name: citation.journal_title },
    },
    publication: citation.conference_title && {
      "@type": "PublicationEvent", name: citation.conference_title,
    },
    pageStart: citation.firstpage,
    pageEnd: citation.lastpage,
  }} />;
}

// Generate A401971 locally so the editable JSON doesn't need 5,000 numbers.
function memorySequence() {
  const seen = new Map<number, number>();
  let value = 0;
  return Array.from({ length: 5000 }, (_, n) => {
    const current = value;
    value = Math.abs(current - (n - (seen.get(current) ?? n)));
    seen.set(current, n);
    return current;
  });
}

function Plot({ id, plot }: Pick<ResearchEntry, "id" | "plot">) {
  const values = plot === "memory" ? memorySequence() : plot;
  if (!Array.isArray(values) || values.length < 2) return null;
  const ranges = values.length > 100 ? [100, values.length] : [values.length];

  return (
    <figure className="grid auto-cols-fr grid-flow-col gap-2 rounded-xl border border-slate-200 bg-white p-3">
      {ranges.map((count, i) => {
        const terms = values.slice(0, count);
        const low = Math.min(0, ...terms);
        const high = Math.max(0, ...terms);
        return (
          <label key={count} className="contents">
            <input type="radio" name={id} defaultChecked={i === 0} className="peer sr-only" />
            <span className="row-start-1 cursor-pointer rounded-lg py-3 text-center text-xs font-medium peer-checked:bg-indigo-50 peer-checked:text-indigo-800 peer-focus-visible:outline-2">
              {count.toLocaleString("en-US")} terms
            </span>
            <span className="relative col-start-1 row-start-2 mx-1 my-2 hidden pl-10 text-xs text-gray-600 peer-checked:block"
              style={{ gridColumnEnd: `span ${ranges.length}` }}>
              <span className="absolute top-0 left-0 -translate-y-1/2">{high}</span>
              <span className="absolute bottom-0 left-0 translate-y-1/2">{low}</span>
              <svg
                className="h-36 w-full overflow-visible border-y border-slate-200"
                viewBox={`0 0 ${count - 1} ${high - low || 1}`}
                preserveAspectRatio="none"
              >
                <polyline
                  fill="none" stroke="#4f46e5" strokeWidth="2" strokeLinejoin="round"
                  vectorEffect="non-scaling-stroke"
                  points={terms.map((v, n) => `${n},${high - v}`).join(" ")}
                />
              </svg>
            </span>
          </label>
        );
      })}
    </figure>
  );
}

export default async function ResearchDetail({ params }: Props) {
  const entry = getEntry((await params).id);
  const page = Math.floor(entries.indexOf(entry) / pageSize) + 1;
  const related = entries.filter((item) =>
    entry.related?.includes(item.id) || item.related?.includes(entry.id),
  );

  return (
    <div className="relative z-10 flex h-full flex-col pt-8 pb-4">
      <Breadcrumbs section="research" name={entry.title} path={`/research/${entry.id}`} />
      <Publication entry={entry} />
      <ScrollPanel
        label="Research details"
        className="relative h-full rounded-2xl border border-gray-300/50 bg-white/60 shadow-lg"
      >
        <div className="relative border-b border-gray-300/30 p-4 sm:p-6 sm:text-center">
          <SiteLink
            href={listUrl("/research", page)}
            aria-label="Back to all research"
            className="absolute top-1/2 left-1 -translate-y-1/2 rounded-lg p-3 hover:bg-white/50 sm:left-3"
          >
            <FaArrowLeft className="size-5 text-gray-600" />
          </SiteLink>
          <h1 className="pl-9 text-lg font-semibold text-balance text-black sm:px-7 sm:text-xl">{entry.title}</h1>
        </div>
        <article className="space-y-5 p-4 text-sm leading-relaxed text-gray-700 sm:p-6">
          <div>
            <p className="font-medium text-balance text-indigo-700">
              {entry.type}
              {entry.date && <span className="font-normal text-gray-600"> · {entry.date}</span>}
            </p>
            {entry.authors && <p className="mt-1">{new Intl.ListFormat("en-GB").format(entry.authors)}</p>}
          </div>
          {entry.abstract ? (
            <section>
              <h2 className="mb-2 text-base font-medium text-black">Abstract</h2>
              <p className="whitespace-pre-line">{entry.abstract}</p>
            </section>
          ) : <p>{entry.summary}</p>}
          {entry.plot && <Plot id={entry.id} plot={entry.plot} />}
          {entry.note && !entry.abstract && <p>{entry.note}</p>}
          {entry.questions && (
            <section>
              <h2 className="mb-2 text-base font-medium text-black">Open questions</h2>
              <ul className="list-disc space-y-1 pl-5 marker:text-indigo-500">
                {entry.questions.map((question) => <li key={question}>{question}</li>)}
              </ul>
            </section>
          )}
          <div className="flex flex-wrap gap-3">
            {Object.entries(entry.links).map(([label, href]) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 flex-auto items-center justify-center gap-2 rounded-xl bg-blue-700 px-4 py-2 font-medium text-white hover:bg-blue-800"
              >
                <FaExternalLinkAlt className="size-4 shrink-0" aria-hidden="true" />
                {label}
              </a>
            ))}
          </div>
          {related.length > 0 && (
            <section>
              <h2 className="mb-2 text-base font-medium text-black">Related research</h2>
              <ul className="space-y-2">
                {related.map((item) => (
                  <li key={item.id}>
                    <SiteLink className="text-blue-700 underline" href={`/research/${item.id}`}>
                      {item.title}
                    </SiteLink>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </article>
      </ScrollPanel>
    </div>
  );
}
