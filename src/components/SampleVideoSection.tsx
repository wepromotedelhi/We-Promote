import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowUpRight,
  ExternalLink,
  Pause,
  Play,
  Plus,
  RotateCcw,
  Trash2,
  X,
} from 'lucide-react';
import {
  CLIENT_REVIEWS,
  DEFAULT_INSTAGRAM_EMBEDS,
  SAMPLE_VIDEOS,
} from '../data/agencyData';
import { SAMPLE_VIDEO_IMAGE, SERVICE_PACKAGES } from '../data/packages';
import {
  EmbeddedInstagramReel,
  SampleVideoItem,
  ServicePackage,
  VideoCategory,
} from '../types/store';

interface SampleVideoSectionProps {
  onSelectPackage: (pkg: ServicePackage) => void;
}

const VIDEO_CATEGORIES: VideoCategory[] = [
  'All',
  'Social Media & Ads',
  'WhatsApp & Small Business',
  'AI Search & SEO',
  'Hiring & Careers',
];

const STORAGE_REELS_KEY = 'wepromote_ig_reels_v2';

function parseInstagramShortcode(
  rawUrl: string
): { kind: 'reel' | 'p'; shortcode: string } | null {
  const match = rawUrl
    .trim()
    .match(/instagram\.com\/(?:[^/]+\/)?(reel|reels|p)\/([A-Za-z0-9_-]+)/i);
  if (!match) return null;
  const kind = match[1].toLowerCase() === 'p' ? 'p' : 'reel';
  return { kind, shortcode: match[2] };
}

