import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight } from "lucide-react";

const PATRON_MEMBER = {
    id: "pranav",
    code: "AI—01",
    title: "PATRON",
    director: "Mr. Pranav More",
    coverUrl: "/team/pranav.jpg",
    bio: "Experienced Training & Placement Officer and Assistant Professor with a demonstrated history in education management. Skilled in image processing, big data analytics, data science, Java, and machine learning. Holds a PhD in Computer Science and Engineering.",
    linkedinUrl: "https://www.linkedin.com/in/pranav-more-892a14131/",
    hasLinkedinProfile: true,
};

const OFFICE_BEARERS = [
    {
        id: "surya",
        code: "AI—02",
        title: "PRESIDENT",
        director: "Surya Gupta",
        coverUrl: "/team/surya.jpg",
        bio: "Surya Gupta leads AI ConnectX as President.",
        linkedinUrl: "https://www.linkedin.com/search/results/people/?keywords=Surya%20Gupta",
        hasLinkedinProfile: false,
    },
    {
        id: "atharva",
        code: "AI—03",
        title: "VICE PRESIDENT",
        director: "Atharva Sarde",
        coverUrl: "/team/atharva.jpg",
        bio: "Atharva Sarde serves as Vice President of AI ConnectX.",
        linkedinUrl: "https://www.linkedin.com/search/results/people/?keywords=Atharva%20Sarde",
        hasLinkedinProfile: false,
    },
    {
        id: "ratnadeep",
        code: "AI—04",
        title: "GENERAL SECRETARY",
        director: "Ratnadeep Patil",
        coverUrl: "/team/ratnadeep.jpg",
        bio: "Ratnadeep Patil serves as General Secretary of AI ConnectX.",
        linkedinUrl: "https://www.linkedin.com/search/results/people/?keywords=Ratnadeep%20Patil",
        hasLinkedinProfile: false,
    },
];

function TierHeading({ label }) {
    return (
        <div className="flex items-center justify-center gap-3 mb-4 sm:mb-5">
            <span className="h-px w-8 sm:w-12 bg-[#014BAA]/25"/>
            <span className="text-[11px] font-mono font-bold uppercase tracking-[0.25em] text-[#014BAA]/80">
                {label}
            </span>
            <span className="h-px w-8 sm:w-12 bg-[#014BAA]/25"/>
        </div>
    );
}

