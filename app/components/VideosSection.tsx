"use client";

import { useEffect, useRef, useState } from "react";

function useInView(threshold = 0.2) {
    const ref = useRef<HTMLDivElement>(null);
    const [inView, setInView] = useState(false);
    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        const obs = new IntersectionObserver(
            ([e]) => { if (e.isIntersecting) { setInView(true); obs.disconnect(); } },
            { threshold }
        );
        obs.observe(el);
        return () => obs.disconnect();
    }, [threshold]);
    return { ref, inView };
}

/* To add a video: append its YouTube ID (the part after /live/ or ?v=) */
const VIDEOS = [
    {
        id: "MQ8QiTP6leo",
        title: "Jurisprudence of the Common Good: Fraternity and the Right to Human Flourishing",
        speaker: "Prof. (Dr.) Faizan Mustafa",
        date: "18 November 2026",
    },
    {
        id: "gxBmes8GbLY",
        title: "The Importance of Ethics in Legal Profession",
        speaker: "Prof. (Dr.) R. Venkata Rao",
        date: "28 October 2026",
    },
    {
        id: "gmN7mq4SUKc",
        title: "The Constitution as a Charter of Opportunity: Democracy, Enterprise and Inclusive Nation-Building",
        speaker: "Prof. (Dr.) Ranbir Singh",
        date: "23 September 2026",
    },
];

const thumb = (id: string) => `https://i.ytimg.com/vi/${id}/maxresdefault.jpg`;

function PlayIcon({ size = 22 }: { size?: number }) {
    return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M8 5.5v13a.5.5 0 0 0 .77.42l10.2-6.5a.5.5 0 0 0 0-.84L8.77 5.08A.5.5 0 0 0 8 5.5z" />
        </svg>
    );
}

