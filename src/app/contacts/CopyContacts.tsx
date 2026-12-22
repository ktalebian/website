"use client";

import { useEffect, useRef, useState } from "react";
import { FaEnvelope, FaPhone } from "react-icons/fa";
import { contactEmail } from "@/lib/profile";

const contacts = [
  {
    label: "Email",
    value: contactEmail,
    icon: FaEnvelope,
    color: "bg-blue-500",
  },
  {
    label: "Phone",
    value: "+17786519569",
    display: "+1 (778) 651-9569",
    icon: FaPhone,
    color: "bg-green-500",
  },
];

export default function CopyContacts() {
  const [feedback, setFeedback] = useState<{
    label: string;
    copied: boolean;
  }>();
  const latestAttempt = useRef(0);

  useEffect(() => {
    if (!feedback?.copied) return;
    const timer = setTimeout(() => setFeedback(undefined), 2000);
    return () => clearTimeout(timer);
  }, [feedback]);

  async function copy(label: string, value: string) {
    const attempt = ++latestAttempt.current;
    setFeedback(undefined);
    let copied = false;
    try {
      await navigator.clipboard.writeText(value);
      copied = true;
    } catch {
      // Clipboard access may be unavailable or denied by the browser.
    }
    if (attempt === latestAttempt.current) setFeedback({ label, copied });
  }

  return contacts.map(({ label, value, display, icon: Icon, color }) => (
    <div key={label}>
      <button
        type="button"
        className="flex items-center gap-4 w-full text-left p-4 hover:bg-white/30 transition-colors cursor-pointer"
        onClick={() => copy(label, value)}
      >
        <span
          className={`size-10 shrink-0 ${color} rounded-full flex items-center justify-center`}
        >
          <Icon className="size-5 text-white" />
        </span>
        <span className="min-w-0">
          <span className="sr-only">Copy </span>
          <span className="block text-gray-600 text-xs uppercase tracking-wide">
            {label}
            {feedback?.label === label && feedback.copied && (
              <span aria-hidden="true" className="text-green-800 font-semibold">
                {" "}
                copied!
              </span>
            )}
          </span>
          <span className="block text-black font-medium select-text">
            {display ?? value}
          </span>
        </span>
      </button>
      <p
        role="status"
        className={
          feedback?.label === label && !feedback.copied
            ? "px-4 pb-3 text-sm font-medium text-center text-red-800"
            : "sr-only"
        }
      >
        {feedback?.label === label &&
          (feedback.copied
            ? `${label} copied!`
            : "Couldn’t copy. Use the field below to copy manually.")}
      </p>
      {feedback?.label === label && !feedback.copied && (
        <div className="px-4 pb-4">
          <input
            type="text"
            aria-label={`${label} for manual copying`}
            value={value}
            readOnly
            onFocus={(event) => event.currentTarget.select()}
            onClick={(event) => {
              const field = event.currentTarget;
              // WebKit positions the caret after the tap handler finishes.
              requestAnimationFrame(() => {
                if (document.activeElement === field) {
                  field.setSelectionRange(0, field.value.length);
                }
              });
            }}
            className="w-full rounded-lg border border-gray-500 bg-white p-2 text-base text-black"
          />
        </div>
      )}
    </div>
  ));
}
