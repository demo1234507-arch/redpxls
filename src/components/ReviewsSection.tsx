import React from 'react';
import { Star, ShieldCheck, Quote } from 'lucide-react';

export const ReviewsSection: React.FC = () => {
  const reviews = [
    {
      id: 'r1',
      author: 'Sarah Jenkins',
      role: 'Head of Content',
      company: 'Nexus Media',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80',
      rating: 5,
      text: 'Redpxls replaced 3 full-time editors for us. The 24-hour turnaround is real — we upload raw footage at 6 PM and wake up to polished YouTube reels.',
      deliverable: 'Short-Form Video Retainer'
    },
    {
      id: 'r2',
      author: 'Marcus Vance',
      role: 'Founder & CEO',
      company: 'Aura SaaS',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&q=80',
      rating: 5,
      text: 'Their web team redesigned our Framer marketing page in 48 hours. Our sign-up conversion rate jumped from 2.1% to 6.8% in the first week.',
      deliverable: 'Web & Landing Page Design'
    },
    {
      id: 'r3',
      author: 'Elena Rostova',
      role: 'Creator (1.4M Subs)',
      company: 'YouTube Creator',
      avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=120&q=80',
      rating: 5,
      text: 'The thumbnail CTRs speak for themselves. +22% average CTR lift across my last 12 videos. I will never use another design agency.',
      deliverable: 'High-CTR Thumbnails'
    },
  ];

  return (
    <section className="py-20 px-4 bg-white border-t border-slate-200/60">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 bg-amber-50 text-amber-700 font-bold text-xs px-3 py-1 rounded-full mb-3">
            <div className="flex text-amber-500">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
              ))}
            </div>
            <span>4,500+ Five-Star Reviews</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-black text-slate-900 font-heading tracking-tight">
            Trusted by creators & hyper-growth brands.
          </h2>
          <p className="text-slate-600 mt-3 text-base sm:text-lg">
            US headquarters with vetted top 1% global creative talent available around the clock.
          </p>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviews.map((rev) => (
            <div
              key={rev.id}
              className="bg-[#f8fafc] rounded-3xl p-7 border border-slate-200/80 shadow-xs flex flex-col justify-between relative"
            >
              <Quote className="w-8 h-8 text-red-200 absolute top-6 right-6" />

              <div>
                <div className="flex text-amber-400 mb-4">
                  {[...Array(rev.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>

                <p className="text-slate-700 text-sm leading-relaxed font-medium">
                  "{rev.text}"
                </p>
              </div>

              <div className="pt-6 mt-6 border-t border-slate-200/60 flex items-center gap-3">
                <img
                  src={rev.avatar}
                  alt={rev.author}
                  referrerPolicy="no-referrer"
                  className="w-10 h-10 rounded-full object-cover border border-white shadow-xs"
                />
                <div>
                  <div className="text-sm font-bold text-slate-900">{rev.author}</div>
                  <div className="text-xs text-slate-500">{rev.role} · <span className="text-slate-700 font-semibold">{rev.company}</span></div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Trust Badges Bar */}
        <div className="mt-14 p-6 bg-red-50/70 rounded-3xl border border-red-100 flex flex-wrap items-center justify-around gap-6 text-center">
          <div>
            <div className="text-2xl font-black text-red-950 font-heading">24 Hours</div>
            <div className="text-xs font-semibold text-red-700">Average First Cut Delivery</div>
          </div>
          <div className="h-8 w-[1px] bg-red-200 hidden sm:block"></div>
          <div>
            <div className="text-2xl font-black text-red-950 font-heading">10,000+</div>
            <div className="text-xs font-semibold text-red-700">Projects Delivered</div>
          </div>
          <div className="h-8 w-[1px] bg-red-200 hidden sm:block"></div>
          <div>
            <div className="text-2xl font-black text-red-950 font-heading">100%</div>
            <div className="text-xs font-semibold text-red-700">Money-Back Guarantee</div>
          </div>
        </div>

      </div>
    </section>
  );
};
