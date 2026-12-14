
import React, { useEffect } from "react";

export const ContactPage: React.FC = () => {
  const tallyFormUrl =
    "https://tally.so/embed/7Xd5ZP?alignLeft=1&hideTitle=1&transparentBackground=1&dynamicHeight=1";

  useEffect(() => {
    const existingScript = document.querySelector(
      'script[src="https://tally.so/widgets/embed.js"]'
    );

    if (!existingScript) {
      const script = document.createElement("script");
      script.src = "https://tally.so/widgets/embed.js";
      script.async = true;
      document.body.appendChild(script);
    }
  }, []);

  return (
    <main className="min-h-screen bg-neutral-950 text-white">
      <section className="mx-auto w-full max-w-[1600px] px-5 py-12 sm:px-8 lg:px-12 lg:py-20">

        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-[0.85fr_1.35fr] lg:gap-16">

          {/* LEFT: INTRODUCTION */}
          <div className="flex flex-col justify-center lg:sticky lg:top-28">

            <p className="mb-7 text-xs font-medium uppercase tracking-[0.3em] text-neutral-400">
              Work with REDPXLS
            </p>

            <h1 className="max-w-xl text-4xl font-semibold leading-[1.12] tracking-tight sm:text-5xl lg:text-6xl">
              Let's turn your expertise into{" "}
              <span className="text-neutral-500">
                content that drives business.
              </span>
            </h1>

            <p className="mt-7 max-w-lg text-base leading-8 text-neutral-400">
              Tell us about your business, your content requirements,
              and what you want to achieve. We'll review your enquiry
              and arrange a discovery conversation.
            </p>

            {/* SERVICES */}
            <div className="mt-10 border-t border-neutral-800 pt-7">

              <p className="mb-5 text-xs uppercase tracking-[0.2em] text-neutral-500">
                What we work on
              </p>

              <div className="space-y-4 text-sm text-neutral-300">

                {[
                  "Founder and executive content",
                  "YouTube and video production",
                  "Webinar-to-pipeline content",
                  "Ongoing content partnerships",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <span className="h-1.5 w-1.5 rounded-full bg-red-500" />
                    {item}
                  </div>
                ))}

              </div>
            </div>

            {/* FOOTER TEXT */}
            <div className="mt-12 border-t border-neutral-800 pt-6">
              <p className="text-xs leading-6 text-neutral-500">
                No generic packages. Tell us what you're building,
                and we'll explore the right content partnership.
              </p>
            </div>

          </div>

          {/* RIGHT: LARGE TALLY FORM */}
          <div className="w-full min-w-0">

            <div className="overflow-hidden rounded-2xl bg-white shadow-2xl shadow-black/30">

              <iframe
                data-tally-src={tallyFormUrl}
                title="REDPXLS Project Enquiry"
                width="100%"
                height="1200"
                frameBorder="0"
                marginHeight={0}
                marginWidth={0}
                loading="lazy"
                className="block min-h-[1200px] w-full border-0 bg-white"
              />

            </div>

            <p className="mt-4 text-center text-xs text-neutral-500">
              Your information is only used to review your project enquiry.
            </p>

          </div>

        </div>
      </section>
    </main>
  );
};
