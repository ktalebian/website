"use client";

import Link from "next/link";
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

export default function Dock() {
  const [isPDFModalOpen, setIsPDFModalOpen] = useState(false);
  return (
    <div className="relative z-10 -mx-4 min-[360px]:-mx-2 sm:mx-0 md:px-6 pb-6">
      <div className="bg-white/60 backdrop-blur-3xl rounded-2xl p-2 md:p-3 border border-gray-300/50 shadow-2xl">
        <div className="flex justify-center items-center gap-0.5 min-[360px]:gap-1.5 sm:gap-3 md:gap-4">
          <Link href="/about" aria-label="About Kousha">
            <div className="w-11 h-11 sm:w-11 sm:h-11 md:w-12 md:h-12 rounded-xl shadow-lg relative cursor-pointer transform transition-all duration-200 hover:scale-110 hover:shadow-xl">
              <div className="absolute inset-0 bg-gradient-to-br from-slate-700 to-slate-800 rounded-xl"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <FaUser className="w-5 h-5 sm:w-5 sm:h-5 md:w-6 md:h-6 text-white" />
              </div>
            </div>
          </Link>

          <Link href="/experiences" aria-label="Professional experience">
            <div className="w-11 h-11 sm:w-11 sm:h-11 md:w-12 md:h-12 rounded-xl shadow-lg relative cursor-pointer transform transition-all duration-200 hover:scale-110 hover:shadow-xl">
              <div className="absolute inset-0 bg-gradient-to-br from-slate-700 to-slate-800 rounded-xl"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <FaBriefcase className="w-5 h-5 sm:w-5 sm:h-5 md:w-6 md:h-6 text-white" />
              </div>
            </div>
          </Link>

          <Link href="/projects" aria-label="Projects">
            <div className="w-11 h-11 sm:w-11 sm:h-11 md:w-12 md:h-12 rounded-xl shadow-lg relative cursor-pointer transform transition-all duration-200 hover:scale-110 hover:shadow-xl">
              <div className="absolute inset-0 bg-gradient-to-br from-slate-700 to-slate-800 rounded-xl"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <FaFolder className="w-5 h-5 sm:w-5 sm:h-5 md:w-6 md:h-6 text-white" />
              </div>
            </div>
          </Link>

          <Link href="/contacts" aria-label="Contact Kousha">
            <div className="w-11 h-11 sm:w-11 sm:h-11 md:w-12 md:h-12 rounded-xl shadow-lg relative cursor-pointer transform transition-all duration-200 hover:scale-110 hover:shadow-xl">
              <div className="absolute inset-0 bg-gradient-to-br from-slate-700 to-slate-800 rounded-xl"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <FaAddressBook className="w-5 h-5 sm:w-5 sm:h-5 md:w-6 md:h-6 text-white" />
              </div>
            </div>
          </Link>

          <div className="w-px h-10 md:h-12 bg-gray-400/30 mx-1 sm:mx-2"></div>

          <button
            type="button"
            aria-label="View résumé"
            className="w-11 h-11 sm:w-11 sm:h-11 md:w-12 md:h-12 rounded-xl shadow-lg relative cursor-pointer transform transition-all duration-200 hover:scale-110 hover:shadow-xl block"
            onClick={() => setIsPDFModalOpen(true)}
          >
            <span className="absolute inset-0 bg-gradient-to-br from-blue-500 to-blue-700 rounded-xl"></span>
            <span className="absolute inset-0 flex items-center justify-center">
              <FaFileAlt className="w-5 h-5 sm:w-5 sm:h-5 md:w-6 md:h-6 text-white" />
            </span>
          </button>

          <a
            href="https://github.com/ktalebian"
            aria-label="Kousha Talebian on GitHub"
            target="_blank"
            rel="noopener noreferrer"
            className="w-11 h-11 sm:w-11 sm:h-11 md:w-12 md:h-12 rounded-xl shadow-lg relative cursor-pointer transform transition-all duration-200 hover:scale-110 hover:shadow-xl block"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-gray-800 to-black rounded-xl"></div>
            <div className="absolute inset-0 flex items-center justify-center">
              <FaGithub className="w-5 h-5 sm:w-5 sm:h-5 md:w-6 md:h-6 text-white" />
            </div>
          </a>
        </div>
      </div>

      <div className="flex justify-center mt-2">
        <div className="w-32 h-1 bg-white/60 rounded-full"></div>
      </div>

      <PDFModal
        isOpen={isPDFModalOpen}
        onCloseAction={() => setIsPDFModalOpen(false)}
        pdfUrl="/resume.pdf"
        title="Kousha Talebian - Resume"
      />
    </div>
  );
}

Dock.displayName = "Dock";
