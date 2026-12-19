"use client";

import React, { useMemo, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Film,
  Play,
  ArrowUpRight
} from 'lucide-react';

import workItems from '../data/workItems.json';

interface WorkItem {
  id: string;
  title: string;
  description?: string;
  category: 'Video' | 'Motion' | 'Design' | 'Web';
  videoUrl: string;
}

interface WorkGalleryProps {
  onStartProject: () => void;
}

const ITEMS_PER_PAGE = 6;

const FILTERS = ['All', 'Video', 'Motion', 'Design', 'Web'] as const;

type Filter = (typeof FILTERS)[number];

export const WorkGallery: React.FC<WorkGalleryProps> = ({
  onStartProject
}) => {
  const [filter, setFilter] = useState<Filter>('All');
  const [currentPage, setCurrentPage] = useState(1);

  const projects = workItems as WorkItem[];

  /**
   * Extract YouTube video ID from:
   * - https://www.youtube.com/watch?v=VIDEO_ID
   * - https://www.youtube.com/embed/VIDEO_ID
   * - https://youtube.com/shorts/VIDEO_ID
   * - https://youtu.be/VIDEO_ID
   */
  const getYoutubeVideoId = (url: string): string | null => {
    const regex =
      /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([^&?/]+)/;

    const match = url.match(regex);

    return match ? match[1] : null;
  };

  /**
   * Convert any YouTube URL into an optimized embed URL.
   */
  const getYoutubeEmbedUrl = (url: string): string => {
    const videoId = getYoutubeVideoId(url);

    if (!videoId) {
      return url;
    }

    return `https://www.youtube-nocookie.com/embed/${videoId}?rel=0&modestbranding=1`;
  };

  /**
   * Filter projects.
   */
  const filteredProjects = useMemo(() => {
    if (filter === 'All') {
      return projects;
    }

    return projects.filter(
      (project) => project.category === filter
    );
  }, [filter, projects]);

  /**
   * Pagination.
   */
  const totalPages = Math.max(
    1,
    Math.ceil(filteredProjects.length / ITEMS_PER_PAGE)
  );

  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;

  const paginatedProjects = useMemo(() => {
    return filteredProjects.slice(
      startIndex,
      startIndex + ITEMS_PER_PAGE
    );
  }, [filteredProjects, startIndex]);

  /**
   * Change category filter and reset page.
   */
  const handleFilterChange = (category: Filter) => {
    setFilter(category);
    setCurrentPage(1);
  };

  /**
   * Navigate to a specific page.
   */
  const goToPage = (page: number) => {
    const safePage = Math.min(
      Math.max(page, 1),
      totalPages
    );

    setCurrentPage(safePage);

    requestAnimationFrame(() => {
      const element = document.getElementById('work-gallery');

      if (element) {
        element.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  };

  const showingFrom =
    filteredProjects.length === 0 ? 0 : startIndex + 1;

  const showingTo = Math.min(
    startIndex + ITEMS_PER_PAGE,
    filteredProjects.length
  );

  return (
    <section
      id="work-gallery"
      className="relative border-t border-slate-200 bg-white px-4 py-24 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">

        {/* =========================
            HEADER
        ========================== */}
        <div className="mb-14 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">

          <div className="max-w-3xl">

            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-red-100 bg-red-50 px-3 py-1.5 text-xs font-bold uppercase tracking-[0.15em] text-red-600">
              <Film className="h-3.5 w-3.5" />
              Selected Work
            </div>

            <h2 className="font-heading text-4xl font-black tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
              Work that makes
              <span className="text-red-600"> brands move.</span>
            </h2>

            <p className="mt-5 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg">
              Explore a selection of SaaS animations, product videos,
              short-form edits, podcast content, and motion design
              created to make products easier to understand and harder
              to ignore.
            </p>
          </div>

          {/* =========================
              FILTERS
          ========================== */}
          <div className="w-full lg:w-auto">
            <div className="flex flex-wrap gap-2 rounded-2xl border border-slate-200 bg-slate-50 p-2">
              {FILTERS.map((category) => {
                const isActive = filter === category;

                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() =>
                      handleFilterChange(category)
                    }
                    className={`rounded-xl px-4 py-2.5 text-xs font-bold transition-all duration-200 ${
                      isActive
                        ? 'bg-slate-950 text-white shadow-sm'
                        : 'bg-transparent text-slate-600 hover:bg-white hover:text-slate-950'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* =========================
            PROJECT COUNT
        ========================== */}
        <div className="mb-8 flex items-center justify-between border-b border-slate-200 pb-5">
          <p className="text-sm font-semibold text-slate-500">
            Showing{' '}
            <span className="text-slate-950">
              {filteredProjects.length}
            </span>{' '}
            {filteredProjects.length === 1
              ? 'project'
              : 'projects'}
          </p>

          <p className="hidden text-xs font-bold uppercase tracking-widest text-slate-400 sm:block">
            {filter === 'All'
              ? 'All Work'
              : `${filter} Work`}
          </p>
        </div>

        {/* =========================
            EMPTY STATE
        ========================== */}
        {filteredProjects.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-slate-300 bg-slate-50 px-6 py-20 text-center">
            <h3 className="text-xl font-bold text-slate-950">
              No work found
            </h3>

            <p className="mt-2 text-sm text-slate-500">
              Try another category.
            </p>
          </div>
        ) : (
          <>
            {/* =========================
                PROJECT GRID
            ========================== */}
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">

              {paginatedProjects.map((project) => (
                <article
                  key={project.id}
                  className="group overflow-hidden rounded-3xl border border-slate-200 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-slate-300 hover:shadow-2xl hover:shadow-slate-200/70"
                >

                  {/* VIDEO */}
                  <div className="relative aspect-video overflow-hidden bg-slate-950">

                    <iframe
                      src={getYoutubeEmbedUrl(project.videoUrl)}
                      title={project.title}
                      className="h-full w-full border-0"
                      loading="lazy"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      allowFullScreen
                    />

                    {/* Category Overlay */}
                    <div className="pointer-events-none absolute left-4 top-4">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/70 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-white backdrop-blur-md">
                        <Play className="h-3 w-3 fill-current" />
                        {project.category}
                      </span>
                    </div>
                  </div>

                  {/* CONTENT */}
                  <div className="p-6">

                    <div className="mb-4 flex items-center justify-between">
                      <span className="text-[10px] font-bold uppercase tracking-[0.15em] text-red-600">
                        {project.category}
                      </span>

                      <ArrowUpRight
                        className="h-4 w-4 text-slate-300 transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-red-600"
                      />
                    </div>

                    <h3 className="font-heading text-xl font-bold leading-tight text-slate-950 transition-colors duration-200 group-hover:text-red-600">
                      {project.title}
                    </h3>

                    {project.description && (
                      <p className="mt-3 line-clamp-3 text-sm leading-6 text-slate-500">
                        {project.description}
                      </p>
                    )}

                    
                  </div>
                </article>
              ))}

            </div>

            {/* =========================
                PAGINATION
            ========================== */}
            {totalPages > 1 && (
              <div className="mt-14 flex flex-col gap-5 rounded-2xl border border-slate-200 bg-slate-50 p-5 sm:flex-row sm:items-center sm:justify-between">

                <div className="text-xs font-semibold text-slate-500">
                  Showing{' '}
                  <span className="font-bold text-slate-950">
                    {showingFrom}
                  </span>{' '}
                  to{' '}
                  <span className="font-bold text-slate-950">
                    {showingTo}
                  </span>{' '}
                  of{' '}
                  <span className="font-bold text-slate-950">
                    {filteredProjects.length}
                  </span>
                </div>

                <div className="flex items-center gap-2">

                  {/* PREVIOUS */}
                  <button
                    type="button"
                    onClick={() =>
                      goToPage(currentPage - 1)
                    }
                    disabled={currentPage === 1}
                    className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-bold text-slate-700 transition-all hover:border-slate-300 hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <ChevronLeft className="h-4 w-4" />
                    Previous
                  </button>

                  {/* PAGE NUMBERS */}
                  <div className="hidden items-center gap-1 sm:flex">
                    {Array.from(
                      { length: totalPages },
                      (_, index) => index + 1
                    ).map((pageNumber) => (
                      <button
                        key={pageNumber}
                        type="button"
                        onClick={() =>
                          goToPage(pageNumber)
                        }
                        className={`h-10 w-10 rounded-xl text-xs font-bold transition-all ${
                          currentPage === pageNumber
                            ? 'bg-red-600 text-white shadow-sm'
                            : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-100'
                        }`}
                      >
                        {pageNumber}
                      </button>
                    ))}
                  </div>

                  {/* NEXT */}
                  <button
                    type="button"
                    onClick={() =>
                      goToPage(currentPage + 1)
                    }
                    disabled={
                      currentPage === totalPages
                    }
                    className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-bold text-slate-700 transition-all hover:border-slate-300 hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    Next
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            )}
          </>
        )}

        {/* =========================
            CTA
        ========================== */}
        <div className="relative mt-20 overflow-hidden rounded-3xl bg-slate-950 px-6 py-14 text-center sm:px-10">

          <div className="pointer-events-none absolute inset-0 opacity-20">
            <div className="absolute -left-20 -top-20 h-64 w-64 rounded-full bg-red-600 blur-3xl" />
            <div className="absolute -bottom-20 -right-20 h-64 w-64 rounded-full bg-red-600 blur-3xl" />
          </div>

          <div className="relative z-10 mx-auto max-w-2xl">

            <p className="text-xs font-bold uppercase tracking-[0.2em] text-red-500">
              Have a project in mind?
            </p>

            <h3 className="mt-4 text-3xl font-black tracking-tight text-white sm:text-4xl">
              Let's turn your idea into something people remember.
            </h3>

            <p className="mx-auto mt-4 max-w-xl text-sm leading-6 text-slate-400 sm:text-base">
              Tell us what you're building, what you're trying to achieve,
              and we'll figure out the right creative direction.
            </p>

            <button
              type="button"
              onClick={onStartProject}
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-red-600 px-7 py-4 text-sm font-bold text-white transition-all duration-200 hover:scale-105 hover:bg-red-700"
            >
              Start Your Project
              <ArrowUpRight className="h-4 w-4" />
            </button>

          </div>
        </div>

      </div>
    </section>
  );
};