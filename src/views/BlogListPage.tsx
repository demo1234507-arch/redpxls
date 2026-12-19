"use client";

import React, { useState, useEffect } from 'react';
import { 
  Sparkles, 
  Search, 
  BookOpen, 
  Clock, 
  ArrowRight, 
  Tag, 
  User, 
  Filter,
  CheckCircle2
} from 'lucide-react';
import { blogPosts, BlogPost } from '../data/blogData';
import { PageSkeletonLoader } from '../components/PageSkeletonLoader';

interface BlogListPageProps {
  onSelectArticle: (post: BlogPost) => void;
  onStartProject: () => void;
}

export const BlogListPage: React.FC<BlogListPageProps> = ({ onSelectArticle, onStartProject }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setIsLoading(true);
    const timer = setTimeout(() => setIsLoading(false), 200);
    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return <PageSkeletonLoader type="blog" />;
  }

  const categories = ['All', 'Video Editing', 'Design', 'Web & Apps', 'Growth'];

  const filteredPosts = blogPosts.filter((post) => {
    const matchesCategory = selectedCategory === 'All' || post.category === selectedCategory;
    const matchesSearch = 
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  const featuredPost = blogPosts.find(p => p.featured) || blogPosts[0];

  return (
    <div className="min-h-screen py-10 sm:py-16 px-4 sm:px-6 max-w-7xl mx-auto space-y-12 sm:space-y-16">
      
      {/* HEADER SECTION */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-red-100 text-red-700 text-xs font-extrabold uppercase tracking-wider border border-red-200/60 shadow-xs">
          <BookOpen className="w-3.5 h-3.5" />
          <span>Redpxls Blog & Creator Playbooks</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-black text-slate-950 tracking-tight leading-[1.15]">
          Insights, hooks & design systems for <span className="text-red-600">modern brands</span>.
        </h1>
        <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-medium">
          Actionable breakdowns on viral short-form video retention, high-converting web architecture, and B2B growth formulas.
        </p>
      </div>

      {/* SEARCH AND CATEGORY FILTER BAR */}
      <div className="bg-white p-4 sm:p-6 rounded-3xl border border-slate-200/80 shadow-[0_8px_30px_rgb(0,0,0,0.04)] flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Category Pills */}
        <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-red-600 text-white shadow-xs'
                  : 'bg-slate-50 text-slate-700 hover:bg-slate-100'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Search input */}
        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search articles, hooks, React..."
            className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-slate-200 outline-none focus:ring-2 focus:ring-red-500 text-xs font-medium bg-slate-50 focus:bg-white transition-all"
          />
        </div>
      </div>

      {/* FEATURED ARTICLE HERO CARD (When 'All' selected and no search) */}
      {selectedCategory === 'All' && !searchQuery && featuredPost && (
        <div 
          onClick={() => onSelectArticle(featuredPost)}
          className="bg-white rounded-3xl border border-slate-200/80 shadow-[0_8px_30px_rgb(0,0,0,0.04)] overflow-hidden grid grid-cols-1 lg:grid-cols-12 cursor-pointer group hover:border-red-300 transition-all"
        >
          <div className="lg:col-span-7 relative h-64 sm:h-80 lg:h-auto overflow-hidden">
            <img
              src={featuredPost.coverImage}
              alt={featuredPost.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute top-4 left-4 bg-red-600 text-white text-[10px] font-extrabold uppercase tracking-wider px-3 py-1 rounded-full shadow-md flex items-center gap-1">
              <Sparkles className="w-3 h-3" />
              <span>Featured Playbook</span>
            </div>
          </div>

          <div className="lg:col-span-5 p-6 sm:p-10 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="flex items-center gap-3 text-xs text-slate-500 font-semibold">
                <span className="bg-red-50 text-red-600 px-2.5 py-0.5 rounded-full font-bold">{featuredPost.category}</span>
                <span>•</span>
                <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" />{featuredPost.readTime}</span>
              </div>

              <h2 className="text-xl sm:text-2xl font-black text-slate-950 group-hover:text-red-600 transition-colors leading-snug">
                {featuredPost.title}
              </h2>

              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                {featuredPost.excerpt}
              </p>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-slate-100">
              <div className="flex items-center gap-3">
                <img
                  src={featuredPost.author.avatar}
                  alt={featuredPost.author.name}
                  className="w-9 h-9 rounded-full object-cover border border-slate-200"
                />
                <div>
                  <div className="text-xs font-bold text-slate-900">{featuredPost.author.name}</div>
                  <div className="text-[11px] text-slate-500">{featuredPost.author.role}</div>
                </div>
              </div>

              <div className="flex items-center gap-1 text-xs font-bold text-red-600 group-hover:translate-x-1 transition-transform">
                <span>Read Story</span>
                <ArrowRight className="w-4 h-4" />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ARTICLES GRID */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-bold text-slate-950">
            {selectedCategory === 'All' ? 'All Recent Articles' : `${selectedCategory} Articles`} ({filteredPosts.length})
          </h3>
        </div>

        {filteredPosts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPosts.map((post) => (
              <div
                key={post.id}
                onClick={() => onSelectArticle(post)}
                className="bg-white rounded-3xl border border-slate-200/80 shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between overflow-hidden cursor-pointer group hover:-translate-y-1"
              >
                <div>
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={post.coverImage}
                      alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-md text-slate-900 text-[10px] font-extrabold px-2.5 py-1 rounded-full border border-slate-200">
                      {post.category}
                    </div>
                  </div>

                  <div className="p-6 space-y-3">
                    <div className="flex items-center gap-2 text-[11px] text-slate-400 font-semibold">
                      <Clock className="w-3 h-3" />
                      <span>{post.readTime}</span>
                      <span>•</span>
                      <span>{post.date}</span>
                    </div>

                    <h4 className="text-base font-black text-slate-950 group-hover:text-red-600 transition-colors leading-snug line-clamp-2">
                      {post.title}
                    </h4>

                    <p className="text-xs text-slate-600 leading-relaxed font-normal line-clamp-3">
                      {post.excerpt}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-2 flex items-center justify-between border-t border-slate-100/80">
                  <div className="flex items-center gap-2">
                    <img
                      src={post.author.avatar}
                      alt={post.author.name}
                      className="w-7 h-7 rounded-full object-cover border border-slate-200"
                    />
                    <span className="text-xs font-bold text-slate-700">{post.author.name}</span>
                  </div>

                  <div className="text-xs font-bold text-red-600 group-hover:translate-x-1 transition-transform flex items-center gap-1">
                    <span>Read</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-white p-12 rounded-3xl border border-slate-200 text-center space-y-4">
            <p className="text-sm font-bold text-slate-700">No articles matched your search query "{searchQuery}".</p>
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('All');
              }}
              className="px-5 py-2 rounded-full bg-slate-900 text-white text-xs font-bold"
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>

      {/* CTA FOOTER BANNER */}
      <div className="bg-gradient-to-r from-red-600 to-rose-600 text-white p-8 sm:p-12 rounded-3xl shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-2 text-center md:text-left">
          <h3 className="text-2xl font-black">Want custom edits or design systems built for your channel?</h3>
          <p className="text-xs sm:text-sm text-red-100">Get assigned a dedicated creative director in less than 2 hours.</p>
        </div>
        <button
          onClick={onStartProject}
          className="bg-white text-red-600 hover:bg-slate-50 font-black text-sm px-7 py-3.5 rounded-full shadow-md transition-all cursor-pointer flex-shrink-0"
        >
          Start Your Project
        </button>
      </div>

    </div>
  );
};
