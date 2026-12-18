import SiteLink from "@/components/SiteLink";
import Image from "next/image";
import { FaMapMarkerAlt, FaChevronRight, FaBriefcase } from "react-icons/fa";
import { SiOpenai } from "react-icons/si";
import PageHeader from "@/components/PageHeader";
import Tag from "@/components/Tag";
import { experiences } from "./store";

import ScrollPanel from "@/components/ScrollPanel";
import Breadcrumbs from "@/components/Breadcrumbs";
import { pageMetadata } from "@/lib/seo";
import { currentRole, currentRoleLabel } from "@/lib/profile";

export const metadata = pageMetadata({
  title: `Work at ${currentRole.company}, Twilio and iCracked`,
  description: `Kousha Talebian is a ${currentRoleLabel}. Explore his earlier work on voice AI, developer tools and embedded Linux at Twilio and iCracked.`,
  path: "/experiences",
});

export default function Experiences() {
  return (
    <div className="relative z-10 h-full pt-8 pb-4 flex flex-col">
      <Breadcrumbs name="Experience" path="/experiences" />
      <div className="bg-white/60 rounded-2xl border border-gray-300/50 shadow-lg overflow-hidden h-full flex flex-col">
        <ScrollPanel label="Professional experience" className="flex-1">
          <PageHeader
            icon={<FaBriefcase className="w-8 h-8 text-white" />}
            title="Professional Experience"
            subtitle="From embedded Linux to AI"
            gradientFrom="from-blue-500"
            gradientTo="to-blue-600"
            backUrl="/"
          />

          <section className="flex items-start gap-4 p-4 border-b border-gray-300/30">
            <SiOpenai
              className="size-12 shrink-0 p-1 text-black"
              aria-hidden="true"
            />
            <div className="min-w-0">
              <h2 className="font-medium text-black">{currentRole.position}</h2>
              <div className="flex items-center flex-wrap gap-2 mt-1">
                <span className="text-gray-700 font-medium text-sm">
                  {currentRole.company}
                </span>
                <span className="text-gray-400 text-xs">•</span>
                <span className="text-gray-600 text-sm">
                  {currentRole.duration}
                </span>
                <span className="text-xs bg-green-100 text-green-800 px-2 py-0.5 rounded-full font-medium">
                  Current
                </span>
              </div>
            </div>
          </section>
          <div className="p-4 border-b border-gray-300/30">
            <h2 className="font-semibold text-black mb-1">Previous roles</h2>
            <p className="text-sm leading-relaxed text-gray-700">
              I started out writing software for a battery-powered computer at
              iCracked. At Twilio I moved from developer tools to the services
              that run contact centres, then to voice assistants and APIs for AI
              agents. These projects ranged from getting Linux to boot in
              seconds to keeping software working during a partial outage.
            </p>
          </div>
          <div className="divide-y divide-gray-300/30">
            {experiences.map((experience) => (
              <SiteLink
                key={experience.id}
                href={`/experiences/${experience.id}`}
              >
                <div className="p-4 hover:bg-white/30 transition-colors cursor-pointer">
                  <div className="flex items-start gap-2 sm:gap-4">
                    <div className="flex-shrink-0 w-12 h-12 rounded-lg overflow-hidden relative">
                      <Image
                        src={experience.companyLogo}
                        alt={`${experience.company} logo`}
                        fill
                        sizes="3rem"
                        className="object-contain p-1"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <h2 className="text-black font-medium text-base">
                          {experience.position}
                        </h2>
                      </div>

                      <div className="flex flex-wrap items-center gap-2 mb-2">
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
                        <span className="text-gray-600 text-xs">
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
              </SiteLink>
            ))}
          </div>
        </ScrollPanel>
      </div>
    </div>
  );
}
