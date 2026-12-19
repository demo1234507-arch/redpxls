"use client";

import React, { useEffect } from "react";
import { X } from "lucide-react";

interface QuoteModalProps {
  isOpen: boolean;
  initialEmail?: string;
  onClose: () => void;
}

declare global {
  interface Window {
    Tally?: {
      loadEmbeds: () => void;
    };
  }
}

export const QuoteModal: React.FC<QuoteModalProps> = ({
  isOpen,
  onClose,
}) => {
  const tallyFormUrl =
    "https://tally.so/embed/7Xd5ZP?alignLeft=1&hideTitle=1&transparentBackground=1&dynamicHeight=1";

  useEffect(() => {
    if (!isOpen) return;

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    document.addEventListener("keydown", handleEscape);

    const scriptUrl = "https://tally.so/widgets/embed.js";
    const existingScript = document.querySelector(
      `script[src="${scriptUrl}"]`
    ) as HTMLScriptElement | null;

    if (existingScript) {
      window.Tally?.loadEmbeds();
    } else {
      const script = document.createElement("script");
      script.src = scriptUrl;
      script.async = true;

      script.onload = () => {
        window.Tally?.loadEmbeds();
      };

      document.body.appendChild(script);
    }

    return () => {
      document.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/75 backdrop-blur-sm p-0 sm:p-4"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="relative flex h-full w-full flex-col overflow-hidden bg-white shadow-2xl sm:h-[94vh] sm:max-h-[1000px] sm:max-w-5xl sm:rounded-2xl">

        {/* Modal Header */}
        <div className="relative z-10 flex shrink-0 items-center justify-between border-b border-neutral-200 bg-white px-5 py-4 sm:px-7">

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-red-600">
              REDPXLS
            </p>

            <h2 className="mt-1 text-base font-semibold text-neutral-900 sm:text-lg">
              Tell us about your project
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close project enquiry"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-neutral-100 text-neutral-600 transition hover:bg-neutral-200 hover:text-black"
          >
            <X className="h-5 w-5" />
          </button>

        </div>

        {/* Complete Tally Form */}
        <div className="min-h-0 flex-1 overflow-y-auto bg-white">

          <iframe
            data-tally-src={tallyFormUrl}
            title="REDPXLS Project Enquiry Form"
            width="100%"
            height="1200"
            frameBorder="0"
            marginHeight={0}
            marginWidth={0}
            loading="lazy"
            className="block w-full border-0 bg-white"
          />

        </div>

      </div>
    </div>
  );
};