export const SampleVideoSection: React.FC<SampleVideoSectionProps> = ({ onSelectPackage }) => {
  const [activeCategory, setActiveCategory] = useState<VideoCategory>('All');
  const [activeVideo, setActiveVideo] = useState<SampleVideoItem | null>(null);
  const [activeSceneIndex, setActiveSceneIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [imgFailed, setImgFailed] = useState(false);

  const [embedFormOpen, setEmbedFormOpen] = useState(false);
  const [reelUrlInput, setReelUrlInput] = useState('');
  const [reelTitleInput, setReelTitleInput] = useState('');
  const [reelCategoryInput, setReelCategoryInput] =
    useState<Exclude<VideoCategory, 'All'>>('Social Media & Ads');
  const [embedError, setEmbedError] = useState('');

  const [embeddedReels, setEmbeddedReels] = useState<EmbeddedInstagramReel[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_REELS_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // Ignore malformed storage
    }
    return DEFAULT_INSTAGRAM_EMBEDS;
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_REELS_KEY, JSON.stringify(embeddedReels));
    } catch {
      // Ignore storage quota issues
    }
  }, [embeddedReels]);

  useEffect(() => {
    if (!activeVideo || !isPlaying) return;
    const timer = window.setInterval(() => {
      setActiveSceneIndex((prev) => {
        if (prev + 1 >= activeVideo.scenes.length) {
          setIsPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, 3200);
    return () => window.clearInterval(timer);
  }, [activeVideo, isPlaying]);

  useEffect(() => {
    if (!activeVideo) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsPlaying(false);
        setActiveVideo(null);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [activeVideo]);

  const filteredEmbeddedReels = useMemo(() => {
    if (activeCategory === 'All') return embeddedReels;
    return embeddedReels.filter((r) => r.videoCategory === activeCategory);
  }, [activeCategory, embeddedReels]);

  const filteredSampleVideos = useMemo(() => {
    if (activeCategory === 'All') return SAMPLE_VIDEOS;
    return SAMPLE_VIDEOS.filter((v) => v.videoCategory === activeCategory);
  }, [activeCategory]);

  const openVideoModal = (video: SampleVideoItem) => {
    setActiveVideo(video);
    setActiveSceneIndex(0);
    setIsPlaying(true);
  };

  const handleOrderRelated = (packageId: string) => {
    const found = SERVICE_PACKAGES.find((p) => p.id === packageId);
    if (found) {
      setIsPlaying(false);
      setActiveVideo(null);
      onSelectPackage(found);
    }
  };

  const handleAddInstagramEmbed = (e: React.FormEvent) => {
    e.preventDefault();
    setEmbedError('');

    const parsed = parseInstagramShortcode(reelUrlInput);
    if (!parsed) {
      setEmbedError(
        'Paste a valid Instagram Reel or Post URL (e.g. https://www.instagram.com/reel/CODE/).'
      );
      return;
    }

    const newReel: EmbeddedInstagramReel = {
      id: `${parsed.kind}-${parsed.shortcode}-${Date.now()}`,
      shortcode: parsed.shortcode,
      kind: parsed.kind,
      originalUrl: reelUrlInput.trim(),
      title: reelTitleInput.trim() || `@wepromote.in ${parsed.kind === 'reel' ? 'Reel' : 'Post'}`,
      videoCategory: reelCategoryInput,
    };

    setEmbeddedReels((prev) => [newReel, ...prev]);
    setReelUrlInput('');
    setReelTitleInput('');
    setActiveCategory(reelCategoryInput);
    setEmbedFormOpen(false);
  };

  const handleRemoveEmbed = (id: string) => {
    setEmbeddedReels((prev) => prev.filter((item) => item.id !== id));
  };

  const featuredProof = CLIENT_REVIEWS[1];

  return (
    <section id="sample-video" className="border-b border-zinc-200 bg-white py-14 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-xs font-medium tracking-wide text-zinc-500">
              Sample Video &amp; Live Instagram Feed · @wepromote.in
            </p>
            <h2 className="font-display mt-1.5 text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl text-balance">
              Category-Wise Reels &amp; Campaign Showcase
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <a
              href="https://www.instagram.com/wepromote.in/reels/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-zinc-300 bg-white px-4 text-xs font-semibold text-zinc-800 transition-colors hover:border-zinc-950 hover:text-zinc-950 whitespace-nowrap"
            >
              <span>Follow @wepromote.in</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
            <button
              type="button"
              onClick={() => setEmbedFormOpen((prev) => !prev)}
              className="inline-flex h-10 items-center gap-1.5 rounded-lg bg-zinc-950 px-4 text-xs font-semibold text-white transition-colors hover:bg-blue-700 whitespace-nowrap"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>Add Reel URL</span>
            </button>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Sample video categories"
          className="mt-6 flex items-center gap-1.5 overflow-x-auto pb-2"
        >
          {VIDEO_CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            const count =
              category === 'All'
                ? embeddedReels.length
                : embeddedReels.filter((r) => r.videoCategory === category).length;
            return (
              <button
                key={category}
                role="tab"
                aria-selected={isActive}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`h-9 rounded-lg px-3.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'bg-zinc-950 text-white'
                    : 'border border-zinc-200 bg-[#FAFAFA] text-zinc-600 hover:border-zinc-300 hover:text-zinc-950'
                }`}
              >
                {category} ({count})
              </button>
            );
          })}
        </div>

        {/* Embed Reel URL Form */}
        {embedFormOpen && (
          <form
            onSubmit={handleAddInstagramEmbed}
            className="mt-5 rounded-xl border border-zinc-200 bg-zinc-50 p-5"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="font-display text-sm font-bold text-zinc-950">
                  Embed Additional Reel or Post from @wepromote.in
                </h3>
                <p className="mt-0.5 text-xs text-zinc-600">
                  Paste any Instagram Reel or Post URL and assign its category.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setEmbedFormOpen(false)}
                aria-label="Close embed form"
                className="rounded p-1 text-zinc-500 hover:text-zinc-950"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {embedError && (
              <p className="mt-3 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs font-medium text-red-700">
                {embedError}
              </p>
            )}

            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-12">
              <div className="sm:col-span-5">
                <label htmlFor="ig-reel-url" className="block text-xs font-semibold text-zinc-800">
                  Instagram Reel / Post URL *
                </label>
                <input
                  id="ig-reel-url"
                  type="url"
                  required
                  value={reelUrlInput}
                  onChange={(e) => setReelUrlInput(e.target.value)}
                  placeholder="https://www.instagram.com/reel/..."
                  className="mt-1 h-10 w-full rounded-lg border border-zinc-300 bg-white px-3 text-sm focus:border-blue-700 focus:outline-none"
                />
              </div>

              <div className="sm:col-span-3">
                <label htmlFor="ig-reel-cat" className="block text-xs font-semibold text-zinc-800">
                  Category
                </label>
                <select
                  id="ig-reel-cat"
                  value={reelCategoryInput}
                  onChange={(e) =>
                    setReelCategoryInput(e.target.value as Exclude<VideoCategory, 'All'>)
                  }
                  className="mt-1 h-10 w-full rounded-lg border border-zinc-300 bg-white px-3 text-xs font-semibold text-zinc-800 focus:border-blue-700 focus:outline-none"
                >
                  {VIDEO_CATEGORIES.filter((c) => c !== 'All').map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="ig-reel-title" className="block text-xs font-semibold text-zinc-800">
                  Title (Optional)
                </label>
                <input
                  id="ig-reel-title"
                  type="text"
                  value={reelTitleInput}
                  onChange={(e) => setReelTitleInput(e.target.value)}
                  placeholder="Campaign title"
                  className="mt-1 h-10 w-full rounded-lg border border-zinc-300 bg-white px-3 text-sm focus:border-blue-700 focus:outline-none"
                />
              </div>

              <div className="flex items-end sm:col-span-2">
                <button
                  type="submit"
                  className="h-10 w-full rounded-lg bg-blue-700 px-4 text-xs font-semibold text-white transition-colors hover:bg-blue-800 whitespace-nowrap"
                >
                  Embed Video
                </button>
              </div>
            </div>
          </form>
        )}

        {/* Embedded Live Instagram Reels & Posts Grid */}
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredEmbeddedReels.map((reel) => (
            <article
              key={reel.id}
              className="flex flex-col overflow-hidden rounded-xl border border-zinc-200 bg-[#FAFAFA]"
            >
              <div className="flex items-start justify-between gap-2 border-b border-zinc-200 bg-white px-4 py-3.5">
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5 text-[11px] font-medium text-zinc-500">
                    <span className="text-zinc-800">{reel.videoCategory}</span>
                    <span aria-hidden="true">·</span>
                    <span>{reel.kind === 'reel' ? 'Instagram Reel' : 'Instagram Post'}</span>
                  </div>
                  <h3 className="mt-1 truncate font-display text-sm font-semibold text-zinc-950">
                    {reel.title}
                  </h3>
                  {reel.captionSummary && (
                    <p className="mt-0.5 line-clamp-1 text-xs text-zinc-500">
                      {reel.captionSummary}
                    </p>
                  )}
                </div>

                <div className="flex items-center gap-1 shrink-0">
                  <a
                    href={reel.originalUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Open ${reel.title} on Instagram`}
                    className="rounded p-1.5 text-zinc-500 transition-colors hover:bg-zinc-100 hover:text-zinc-950"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                  {!reel.isDefault && (
                    <button
                      type="button"
                      onClick={() => handleRemoveEmbed(reel.id)}
                      aria-label={`Remove embedded reel ${reel.title}`}
                      className="rounded p-1.5 text-zinc-400 transition-colors hover:bg-zinc-100 hover:text-red-600"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
              </div>

              <div className="relative h-[460px] w-full bg-white">
                <iframe
                  src={`https://www.instagram.com/${reel.kind}/${reel.shortcode}/embed/`}
                  title={reel.title}
                  className="h-full w-full border-0"
                  allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                  allowFullScreen
                  loading="lazy"
                />
              </div>
            </article>
          ))}
        </div>

        {/* Studio Production Feature + Storyboard Scripts */}
        {filteredSampleVideos.length > 0 && (
          <div className="mt-12 grid grid-cols-1 items-stretch gap-8 border-t border-zinc-200 pt-10 lg:grid-cols-12">
            <div className="flex flex-col justify-between lg:col-span-5">
              <div className="overflow-hidden rounded-xl border border-zinc-200 bg-zinc-100">
                {!imgFailed ? (
                  <img
                    src={SAMPLE_VIDEO_IMAGE}
                    alt="WePromote commercial video production studio"
                    referrerPolicy="no-referrer"
                    onError={() => setImgFailed(true)}
                    className="aspect-[16/10] w-full object-cover"
                  />
                ) : (
                  <div className="flex aspect-[16/10] items-center justify-center bg-zinc-900 p-6 text-sm text-zinc-300">
                    WePromote Commercial Video Studio
                  </div>
                )}
                <div className="border-t border-zinc-200 bg-zinc-50 px-4 py-3 text-xs text-zinc-600">
                  <span className="font-semibold text-zinc-900">{featuredProof.outcomeMetric}</span>
                  <span aria-hidden="true"> · </span>
                  <span>{featuredProof.company}</span>
                </div>
              </div>
            </div>

            <div className="flex flex-col justify-between gap-4 lg:col-span-7">
              {filteredSampleVideos.map((video, index) => (
                <div
                  key={video.id}
                  className="flex flex-col justify-between gap-4 rounded-xl border border-zinc-200 bg-[#FAFAFA] p-5 transition-colors hover:border-zinc-300 sm:flex-row sm:items-center"
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-500">
                      <span className="font-mono font-medium text-zinc-800">0{index + 1}.</span>
                      <span className="font-medium text-zinc-800">{video.videoCategory}</span>
                      <span aria-hidden="true">·</span>
                      <span>{video.clientCategory}</span>
                      <span aria-hidden="true">·</span>
                      <span>{video.format}</span>
                    </div>
                    <h3 className="mt-1.5 font-display text-base font-semibold text-zinc-950">
                      {video.title}
                    </h3>
                    <p className="mt-1 text-sm text-zinc-600">{video.description}</p>
                  </div>

                  <div className="flex items-center gap-2.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => openVideoModal(video)}
                      className="inline-flex h-10 items-center gap-2 rounded-lg bg-zinc-950 px-4 text-xs font-semibold text-white transition-colors hover:bg-blue-700 whitespace-nowrap"
                    >
                      <Play className="h-3.5 w-3.5" />
                      <span>Preview Script</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Interactive Storyboard Video Preview Modal */}
      {activeVideo && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="sample-video-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/65 p-4 backdrop-blur-[2px]"
          onClick={() => {
            setIsPlaying(false);
            setActiveVideo(null);
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-zinc-200 px-6 py-4">
              <div>
                <p className="text-xs text-zinc-500">
                  {activeVideo.videoCategory} · {activeVideo.format}
                </p>
                <h3
                  id="sample-video-modal-title"
                  className="font-display text-lg font-bold text-zinc-950"
                >
                  {activeVideo.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => {
                  setIsPlaying(false);
                  setActiveVideo(null);
                }}
                aria-label="Close video preview"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-200 text-zinc-600 hover:bg-zinc-100"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="bg-zinc-950 p-6 text-white">
              <div className="flex items-center justify-between text-xs text-zinc-400">
                <span>
                  Scene {activeSceneIndex + 1} of {activeVideo.scenes.length}
                </span>
                <span className="font-mono tabular-nums">
                  {activeVideo.scenes[activeSceneIndex]?.timestamp}
                </span>
              </div>

              <div className="mt-4 flex min-h-[150px] flex-col justify-between rounded-xl border border-zinc-800 bg-zinc-900 p-5">
                <p className="text-xs font-medium text-blue-400">
                  Visual Direction: {activeVideo.scenes[activeSceneIndex]?.visualCue}
                </p>
                <p className="mt-3 font-display text-lg font-semibold leading-snug text-white">
                  {activeVideo.scenes[activeSceneIndex]?.voiceoverLine}
                </p>
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setIsPlaying((p) => !p)}
                    className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-blue-700 px-4 text-xs font-semibold text-white hover:bg-blue-600"
                  >
                    {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                    <span>{isPlaying ? 'Pause' : 'Play'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setActiveSceneIndex(0);
                      setIsPlaying(true);
                    }}
                    aria-label="Restart storyboard preview"
                    className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-zinc-700 px-3 text-xs font-medium text-zinc-300 hover:bg-zinc-800"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    <span>Restart</span>
                  </button>
                </div>

                <div className="flex items-center gap-1.5">
                  {activeVideo.scenes.map((sc, idx) => (
                    <button
                      key={sc.timestamp}
                      type="button"
                      onClick={() => {
                        setActiveSceneIndex(idx);
                        setIsPlaying(false);
                      }}
                      className={`h-8 rounded-md px-3 font-mono text-xs transition-colors ${
                        idx === activeSceneIndex
                          ? 'bg-white font-semibold text-zinc-950'
                          : 'bg-zinc-800 text-zinc-400 hover:text-white'
                      }`}
                    >
                      0{idx + 1}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between gap-4 bg-zinc-50 px-6 py-4">
              <span className="text-xs text-zinc-600">
                Ready to produce a custom video for your brand?
              </span>
              <button
                type="button"
                onClick={() => handleOrderRelated(activeVideo.relatedPackageId)}
                className="inline-flex h-10 items-center gap-1.5 rounded-lg bg-blue-700 px-4 text-xs font-semibold text-white hover:bg-blue-800 whitespace-nowrap shrink-0"
              >
                <span>Configure Matching Package</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
