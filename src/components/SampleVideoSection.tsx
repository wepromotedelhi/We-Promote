import React, { useEffect, useState } from 'react';
import { Pause, Play, RotateCcw, X, ArrowUpRight } from 'lucide-react';
import { CLIENT_REVIEWS, SAMPLE_VIDEOS } from '../data/agencyData';
import { SAMPLE_VIDEO_IMAGE, SERVICE_PACKAGES } from '../data/packages';
import { SampleVideoItem, ServicePackage } from '../types/store';

interface SampleVideoSectionProps {
  onSelectPackage: (pkg: ServicePackage) => void;
}

export const SampleVideoSection: React.FC<SampleVideoSectionProps> = ({ onSelectPackage }) => {
  const [activeVideo, setActiveVideo] = useState<SampleVideoItem | null>(null);
  const [activeSceneIndex, setActiveSceneIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [imgFailed, setImgFailed] = useState(false);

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

  // Highlight proof snippet adjacent to video production
  const featuredProof = CLIENT_REVIEWS[1];

  return (
    <section id="sample-video" className="border-b border-zinc-200 bg-white py-14 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12">
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <p className="text-xs font-medium tracking-wide text-zinc-500">
                Sample Video Production · AI Voiceover & Reels
              </p>
              <h2 className="font-display mt-1.5 text-2xl font-bold tracking-tight text-zinc-950 sm:text-3xl text-balance">
                Short-Form Promo Videos Engineered for WhatsApp & Reels.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-zinc-600">
                Preview how our creative desk structures hooks, product callouts in INR, and clear WhatsApp calls-to-action across retail, local clinics, and B2B manufacturing brands.
              </p>
            </div>

            <div className="mt-6 overflow-hidden rounded-xl border border-zinc-200 bg-zinc-100">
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
            {SAMPLE_VIDEOS.map((video, index) => (
              <div
                key={video.id}
                className="flex flex-col justify-between gap-4 rounded-xl border border-zinc-200 bg-[#FAFAFA] p-5 transition-colors hover:border-zinc-300 sm:flex-row sm:items-center"
              >
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 text-xs text-zinc-500">
                    <span className="font-mono font-medium text-zinc-800">
                      0{index + 1}.
                    </span>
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
                    <span>Preview Storyboard</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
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
                <p className="text-xs text-zinc-500">{activeVideo.format}</p>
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

              <div className="mt-4 min-h-[150px] rounded-xl border border-zinc-800 bg-zinc-900 p-5 flex flex-col justify-between">
                <p className="text-xs font-medium text-blue-400">
                  Visual Direction: {activeVideo.scenes[activeSceneIndex]?.visualCue}
                </p>
                <p className="mt-3 font-display text-lg font-semibold leading-snug text-white">
                  {activeVideo.scenes[activeSceneIndex]?.voiceoverLine}
                </p>
              </div>

              {/* Scene selector + playback controls */}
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
                          ? 'bg-white text-zinc-950 font-semibold'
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