export default function VideosSection() {
    const { ref: headRef, inView: headIn } = useInView(0.1);
    const { ref: bodyRef, inView: bodyIn } = useInView(0.08);

    const [activeIdx, setActiveIdx] = useState(0);
    const [playing, setPlaying] = useState(false);

    const active = VIDEOS[activeIdx];

    const select = (i: number) => {
        if (i === activeIdx) {
            setPlaying(true);
            return;
        }
        setActiveIdx(i);
        setPlaying(true);
    };

    return (
        <section
            id="videos"
            className="bg-[#080806] text-[#F7F5F0] py-[clamp(5rem,12vh,10rem)] px-[clamp(1.5rem,6vw,5.5rem)] border-b border-[#F7F5F0]/[0.08] overflow-hidden relative"
        >
            {/* Faint background word */}
            <div
                aria-hidden="true"
                className="absolute left-[-2vw] top-[8%] font-['Bebas_Neue',sans-serif] text-[clamp(10rem,24vw,22rem)] leading-none text-transparent [-webkit-text-stroke:1px_rgba(247,245,240,0.05)] select-none pointer-events-none"
            >
                LECTURES
            </div>

            {/* Crimson glow */}
            <div
                aria-hidden="true"
                className="absolute right-[-15%] bottom-[-20%] w-[60vw] h-[60vw] rounded-full bg-[#C8102E]/[0.08] blur-[120px] pointer-events-none"
            />

            {/* Eyebrow */}
            <div className="flex items-center gap-[0.9rem] mb-[clamp(3rem,8vh,6rem)] relative z-10">
                <div className="w-[32px] h-[1px] bg-[#C8102E] shrink-0" />
                <span className="font-['Libre_Baskerville',serif] text-[0.65rem] tracking-[0.22em] uppercase text-[#F7F5F0]/50">
                    Lectures &amp; Addresses
                </span>
            </div>

            {/* Heading */}
            <div
                ref={headRef}
                className="mb-[clamp(3rem,8vh,5rem)] relative z-10 flex flex-wrap items-end justify-between gap-8"
            >
                <h2
                    className={`font-['Bebas_Neue',sans-serif] text-[clamp(3rem,9vw,8rem)] leading-[0.92] tracking-[0.02em] text-[#F7F5F0] max-w-[15ch] transition-all duration-[1000ms] ease-[cubic-bezier(0.16,1,0.3,1)] ${headIn ? "opacity-100 translate-y-0" : "opacity-0 translate-y-[30px]"}`}
                >
                    SCBA<br />
                    <em className="font-['DM_Serif_Display',serif] italic text-[#C8102E]">Lecture Series</em>
                </h2>
                <p
                    className={`font-['Libre_Baskerville',serif] text-[0.9rem] leading-[1.8] text-[#F7F5F0]/55 max-w-[38ch] transition-all duration-[1000ms] delay-200 ${headIn ? "opacity-100 translate-y-0" : "opacity-0 translate-y-[20px]"}`}
                >
                    Recorded lectures from the Monthly Lecture and Dialogue Series at the Supreme Court of India.
                </p>
            </div>

            {/* Player + playlist */}
            <div
                ref={bodyRef}
                className={`relative z-10 grid grid-cols-1 lg:grid-cols-[1fr_minmax(300px,380px)] gap-[clamp(1.5rem,3vw,2.5rem)] transition-all duration-700 delay-[300ms] ease-out ${bodyIn ? "opacity-100 translate-y-0" : "opacity-0 translate-y-[24px]"}`}
            >
                {/* Featured player */}
                <div>
                    <div className="relative aspect-video w-full bg-black overflow-hidden shadow-[0_40px_80px_-30px_rgba(0,0,0,0.9)] ring-1 ring-[#F7F5F0]/10">
                        {/* Corner frame accents */}
                        <span aria-hidden="true" className="absolute top-0 left-0 w-10 h-10 border-t-2 border-l-2 border-[#C8102E] z-20 pointer-events-none" />
                        <span aria-hidden="true" className="absolute bottom-0 right-0 w-10 h-10 border-b-2 border-r-2 border-[#C8102E] z-20 pointer-events-none" />

                        {playing ? (
                            <iframe
                                key={active.id}
                                className="absolute inset-0 w-full h-full"
                                src={`https://www.youtube-nocookie.com/embed/${active.id}?autoplay=1&rel=0&modestbranding=1`}
                                title={active.title}
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                referrerPolicy="strict-origin-when-cross-origin"
                                allowFullScreen
                            />
                        ) : (
                            <button
                                key={active.id}
                                onClick={() => setPlaying(true)}
                                className="group absolute inset-0 w-full h-full cursor-pointer animate-[vidFade_0.6s_ease-out]"
                                aria-label={`Play ${active.title}`}
                            >
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img
                                    src={thumb(active.id)}
                                    alt=""
                                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                                />
                                <div className="absolute inset-0 bg-[#080806]/25 transition-colors duration-500 group-hover:bg-[#080806]/10" />

                                {/* Play button */}
                                <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center">
                                    <span className="absolute w-[clamp(64px,9vw,96px)] h-[clamp(64px,9vw,96px)] rounded-full bg-[#C8102E]/40 animate-ping [animation-duration:2.4s]" />
                                    <span className="relative w-[clamp(64px,9vw,96px)] h-[clamp(64px,9vw,96px)] rounded-full bg-[#C8102E] text-[#F7F5F0] flex items-center justify-center shadow-[0_10px_40px_rgba(200,16,46,0.5)] transition-transform duration-500 group-hover:scale-110">
                                        <PlayIcon size={30} />
                                    </span>
                                </span>

                            </button>
                        )}
                    </div>

                    {/* Meta row under player */}
                    <div className="mt-5 flex items-center justify-between gap-4 border-b border-[#F7F5F0]/10 pb-5">
                        <div className="flex items-center gap-5 min-w-0">
                            <span className="font-['Bebas_Neue',sans-serif] text-[clamp(2.2rem,4vw,3rem)] leading-none text-[#C8102E] shrink-0">
                                {String(activeIdx + 1).padStart(2, "0")}
                            </span>
                            <span className="flex flex-col gap-1 min-w-0">
                                <span className="font-['DM_Serif_Display',serif] text-[clamp(1.05rem,1.8vw,1.35rem)] leading-tight text-[#F7F5F0]">
                                    {active.title}
                                </span>
                                <span className="font-['Libre_Baskerville',serif] text-[0.58rem] tracking-[0.2em] uppercase text-[#F7F5F0]/45">
                                    {active.speaker} · {active.date}
                                </span>
                            </span>
                        </div>
                        <a
                            href={`https://www.youtube.com/watch?v=${active.id}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group shrink-0 whitespace-nowrap inline-flex items-center gap-3 font-['Libre_Baskerville',serif] text-[0.62rem] tracking-[0.18em] uppercase text-[#F7F5F0]/60 hover:text-[#F7F5F0] transition-colors no-underline"
                        >
                            Watch on YouTube
                            <span className="relative w-[20px] h-[1px] bg-current inline-block transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true">
                                <span className="absolute right-0 top-[-3px] w-[6px] h-[6px] border-r border-t border-current rotate-45" />
                            </span>
                        </a>
                    </div>
                </div>

                {/* Playlist rail */}
                <ol className="flex flex-col gap-3 list-none p-0 m-0">
                    {VIDEOS.map((v, i) => {
                        const isActive = i === activeIdx;
                        return (
                            <li key={v.id}>
                                <button
                                    onClick={() => select(i)}
                                    aria-current={isActive ? "true" : undefined}
                                    className={`group w-full flex gap-4 items-stretch text-left p-3 transition-all duration-500 border-l-2 ${isActive
                                        ? "bg-[#F7F5F0]/[0.06] border-[#C8102E]"
                                        : "border-transparent hover:bg-[#F7F5F0]/[0.03] hover:border-[#F7F5F0]/20"
                                        }`}
                                >
                                    <span className="relative w-[44%] shrink-0 aspect-video overflow-hidden bg-black">
                                        {/* eslint-disable-next-line @next/next/no-img-element */}
                                        <img
                                            src={thumb(v.id)}
                                            alt=""
                                            loading="lazy"
                                            className={`absolute inset-0 w-full h-full object-cover transition-all duration-700 group-hover:scale-105 ${isActive ? "grayscale-0" : "grayscale-[60%] opacity-70 group-hover:grayscale-0 group-hover:opacity-100"}`}
                                        />
                                        <span className={`absolute inset-0 flex items-center justify-center transition-opacity duration-300 ${isActive && playing ? "opacity-100" : "opacity-0 group-hover:opacity-100"}`}>
                                            {isActive && playing ? (
                                                <span className="flex items-end gap-[3px] h-4 bg-[#080806]/70 px-2 py-1" aria-label="Now playing">
                                                    <span className="w-[3px] bg-[#C8102E] animate-[eq_0.9s_ease-in-out_infinite]" />
                                                    <span className="w-[3px] bg-[#C8102E] animate-[eq_0.9s_ease-in-out_0.2s_infinite]" />
                                                    <span className="w-[3px] bg-[#C8102E] animate-[eq_0.9s_ease-in-out_0.4s_infinite]" />
                                                </span>
                                            ) : (
                                                <span className="w-9 h-9 rounded-full bg-[#C8102E] text-[#F7F5F0] flex items-center justify-center">
                                                    <PlayIcon size={14} />
                                                </span>
                                            )}
                                        </span>
                                    </span>
                                    <span className="flex flex-col justify-center gap-1.5 min-w-0">
                                        <span className={`font-['Bebas_Neue',sans-serif] text-[1.4rem] leading-none ${isActive ? "text-[#C8102E]" : "text-[#F7F5F0]/30"}`}>
                                            {String(i + 1).padStart(2, "0")}
                                        </span>
                                        <span className={`font-['DM_Serif_Display',serif] text-[0.95rem] leading-[1.3] line-clamp-3 transition-colors ${isActive ? "text-[#F7F5F0]" : "text-[#F7F5F0]/65 group-hover:text-[#F7F5F0]"}`}>
                                            {v.title}
                                        </span>
                                        <span className="font-['Libre_Baskerville',serif] text-[0.55rem] tracking-[0.2em] uppercase text-[#F7F5F0]/40">
                                            {v.date}
                                        </span>
                                    </span>
                                </button>
                            </li>
                        );
                    })}
                </ol>
            </div>

            <style jsx global>{`
                @keyframes vidFade {
                    from { opacity: 0; }
                    to { opacity: 1; }
                }
                @keyframes eq {
                    0%, 100% { height: 30%; }
                    50% { height: 100%; }
                }
            `}</style>
        </section>
    );
}