function TeamCard({ member, index, isReducedMotion, onSelect }) {
    return (
        <motion.button
            type="button"
            initial={isReducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={isReducedMotion ? { duration: 0 } : { duration: 0.45, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
            onClick={() => onSelect(member)}
            aria-label={`${member.title} — ${member.director}`}
            className="group relative w-full aspect-[3/4] rounded-2xl overflow-hidden bg-black border border-[#014BAA]/20 shadow-[0_14px_34px_rgba(1,75,170,0.20)] hover:-translate-y-1.5 hover:shadow-[0_22px_48px_rgba(1,75,170,0.32)] focus:outline-none focus:ring-2 focus:ring-[#014BAA] transition-all duration-300 text-left cursor-pointer"
        >
            <img
                src={member.coverUrl}
                alt={member.director}
                loading="eager"
                decoding="async"
                draggable={false}
                className="absolute inset-0 w-full h-full object-cover object-top select-none transition-transform duration-500 group-hover:scale-[1.03]"
            />

            <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black/85 via-black/40 to-transparent pointer-events-none"/>

            <div className="absolute bottom-4 left-4 right-4 flex flex-col gap-1 pointer-events-none">
                <div className="flex items-center justify-between text-[11px] font-mono text-[#F8F3F0]/80">
                    <span className="truncate pr-2">{member.director}</span>
                    <span className="shrink-0">{member.code}</span>
                </div>
                <div className="flex items-center justify-between gap-2">
                    <h3 className="text-sm sm:text-base font-bold tracking-tight text-[#F8F3F0] truncate">
                        {member.title}
                    </h3>
                    <span className="shrink-0 w-7 h-7 rounded-full bg-black/45 border border-[#F8F3F0]/45 flex items-center justify-center text-[#F8F3F0] group-hover:bg-[#F8F3F0] group-hover:text-[#014BAA] transition-colors">
                        <ArrowUpRight className="w-3.5 h-3.5"/>
                    </span>
                </div>
            </div>
        </motion.button>
    );
}

export default function KinetixCylinder16({ embedded = false, fullscreen = false }) {
    const isPageEmbedded = embedded || fullscreen;
    const prefersReducedMotionOS = useReducedMotion();
    const isReducedMotion = Boolean(prefersReducedMotionOS);
    const [activeMemberModal, setActiveMemberModal] = useState(null);

    // Scroll-lock body & hide navbar when member modal is open
    useEffect(() => {
        if (!activeMemberModal)
            return;
        const scrollY = window.scrollY;
        const originalStyles = {
            position: document.body.style.position,
            top: document.body.style.top,
            left: document.body.style.left,
            right: document.body.style.right,
            overflow: document.body.style.overflow,
            width: document.body.style.width,
        };
        document.body.style.position = "fixed";
        document.body.style.top = `-${scrollY}px`;
        document.body.style.left = "0";
        document.body.style.right = "0";
        document.body.style.overflow = "hidden";
        document.body.style.width = "100%";
        document.body.classList.add("media-modal-open");
        return () => {
            document.body.style.position = originalStyles.position;
            document.body.style.top = originalStyles.top;
            document.body.style.left = originalStyles.left;
            document.body.style.right = originalStyles.right;
            document.body.style.overflow = originalStyles.overflow;
            document.body.style.width = originalStyles.width;
            document.body.classList.remove("media-modal-open");
            window.scrollTo(0, scrollY);
        };
    }, [activeMemberModal]);

    // Escape closes active member modal
    useEffect(() => {
        if (!activeMemberModal)
            return;
        const handleKeyDown = (e) => {
            if (e.key === "Escape") {
                setActiveMemberModal(null);
            }
        };
        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, [activeMemberModal]);

    return (
        <div
            data-theme={!isPageEmbedded ? "cream" : undefined}
            className={`relative w-full font-sans select-none pointer-events-auto ${
                isPageEmbedded
                    ? "bg-transparent px-4 sm:px-8 lg:px-12 py-4 sm:py-8"
                    : "min-h-screen min-h-[100dvh] bg-[#FAF6EE] px-4 sm:px-8 lg:px-12 pt-24 sm:pt-28 pb-16 sm:pb-24 flex flex-col justify-center"
            }`}
        >
            {!isPageEmbedded && (
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0"
                    style={{
                        background:
                            "radial-gradient(ellipse at 50% 25%, #FFFDF9 0%, #FAF6EE 55%, #F4ECE1 100%)",
                    }}
                />
            )}

            <div className="relative z-10 max-w-5xl mx-auto w-full flex flex-col items-center">
                {/* Section Header */}
                <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
                    <h1 className="text-4xl sm:text-6xl md:text-7xl font-black tracking-[-0.04em] leading-[0.96] text-[#014BAA]">
                        Our team.
                    </h1>
                    <p className="mt-3 text-xs sm:text-sm md:text-base font-extrabold tracking-[0.18em] uppercase bg-gradient-to-r from-[#014BAA] via-[#0284C7] to-[#0891B2] bg-clip-text text-transparent max-w-xl mx-auto">
                        Empowering the Next Wave of Autonomous Intelligence
                    </p>
                </div>

                {/* Tier 1: Patron — distinct centered top row */}
                <div className="w-full flex flex-col items-center">
                    <TierHeading label="Patron"/>
                    <div className="w-full max-w-[260px] sm:max-w-[280px]">
                        <TeamCard
                            member={PATRON_MEMBER}
                            index={0}
                            isReducedMotion={isReducedMotion}
                            onSelect={setActiveMemberModal}
                        />
                    </div>
                </div>

                {/* Tier 2: Office-Bearers — even three-column row below */}
                <div className="w-full flex flex-col items-center mt-10 sm:mt-12">
                    <TierHeading label="Office-Bearers"/>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 lg:gap-8 w-full max-w-[900px] mx-auto justify-items-center">
                        {OFFICE_BEARERS.map((member, index) => (
                            <div key={member.id} className="w-full max-w-[260px] sm:max-w-none">
                                <TeamCard
                                    member={member}
                                    index={index + 1}
                                    isReducedMotion={isReducedMotion}
                                    onSelect={setActiveMemberModal}
                                />
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Member Detail Modal */}
            {activeMemberModal &&
                typeof document !== "undefined" &&
                createPortal(
                    <div
                        data-no-drag
                        data-media-modal="true"
                        data-lenis-prevent
                        className="media-modal-active fixed inset-0 z-[99999] bg-[#F8F3F0]/95 backdrop-blur-xl flex items-center justify-center p-4 pb-[calc(env(safe-area-inset-bottom,0px)+1rem)] animate-in fade-in duration-200 select-auto"
                        onClick={() => setActiveMemberModal(null)}
                        onWheel={(e) => e.stopPropagation()}
                        onTouchMove={(e) => e.stopPropagation()}
                    >
                        <div
                            onClick={(e) => e.stopPropagation()}
                            data-lenis-prevent
                            className="relative w-full max-w-sm sm:max-w-3xl max-h-[88dvh] overflow-y-auto overscroll-contain flex flex-col sm:flex-row bg-[#014BAA] border-2 border-[#F8F3F0] rounded-2xl sm:rounded-3xl shadow-[0_28px_80px_rgba(1,75,170,0.95)] text-[#F8F3F0]"
                        >
                            <div className="relative aspect-[9/12] w-full sm:w-[42%] sm:aspect-auto sm:min-h-[480px] bg-black shrink-0">
                                <div className="absolute inset-0" style={{ filter: "none", mixBlendMode: "normal" }}>
                                    <img
                                        src={activeMemberModal.coverUrl}
                                        alt={activeMemberModal.director}
                                        className="w-full h-full object-cover object-top"
                                    />
                                </div>
                                <button
                                    type="button"
                                    onClick={() => setActiveMemberModal(null)}
                                    className="absolute top-4 right-4 px-3.5 py-1.5 rounded-full bg-[#F8F3F0] text-[#014BAA] text-xs font-mono font-bold uppercase border border-[#F8F3F0] hover:bg-[#014BAA] hover:text-[#F8F3F0] transition cursor-pointer"
                                >
                                    Close [Esc]
                                </button>
                            </div>
                            <div className="p-5 sm:p-8 flex flex-1 flex-col justify-center bg-[#014BAA] border-t sm:border-t-0 sm:border-l border-[#F8F3F0]/25">
                                <div className="text-xs font-mono text-[#F8F3F0]/75 uppercase tracking-wider">
                                    AI CONNECTX TEAM · {activeMemberModal.code}
                                </div>
                                <h2 className="text-2xl sm:text-3xl font-bold text-[#F8F3F0] mt-2">
                                    {activeMemberModal.director}
                                </h2>
                                <p className="text-sm sm:text-base font-semibold text-[#F8F3F0]/85 mt-2">
                                    {activeMemberModal.title}
                                </p>
                                <p className="text-sm leading-relaxed text-[#F8F3F0]/80 mt-5">
                                    {activeMemberModal.bio}
                                </p>
                                <a
                                    href={activeMemberModal.linkedinUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex w-fit items-center gap-2 mt-7 px-4 py-2.5 rounded-full bg-[#F8F3F0] text-[#014BAA] text-sm font-semibold hover:bg-white transition-colors"
                                >
                                    {activeMemberModal.hasLinkedinProfile ? "LinkedIn Profile" : "Find on LinkedIn"}
                                    <ArrowUpRight className="w-4 h-4"/>
                                </a>
                            </div>
                        </div>
                    </div>,
                    document.body
                )}
        </div>
    );
}
