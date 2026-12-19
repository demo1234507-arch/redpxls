"use client";

import React, { useState, useEffect } from 'react';
import { 
  ArrowLeft, 
  Clock, 
  Calendar, 
  Share2, 
  Check, 
  Sparkles, 
  CheckCircle2, 
  BookOpen, 
  ArrowRight,
  MessageSquare
} from 'lucide-react';
import { BlogPost, blogPosts } from '../data/blogData';
import { PageSkeletonLoader } from '../components/PageSkeletonLoader';

interface BlogDetailPageProps {
  article: BlogPost;
  onBack: () => void;
  onSelectArticle: (post: BlogPost) => void;
  onStartProject: () => void;
}

export const BlogDetailPage: React.FC<BlogDetailPageProps> = ({ 
  article, 
  onBack, 
  onSelectArticle, 
  onStartProject 
}) => {
  const [copiedLink, setCopiedLink] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setIsLoading(true);
    const timer = setTimeout(() => setIsLoading(false), 200);
    return () => clearTimeout(timer);
  }, [article.id]);

  if (isLoading) {
    return <PageSkeletonLoader type="blog" />;
  }

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  const relatedPosts = blogPosts.filter(p => p.id !== article.id).slice(0, 2);

  return (
    <div className="min-h-screen py-10 sm:py-16 px-4 sm:px-6 max-w-4xl mx-auto space-y-10">
      
      {/* BACK BUTTON */}
      <button
        onClick={onBack}
        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-slate-200 text-xs font-bold text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer shadow-xs"
      >
        <ArrowLeft className="w-4 h-4 text-slate-500" />
        <span>Back to All Articles</span>
      </button>

      {/* ARTICLE HEADER */}
      <div className="space-y-6">
        <div className="flex flex-wrap items-center gap-3 text-xs font-bold">
          <span className="bg-red-100 text-red-700 px-3 py-1 rounded-full uppercase tracking-wider">
            {article.category}
          </span>
          <span className="text-slate-400">•</span>
          <span className="text-slate-500 flex items-center gap-1">
            <Clock className="w-3.5 h-3.5" />
            {article.readTime}
          </span>
          <span className="text-slate-400">•</span>
          <span className="text-slate-500 flex items-center gap-1">
            <Calendar className="w-3.5 h-3.5" />
            {article.date}
          </span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-black text-slate-950 tracking-tight leading-[1.15]">
          {article.title}
        </h1>

        <p className="text-lg sm:text-xl text-slate-600 leading-relaxed font-medium">
          {article.excerpt}
        </p>

        {/* AUTHOR & SHARE BAR */}
        <div className="flex flex-wrap items-center justify-between gap-4 py-4 border-y border-slate-200/80">
          <div className="flex items-center gap-3">
            <img
              src={article.author.avatar}
              alt={article.author.name}
              className="w-11 h-11 rounded-full object-cover border border-slate-200 shadow-xs"
            />
            <div>
              <div className="text-sm font-bold text-slate-950">{article.author.name}</div>
              <div className="text-xs text-slate-500">{article.author.role}</div>
            </div>
          </div>

          <button
            onClick={handleShare}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-xs font-bold text-slate-700 transition-colors cursor-pointer"
          >
            {copiedLink ? (
              <>
                <Check className="w-4 h-4 text-emerald-600" />
                <span className="text-emerald-600">Link Copied!</span>
              </>
            ) : (
              <>
                <Share2 className="w-4 h-4 text-slate-500" />
                <span>Share Article</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* COVER IMAGE */}
      <div className="rounded-3xl overflow-hidden shadow-xl border border-slate-200/80">
        <img
          src={article.coverImage}
          alt={article.title}
          className="w-full h-80 sm:h-[450px] object-cover"
        />
      </div>

      {/* KEY TAKEAWAYS BOX */}
      {article.content.takeaways && article.content.takeaways.length > 0 && (
        <div className="bg-red-50/70 border border-red-200/80 p-6 sm:p-8 rounded-3xl space-y-3">
          <div className="flex items-center gap-2 text-xs font-extrabold text-red-700 uppercase tracking-wider">
            <Sparkles className="w-4 h-4 fill-red-600" />
            <span>Key Playbook Takeaways</span>
          </div>
          <ul className="space-y-2.5 text-xs sm:text-sm text-slate-800 font-medium">
            {article.content.takeaways.map((takeaway, idx) => (
              <li key={idx} className="flex items-start gap-3">
                <CheckCircle2 className="w-4 h-4 text-red-600 flex-shrink-0 mt-0.5" />
                <span>{takeaway}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* BODY CONTENT SECTIONS */}
      <div className="space-y-8 text-slate-800 leading-relaxed font-normal text-base sm:text-lg">
        <p className="text-lg sm:text-xl font-medium text-slate-900 leading-relaxed">
          {article.content.intro}
        </p>

        {article.content.sections.map((section, idx) => (
          <div key={idx} className="space-y-4 pt-4">
            <h2 className="text-2xl sm:text-3xl font-black text-slate-950 tracking-tight">
              {section.heading}
            </h2>
            <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
              {section.body}
            </p>

            {section.quote && (
              <div className="my-6 border-l-4 border-red-600 pl-6 py-3 bg-slate-50 rounded-r-2xl italic text-slate-800 font-medium text-sm sm:text-base">
                {section.quote}
              </div>
            )}
          </div>
        ))}

        <div className="pt-6 border-t border-slate-200 space-y-3">
          <h3 className="text-xl font-bold text-slate-950">Summary & Action Plan</h3>
          <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
            {article.content.conclusion}
          </p>
        </div>
      </div>

      {/* TAGS */}
      <div className="flex flex-wrap items-center gap-2 pt-4">
        <span className="text-xs font-bold text-slate-400 uppercase tracking-wider mr-2">Tags:</span>
        {article.tags.map((tag) => (
          <span
            key={tag}
            className="px-3 py-1 rounded-full bg-slate-100 text-slate-700 text-xs font-bold"
          >
            #{tag}
          </span>
        ))}
      </div>

      {/* IN-ARTICLE CONVERSION CTA BOX */}
      <div className="bg-slate-950 text-white p-8 sm:p-10 rounded-3xl shadow-2xl relative overflow-hidden space-y-4">
        <div className="absolute top-0 right-0 w-64 h-64 bg-red-600/20 rounded-full blur-3xl pointer-events-none"></div>
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-600 text-white text-[10px] font-extrabold uppercase tracking-wider">
          <Sparkles className="w-3 h-3" />
          <span>Redpxls Production Services</span>
        </div>
        <h3 className="text-2xl font-black tracking-tight">
          Want edits, graphics or Webflow builds like this delivered in 24 hours?
        </h3>
        <p className="text-xs sm:text-sm text-slate-300 max-w-lg leading-relaxed">
          Skip hiring delays. Get a dedicated creative producer and top 1% editors assigned to your brand today.
        </p>
        <button
          onClick={onStartProject}
          className="bg-red-600 hover:bg-red-700 text-white font-bold text-xs px-6 py-3 rounded-full transition-all cursor-pointer shadow-md"
        >
          Start Your Project Now
        </button>
      </div>

      {/* RELATED ARTICLES */}
      {relatedPosts.length > 0 && (
        <div className="pt-10 border-t border-slate-200/80 space-y-6">
          <h3 className="text-xl font-bold text-slate-950">More Playbooks & Guides</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {relatedPosts.map((rel) => (
              <div
                key={rel.id}
                onClick={() => onSelectArticle(rel)}
                className="bg-white p-5 rounded-3xl border border-slate-200/80 shadow-xs hover:shadow-md transition-all cursor-pointer group"
              >
                <div className="text-[11px] font-bold text-red-600 mb-1">{rel.category}</div>
                <h4 className="font-bold text-slate-950 group-hover:text-red-600 transition-colors text-sm line-clamp-2">
                  {rel.title}
                </h4>
                <div className="mt-3 flex items-center justify-between text-[11px] text-slate-400 font-semibold">
                  <span>{rel.readTime}</span>
                  <span className="text-red-600 font-bold flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                    Read <ArrowRight className="w-3 h-3" />
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

    </div>
  );
};
