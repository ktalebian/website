"use client";

import SiteLink from "@/components/SiteLink";
import { useState } from "react";
import {
  FaFolder,
  FaBriefcase,
  FaUser,
  FaAddressBook,
  FaFileAlt,
  FaGithub,
} from "react-icons/fa";
import PDFModal from "./PDFModal";

const links = [
  { href: "/about", label: "About Kousha", icon: FaUser },
  { href: "/experiences", label: "Professional experience", icon: FaBriefcase },
  { href: "/projects", label: "Projects", icon: FaFolder },
  { href: "/contacts", label: "Contact Kousha", icon: FaAddressBook },
];

const tile =
  "flex size-[44px] md:size-12 items-center justify-center rounded-xl shadow-lg bg-linear-to-br text-white cursor-pointer motion-safe:transition-transform motion-safe:hover:scale-110 hover:shadow-xl";
const icon = "size-5 md:size-6";

export default function Dock() {
  const [isPDFModalOpen, setIsPDFModalOpen] = useState(false);

  return (
    <div className="relative z-10 -mx-[16px] min-[360px]:-mx-[11px] sm:mx-0 md:px-6 pb-[max(1.5rem,env(safe-area-inset-bottom))]">
      <nav
        aria-label="Dock"
        className="flex justify-center items-center gap-[2px] min-[360px]:gap-[6px] sm:gap-3 md:gap-4 bg-white/60 rounded-2xl p-[8px] md:p-3 border border-gray-300/50 shadow-2xl"
      >
        {links.map(({ href, label, icon: Icon }) => (
          <SiteLink
            key={href}
            href={href}
            aria-label={label}
            className={`${tile} from-slate-700 to-slate-800`}
          >
            <Icon className={icon} />
          </SiteLink>
        ))}

        <div className="w-px h-10 md:h-12 bg-gray-400/30 mx-[4px] sm:mx-2" />

        <button
          type="button"
          aria-label="View résumé"
          aria-haspopup="dialog"
          className={`${tile} from-blue-500 to-blue-700`}
          onClick={() => setIsPDFModalOpen(true)}
        >
          <FaFileAlt className={icon} />
        </button>

        <a
          href="https://github.com/ktalebian"
          aria-label="Kousha Talebian on GitHub"
          target="_blank"
          rel="noopener noreferrer"
          className={`${tile} from-gray-800 to-black`}
        >
          <FaGithub className={icon} />
        </a>
      </nav>

      <div className="mx-auto mt-2 w-32 h-1 bg-white/60 rounded-full" />

      {isPDFModalOpen && (
        <PDFModal
          onCloseAction={() => setIsPDFModalOpen(false)}
          pdfUrl="/resume.pdf"
          title="Kousha Talebian - Resume"
        />
      )}
    </div>
  );
}
