import SiteLink from "@/components/SiteLink";
import {
  FaLinkedin,
  FaGithub,
  FaMapMarkerAlt,
  FaExternalLinkAlt,
  FaAddressBook,
} from "react-icons/fa";
import CopyContacts from "./CopyContacts";
import ScrollPanel from "@/components/ScrollPanel";
import PageHeader from "@/components/PageHeader";
import { contactEmail } from "@/lib/profile";

const textLink =
  "text-blue-700 underline underline-offset-2 hover:text-blue-900";

export default function Contacts() {
  return (
    <div className="relative z-10 flex-1 min-h-0 pt-8 pb-4">
      <ScrollPanel
        label="Contact"
        className="bg-white/60 rounded-2xl border border-gray-300/50 shadow-lg max-h-full"
      >
        <PageHeader
          icon={<FaAddressBook className="w-8 h-8 text-white" />}
          title="Contact"
          subtitle="Kousha Talebian · Vancouver, BC"
          gradientFrom="from-green-500"
          gradientTo="to-green-600"
          backUrl="/"
        />

        <div className="divide-y divide-gray-300/30">
          <CopyContacts />

          <div>
            <a
              href="https://linkedin.com/in/koushatalebian"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 p-4 hover:bg-white/30 transition-colors"
            >
              <div className="w-10 h-10 bg-blue-700 rounded-full flex items-center justify-center">
                <FaLinkedin className="w-5 h-5 text-white" />
              </div>
              <div className="flex-1">
                <p className="text-gray-600 text-xs uppercase tracking-wide">
                  LinkedIn
                </p>
                <p className="text-black font-medium">
                  linkedin.com/in/
                  <wbr />
                  koushatalebian
                </p>
              </div>
              <FaExternalLinkAlt className="w-4 h-4 text-gray-400" />
            </a>
          </div>

          <div>
            <a
              href="https://github.com/ktalebian"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 p-4 hover:bg-white/30 transition-colors"
            >
              <div className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center">
                <FaGithub className="w-5 h-5 text-white" />
              </div>
              <div className="flex-1">
                <p className="text-gray-600 text-xs uppercase tracking-wide">
                  GitHub
                </p>
                <p className="text-black font-medium">
                  github.com/
                  <wbr />
                  ktalebian
                </p>
              </div>
              <FaExternalLinkAlt className="w-4 h-4 text-gray-400" />
            </a>
          </div>

          <div className="p-4">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-red-500 rounded-full flex items-center justify-center">
                <FaMapMarkerAlt className="w-5 h-5 text-white" />
              </div>
              <div className="flex-1">
                <p className="text-gray-600 text-xs uppercase tracking-wide">
                  Location
                </p>
                <p className="text-black font-medium">Vancouver, BC, Canada</p>
              </div>
            </div>
          </div>
        </div>

        <section className="p-4 space-y-3 border-t border-gray-300/30 text-sm leading-relaxed text-gray-700">
          <h2 className="font-semibold text-black text-base">Get in touch</h2>
          <p>
            Tap my email address or phone number above to copy it. You can also{" "}
            <a href={`mailto:${contactEmail}`} className={textLink}>
              write me an email
            </a>{" "}
            or{" "}
            <a href="tel:+17786519569" className={textLink}>
              call me directly
            </a>
            . I’m based in Vancouver, British Columbia, on Pacific time.
          </p>
          <details>
            <summary className="font-medium text-black cursor-pointer py-1">
              Where can I find your résumé?
            </summary>
            <p className="mt-2">
              You can{" "}
              <a className={textLink} href="/resume.pdf">
                open my résumé as a PDF
              </a>{" "}
              or browse my{" "}
              <SiteLink className={textLink} href="/experiences">
                engineering experience
              </SiteLink>{" "}
              by role. The PDF gives you a short overview you can share. The
              role pages go into more detail about the projects I worked on, the
              engineering decisions involved and the results. If you’re reaching
              out about a role, a link to the job description and a few words
              about the team are a good place to start.
            </p>
          </details>
          <details>
            <summary className="font-medium text-black cursor-pointer py-1">
              How do I report a problem with a project?
            </summary>
            <p className="mt-2">
              Find the project in my{" "}
              <SiteLink className={textLink} href="/projects">
                portfolio
              </SiteLink>
              . If it has a Code link, that takes you to its GitHub repository.
              You can also email me a link to the page, the steps you took and
              what happened. A screenshot helps with layout problems. Please
              crop out personal information and leave passwords and API keys out
              of reports.
            </p>
          </details>
          <details>
            <summary className="font-medium text-black cursor-pointer py-1">
              Does the Raincouver map look different from the weather outside?
            </summary>
            <p className="mt-2">
              If a reading on{" "}
              <SiteLink className={textLink} href="/projects/raincouver">
                Raincouver
              </SiteLink>{" "}
              looks off, send me the neighbourhood, date and time, and tell me
              whether you were looking at live radar or an hourly forecast.
              The map estimates conditions at one point in each area, so a
              shower can miss that spot and still reach your street. There’s
              no need to share your address.
            </p>
          </details>
          <details>
            <summary className="font-medium text-black cursor-pointer py-1">
              Found a broken link in the teaching archive?
            </summary>
            <p className="mt-2">
              I maintain an independent{" "}
              <SiteLink className={textLink} href="/projects/sogi123">
                SOGI 123 Archive
              </SiteLink>
              . Send the address of the page where you found the link, the
              resource title and whether you were using the English or French
              version. For links inside a PDF, the file name and page number
              help me trace the original reference. Please leave student names
              and identifying details out of your message.
            </p>
          </details>
        </section>
      </ScrollPanel>
    </div>
  );
}
