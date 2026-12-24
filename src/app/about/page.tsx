import Image from "next/image";
import SiteLink from "@/components/SiteLink";
import {
  FaMapMarkerAlt,
  FaGlobeAmericas,
  FaCheckCircle,
  FaUtensils,
} from "react-icons/fa";
import PageHeader from "@/components/PageHeader";
import Tag from "@/components/Tag";
import ScrollPanel from "@/components/ScrollPanel";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd from "@/components/JsonLd";
import { origin, pageMetadata } from "@/lib/seo";
import { currentRoleLabel } from "@/lib/profile";

export const metadata = pageMetadata({
  title: "From Physics to Software Engineering",
  description: `Kousha Talebian is a ${currentRoleLabel} in Vancouver. His research spans quantum dots, adaptive control and closed-loop anesthesia.`,
  path: "/about",
});

export default function About() {
  return (
    <div className="relative z-10 h-full pt-8 pb-4 flex flex-col">
      <Breadcrumbs name="About" path="/about" />
      <JsonLd data={{
        "@type": "ProfilePage",
        url: `${origin}/about`,
        mainEntity: { "@id": `${origin}/#person` },
      }} />
      <div className="bg-white/60 rounded-2xl border border-gray-300/50 shadow-lg overflow-hidden h-full flex flex-col">
        <ScrollPanel label="About" className="flex-1">
          <PageHeader
            image={
              <Image
                src="/kousha.webp"
                alt="Kousha Talebian"
                width={96}
                height={96}
                loading="eager"
                className="w-full h-full object-cover"
              />
            }
            title="Kousha Talebian"
            subtitle={currentRoleLabel}
            backUrl="/"
          />
          <div className="p-6 space-y-6">
            <div>
              <h2 className="text-black font-medium text-base mb-3">
                My Story
              </h2>
              <div className="space-y-4 text-gray-700 text-sm leading-relaxed">
                <p>
                  Hey there! 👋 I&apos;m Kousha! I&apos;m an Iranian Canadian
                  who builds technology that actually matters (or at least tries
                  to).
                </p>
                <p>
                  I studied engineering physics at UBC. During an internship at
                  the University of Würzburg, I worked on{" "}
                  <SiteLink className="text-blue-700 underline" href="/research/site-controlled-quantum-dots">
                    site-controlled quantum dots
                  </SiteLink>
                  . I returned to UBC for a master’s in biomedical engineering,
                  where I studied{" "}
                  <SiteLink className="text-blue-700 underline" href="/research/automation-in-anesthesia">
                    adaptive and PID control for anesthesia
                  </SiteLink>
                  .
                </p>
                <p>
                  After university, I moved to San Francisco and slept on a
                  friend&apos;s couch for two weeks until I found my first job.
                  I loved the pace of software engineering in the Bay Area.
                </p>
                <p>
                  I actually got into coding in the most unexpected way:{" "}
                  <a
                    href="https://neopets.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 hover:text-blue-700 underline hover:no-underline transition-colors"
                  >
                    Neopets
                  </a>
                  . Yes, you read that right. My coding career began with
                  crafting HTML pages for my digital companion, and honestly, it
                  was love at first{" "}
                  <code className="px-1.5 py-0.5 bg-gray-200/80 text-gray-700 text-xs rounded font-mono">
                    div
                  </code>
                  . Later in university, I discovered I could fund my entire
                  four-year university education by building and managing
                  websites for student clubs. Who knew that pet page skills
                  would translate into real-world value?
                </p>
                <p>
                  These days, when I&apos;m not deep in code, you&apos;ll find
                  me in my kitchen—which looks more like a gadget graveyard than
                  a place to cook. I&apos;m passionate about culinary
                  experimentation and fermentation, though I should mention
                  I&apos;ve sacrificed more than a few jars to the fermentation
                  gods (my neighbors can attest to the occasional explosive
                  sound effects).
                </p>{" "}
                <p>
                  I&apos;m also a travel enthusiast with 35+ countries under my
                  belt, always hunting for new flavors, perspectives, and the
                  random friends I make in the most unexpected places.
                </p>
                <p>
                  I’m a {currentRoleLabel}. Before that, I worked on voice AI
                  and developer tools at Twilio. One research question I’ve
                  explored is how AI agents can communicate securely with one
                  another.
                </p>
                <p>
                  I started{" "}
                  <SiteLink
                    href="/projects/raincouver"
                    className="text-blue-700 underline"
                  >
                    Raincouver
                  </SiteLink>{" "}
                  to find out how often I could fit a walk into a rainy day.
                  It grew into a weather map that lets me check conditions
                  across Metro Vancouver, neighbourhood by neighbourhood.
                  If you have a question of your own,{" "}
                  <SiteLink
                    className="text-blue-700 underline"
                    href="/contacts"
                  >
                    get in touch
                  </SiteLink>
                  .
                </p>
              </div>
            </div>

            <div>
              <h2 className="text-black font-medium text-base mb-3">
                Quick Facts
              </h2>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                    <FaMapMarkerAlt className="w-4 h-4 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-black font-medium text-sm">
                      Based in Vancouver, BC
                    </p>
                    <p className="text-gray-600 text-xs">
                      Beautiful Pacific Northwest
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                    <FaGlobeAmericas className="w-4 h-4 text-green-600" />
                  </div>
                  <div>
                    <p className="text-black font-medium text-sm">
                      35+ Countries Visited
                    </p>
                    <p className="text-gray-600 text-xs">
                      Always planning the next adventure
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">
                    <FaCheckCircle className="w-4 h-4 text-purple-600" />
                  </div>
                  <div>
                    <p className="text-black font-medium text-sm">
                      15+ Years Experience
                    </p>
                    <p className="text-gray-600 text-xs">
                      Building scalable solutions
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center">
                    <FaUtensils className="w-4 h-4 text-orange-600" />
                  </div>
                  <div>
                    <p className="text-black font-medium text-sm">
                      Passionate Cook
                    </p>
                    <p className="text-gray-600 text-xs">
                      Love experimenting with new flavors
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h2 className="text-black font-medium text-base mb-3">
                Interests & Hobbies
              </h2>
              <div className="flex flex-wrap gap-2">
                {[
                  "Traveling",
                  "Cooking",
                  "Fermentation",
                  "Running",
                  "Dog Dad",
                  "Hiking",
                  "Hardware Hacker",
                  "Pilot in Training",
                  "Piano and Music",
                ].map((interest) => (
                  <Tag key={interest} variant="blue">
                    {interest}
                  </Tag>
                ))}
              </div>
            </div>

            {/* <div className="p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl border border-blue-200/50">
              <div className="flex items-start gap-3">
                <div className="text-blue-600 text-lg">💡</div>
                <div>
                  <h4 className="text-black font-medium text-sm mb-1">
                    Fun Fact
                  </h4>
                  <p className="text-gray-700 text-xs leading-relaxed">
                    I once debugged a critical production issue while hiking in
                    the Swiss Alps! Sometimes the best solutions come when you
                    step away from the screen.
                  </p>
                </div>
              </div>
            </div> */}
          </div>
        </ScrollPanel>
      </div>
    </div>
  );
}
