"use client";

import { useEffect, useId, useRef } from "react";
import { FaDownload, FaExternalLinkAlt, FaTimes } from "react-icons/fa";

interface Props {
  onCloseAction: () => void;
  pdfUrl: string;
  title: string;
}

const control =
  "flex items-center justify-center size-11 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg cursor-pointer";

export default function PDFModal({ onCloseAction, pdfUrl, title }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    dialog.current?.showModal();
  }, []);

  return (
    <dialog
      ref={dialog}
      aria-labelledby={titleId}
      onClose={onCloseAction}
      onClick={(event) => {
        if (event.target === event.currentTarget) event.currentTarget.close();
      }}
      className="pdf-dialog fixed inset-0 m-0 w-full h-dvh max-w-none max-h-none bg-transparent open:flex items-center justify-center backdrop:bg-black/50 backdrop:backdrop-blur-sm"
    >
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-6xl h-full max-h-[90dvh] flex flex-col overflow-hidden">
        <div className="flex items-center justify-between gap-2 p-2 sm:p-4 border-b border-gray-200">
          <h2
            id={titleId}
            className="pl-2 text-sm sm:text-lg font-semibold text-gray-900"
          >
            {title}
          </h2>
          <div className="flex shrink-0">
            <a
              href={pdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={control}
              aria-label="Open PDF in a new tab"
              title="Open PDF in a new tab"
            >
              <FaExternalLinkAlt className="size-4" />
            </a>
            <a
              href={pdfUrl}
              download={`${title}.pdf`}
              className={control}
              aria-label="Download PDF"
              title="Download PDF"
            >
              <FaDownload className="size-5" />
            </a>
            <button
              type="button"
              onClick={() => dialog.current?.close()}
              className={control}
              aria-label="Close"
              title="Close"
            >
              <FaTimes className="size-5" />
            </button>
          </div>
        </div>
        <iframe
          src={`${pdfUrl}#toolbar=1&navpanes=0&scrollbar=1&page=1&view=FitH`}
          className="w-full min-h-0 flex-1 border-none"
          title={title}
        />
      </div>
    </dialog>
  );
}
