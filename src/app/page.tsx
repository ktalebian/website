import Image from "next/image";
import SiteLink from "@/components/SiteLink";
import { pageMetadata, siteTitle } from "@/lib/seo";
import { currentRoleLabel } from "@/lib/profile";
import Dock from "@/components/Dock";
import ProjectsWidget, { ResearchWidget } from "@/components/ProjectsWidget";
import ScrollPanel from "@/components/ScrollPanel";

export const metadata = pageMetadata({
  path: "/",
  title: siteTitle,
  description: `Kousha Talebian is a ${currentRoleLabel}. Explore his work on voice AI, developer tools and Raincouver, a weather map for Metro Vancouver.`,
});

const textLink =
  "text-blue-700 underline underline-offset-2 hover:text-blue-900";

export default function Home() {
  return (
    <div className="flex-1 min-h-0 flex flex-col">
      <ScrollPanel
        label="Portfolio"
        className="relative z-10 flex-1 -mx-[min(7.5vw,1.5rem)] my-3 p-4 scroll-py-4 sm:my-4 sm:px-6"
      >
        <div className="mb-4 sm:mb-8">
          <SiteLink
            href="/about"
            className="block bg-white/60 rounded-2xl px-4 py-3 sm:p-6 border border-gray-300/50 shadow-lg cursor-pointer transform transition-all duration-200 hover:scale-[1.02] hover:shadow-xl"
          >
            <div className="grid grid-cols-[auto_1fr] items-center gap-x-3 sm:flex sm:items-start sm:gap-4">
              <div className="size-12 sm:size-20 rounded-full shadow-lg flex-shrink-0 overflow-hidden">
                <Image
                  src="/kousha.webp"
                  alt="Kousha Talebian"
                  width={80}
                  height={80}
                  sizes="(min-width: 40rem) 5rem, 3rem"
                  loading="eager"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="contents sm:block flex-1 min-w-0">
                <h1 className="text-black font-semibold text-xl leading-tight">
                  Kousha Talebian
                </h1>
                <p className="col-span-full text-gray-700 text-sm mt-2 sm:leading-relaxed">
                  Hey there! 👋 I’m an Iranian Canadian engineer in Vancouver. I
                  studied physics and biomedical engineering and have spent 15+
                  years writing software. Outside of work, I like to experiment
                  in the kitchen and travel. I’ve been to more than 35 countries
                  so far.
                </p>
                <div className="col-span-full flex flex-col gap-2 mt-3 sm:gap-3 sm:mt-4">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                    <span className="text-gray-600 text-xs">
                      Full-stack Developer
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span className="text-gray-600 text-xs">
                      Based in Vancouver, BC
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                    <span className="text-gray-600 text-xs">
                      {currentRoleLabel}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </SiteLink>
        </div>

        <ProjectsWidget />
        <ResearchWidget />

        <section className="space-y-4 bg-white/60 rounded-2xl p-4 sm:p-6 border border-gray-300/50 shadow-lg text-sm text-gray-700 leading-relaxed">
          <h2 className="text-black font-semibold text-xl">What I work on</h2>
          <p>
            I’m a {currentRoleLabel}. At Twilio, I worked on how AI agents use
            APIs and respond to callers. One of the hardest parts of a voice
            conversation is the silence after you finish speaking. A two-second
            pause is long enough to wonder whether anyone heard you. On the{" "}
            <SiteLink
              className={textLink}
              href="/experiences/twilio-principal-software-engineer-2024"
            >
              Twilio AI Assistant voice channel
            </SiteLink>
            , I cut the model’s response time from two seconds to 300
            milliseconds.
          </p>
          <p>
            Earlier, I worked on Twilio Flex, the software behind contact
            centres. I built tools that let developers{" "}
            <SiteLink
              className={textLink}
              href="/experiences/twilio-staff-software-engineer"
            >
              deploy their own plugins
            </SiteLink>{" "}
            and designed an execution engine that could handle more than a
            thousand workflow transitions a second. My{" "}
            <SiteLink className={textLink} href="/experiences">
              work history
            </SiteLink>{" "}
            goes back to a three-person hardware team at iCracked, where we
            built a battery-powered diagnostic computer and customised Linux to
            get it running in twelve seconds.
          </p>
          <h2 className="text-black font-semibold text-xl">
            How I got started
          </h2>
          <p>
            My first excuse to learn HTML was a virtual pet. I wanted to
            customise its page on Neopets. By the time I got to university,
            building websites for student clubs helped pay for four years of
            school. There’s more about that in{" "}
            <SiteLink className={textLink} href="/about">
              my story
            </SiteLink>
            .
          </p>
          <p>
            Before a walk, I want to know if it’s raining where I’m going.
            I built{" "}
            <SiteLink className={textLink} href="/projects/raincouver">
              Raincouver
            </SiteLink>{" "}
            so I can check the radar and compare hourly forecasts across Metro
            Vancouver. If you’ve tried one of my projects,{" "}
            <SiteLink className={textLink} href="/contacts">
              tell me how it went
            </SiteLink>
            .
          </p>
          <a href="/resume.pdf" className={textLink}>
            Read my résumé (PDF)
          </a>
        </section>
      </ScrollPanel>

      <Dock />
    </div>
  );
}
