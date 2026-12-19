"use client";

import React, { useEffect } from "react";

declare global {
  interface Window {
    Tally?: {
      loadEmbeds: () => void;
    };
  }
}

export const ContactPage: React.FC = () => {
  const tallyFormUrl =
    "https://tally.so/embed/7Xd5ZP?alignLeft=1&hideTitle=1&transparentBackground=1&dynamicHeight=1";

  useEffect(() => {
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
  }, []);

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-neutral-950 text-white">
      <section className="mx-auto w-full max-w-[1440px] px-3 py-6 min-[380px]:px-4 sm:px-6 sm:py-10 md:px-10 md:py-12 xl:px-14 xl:py-16">
        <div className="grid grid-cols-1 items-start gap-8 sm:gap-10 xl:grid-cols-[0.82fr_1.18fr] xl:gap-12 2xl:gap-16">
          {/* LEFT: INTRODUCTION */}
          <div className="flex min-w-0 flex-col justify-center xl:sticky xl:top-20">
            <p className="mb-3 text-[11px] font-medium uppercase tracking-[0.22em] text-neutral-400 sm:mb-4 sm:text-xs sm:tracking-[0.3em]">
              Work with REDPXLS
            </p>

            <h1 className="max-w-2xl text-[1.65rem] font-semibold leading-[1.15] tracking-tight min-[380px]:text-3xl sm:text-4xl md:text-5xl xl:text-[2.85rem] 2xl:text-[3.5rem]">
              Let&apos;s turn your expertise into{" "}
              <span className="text-neutral-500">
                content that drives business.
              </span>
            </h1>

            <p className="mt-3.5 max-w-xl text-sm leading-relaxed text-neutral-400 sm:mt-5 sm:text-base sm:leading-7">
              Tell us about your business, your content requirements, and what
              you want to achieve. We&apos;ll review your enquiry and arrange a
              discovery conversation.
            </p>

            {/* SERVICES */}
            <div className="mt-5 border-t border-neutral-800 pt-4 sm:mt-7 sm:pt-6 xl:mt-6 xl:pt-5">
              <p className="mb-3 text-[11px] uppercase tracking-[0.2em] text-neutral-500 sm:mb-4 sm:text-xs">
                What we work on
              </p>

              <div className="grid grid-cols-1 gap-2.5 text-xs min-[380px]:text-sm text-neutral-300 sm:grid-cols-2 sm:gap-x-6 sm:gap-y-3 xl:grid-cols-1 xl:gap-y-3">
                {[
                  "Founder and executive content",
                  "YouTube and video production",
                  "Webinar-to-pipeline content",
                  "Ongoing content partnerships",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-red-500" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* FOOTER TEXT */}
            <div className="mt-5 border-t border-neutral-800 pt-4 sm:mt-7 sm:pt-5 xl:mt-6">
              <p className="text-xs leading-6 text-neutral-500">
                No generic packages. Tell us what you&apos;re building, and
                we&apos;ll explore the right content partnership.
              </p>
            </div>
          </div>

          {/* RIGHT: TALLY FORM */}
          <div className="w-full min-w-0">
            <div className="w-full overflow-hidden rounded-xl bg-white shadow-2xl shadow-black/30 sm:rounded-2xl">
              <iframe
                data-tally-src={tallyFormUrl}
                title="REDPXLS Project Enquiry"
                width="100%"
                height="980"
                frameBorder="0"
                marginHeight={0}
                marginWidth={0}
                loading="lazy"
                className="block w-full border-0 bg-white"
              />
            </div>

            <p className="mt-3 text-center text-xs text-neutral-500 sm:mt-4">
              Your information is only used to review your project enquiry.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};
