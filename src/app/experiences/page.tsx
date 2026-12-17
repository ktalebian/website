import Link from "next/link";
import Image from "next/image";
import { FaMapMarkerAlt, FaChevronRight, FaBriefcase } from "react-icons/fa";
import PageHeader from "@/components/PageHeader";
import Tag from "@/components/Tag";
import { experiences } from "./store";

import Breadcrumbs from "@/components/Breadcrumbs";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Engineering Roles at Twilio and iCracked",
  description:
    "Follow Kousha Talebian’s engineering work at Twilio and iCracked, from embedded Linux and developer tools to distributed systems and voice AI.",
  path: "/experiences",
});

export default function Experiences() {
  return (
    <div className="relative z-10 h-full pt-8 pb-4 flex flex-col">
      <Breadcrumbs name="Experience" path="/experiences" />
      <div className="bg-white/60 backdrop-blur-3xl rounded-2xl border border-gray-300/50 shadow-lg overflow-hidden h-full flex flex-col">
        <div className="flex-1 overflow-y-auto min-h-0">
          <PageHeader
            icon={<FaBriefcase className="w-8 h-8 text-white" />}
            title="Professional Experience"
            subtitle="From embedded Linux to voice AI"
            gradientFrom="from-blue-500"
            gradientTo="to-blue-600"
            backUrl="/"
          />

          <p className="p-4 text-sm leading-relaxed text-gray-700 border-b border-gray-300/30">
            I started out writing software for a battery-powered computer. At
            Twilio I moved from developer tools to the services that run contact
            centres. Today I work on voice assistants and how AI agents call
            APIs. Each role below covers a different engineering problem, from
            getting Linux to boot in seconds to keeping software working during
            a partial outage.
          </p>
          <div className="divide-y divide-gray-300/30">
            {experiences.map((experience) => (
              <Link key={experience.id} href={`/experiences/${experience.id}`}>
                <div className="p-4 hover:bg-white/30 transition-colors cursor-pointer">
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-12 h-12 rounded-lg overflow-hidden relative">
                      <Image
                        src={experience.companyLogo}
                        alt={`${experience.company} logo`}
                        fill
                        className="object-contain p-1"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <h2 className="text-black font-medium text-base">
                          {experience.position}
                        </h2>
                        {experience.current && (
                          <span className="text-xs bg-green-100 text-green-800 px-2 py-0.5 rounded-full font-medium">
                            Current
                          </span>
                        )}
                      </div>

                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-gray-700 font-medium text-sm">
                          {experience.company}
                        </span>
                        <span className="text-gray-400 text-xs">•</span>
                        <span className="text-gray-600 text-sm">
                          {experience.duration}
                        </span>
                      </div>

                      <p className="text-gray-600 text-sm mb-2 leading-relaxed">
                        {experience.description}
                      </p>

                      <div className="flex items-center gap-1 mb-3">
                        <FaMapMarkerAlt className="w-3 h-3 text-red-500" />
                        <span className="text-gray-500 text-xs">
                          {experience.location}
                        </span>
                      </div>

                      <div className="flex flex-wrap gap-1">
                        {experience.technologies.slice(0, 3).map((tech) => (
                          <Tag key={tech} variant="blue">
                            {tech}
                          </Tag>
                        ))}
                        {experience.technologies.length > 3 && (
                          <Tag variant="gray">
                            +{experience.technologies.length - 3}
                          </Tag>
                        )}
                      </div>
                    </div>

                    <FaChevronRight className="w-5 h-5 text-gray-400 flex-shrink-0" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
