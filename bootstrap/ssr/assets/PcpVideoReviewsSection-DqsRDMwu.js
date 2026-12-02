import { jsx, jsxs } from "react/jsx-runtime";
import { useCallback, useEffect, useRef, useState } from "react";
import { ExternalLink, Play, Star, Volume2, VolumeX } from "lucide-react";
//#region resources/js/Pages/HomeComponents/PcpVideoReviewsSection.jsx
function PcpVideoReviewsSection() {
	const sectionRef = useRef(null);
	const trackRef = useRef(null);
	const cardRefs = useRef([]);
	const videoRefs = useRef([]);
	const [mousePos, setMousePos] = useState({
		x: -300,
		y: -300
	});
	const [isHoveringSection, setIsHoveringSection] = useState(false);
	const [scaledIndex, setScaledIndex] = useState(null);
	const [panningX, setPanningX] = useState(0);
	const [itemWidth, setItemWidth] = useState(240);
	const [unmutedIndex, setUnmutedIndex] = useState(null);
	const touchStartX = useRef(0);
	const touchStartPan = useRef(0);
	const baseVideos = [
		{
			id: 1,
			videoSrc: "/uploads/pcp/classroom-study.mp4",
			poster: "/uploads/pcp/theme_toppers/devesh_joshi_air1.jpg",
			name: "Devesh Joshi",
			exam: "AIR 1 NEET (720/720)",
			college: "AIIMS, New Delhi",
			batch: "Classroom Target Batch",
			quote: "Daily 12-hour doubt desks made sure no concept remained unclear before sleeping.",
			tag: "AIR 1 National Ranker",
			tagBg: "bg-amber-400 text-black"
		},
		{
			id: 2,
			videoSrc: "/uploads/pcp/classroom-lecture.mp4",
			poster: "/uploads/pcp/theme_toppers/vivek_gupta_air225.jpg",
			name: "Vivek Gupta",
			exam: "AIR 225 JEE Advanced",
			college: "IIT Bombay (CSE)",
			batch: "Class 12th Foundation",
			quote: "CBT lab tests and experienced Kota-Sikar faculties removed all exam fear.",
			tag: "Sikar Coaching Topper",
			tagBg: "bg-[#FFCC00] text-black"
		},
		{
			id: 3,
			videoSrc: "/uploads/pcp/skills-visual.mp4",
			poster: "/uploads/pcp/theme_toppers/saurabh_agarwal_air87.jpg",
			name: "Saurabh Agarwal",
			exam: "AIR 87 AIIMS",
			college: "AIIMS, New Delhi",
			batch: "Target Medical Batch",
			quote: "NCERT biology line-by-line revision tests proved to be the winning strategy.",
			tag: "AIIMS Delhi Selected",
			tagBg: "bg-purple-200 text-[#280063]"
		},
		{
			id: 4,
			videoSrc: "/uploads/pcp/study-bg-small.mp4",
			poster: "/uploads/pcp/theme_toppers/navdeep_mann_air469.jpg",
			name: "Navdeep Mann",
			exam: "AIR 469 IIT Delhi",
			college: "IIT Delhi Qualified",
			batch: "JEE Advanced Batch",
			quote: "Hostel discipline, pure veg food, and 24/7 library kept my focus at 100%.",
			tag: "IIT Delhi Selected",
			tagBg: "bg-purple-200 text-[#280063]"
		},
		{
			id: 5,
			videoSrc: "/uploads/pcp/classroom-study.mp4",
			poster: "/uploads/pcp/theme_toppers/braj_kishor_air677.jpg",
			name: "Braj Kishor",
			exam: "AIR 677 IIT Roorkee",
			college: "IIT Roorkee Qualified",
			batch: "Dropper Target Batch",
			quote: "DPP problem sets matched the exact difficulty level of JEE Advanced.",
			tag: "IIT Roorkee Qualified",
			tagBg: "bg-[#FFCC00] text-[#280063]"
		},
		{
			id: 6,
			videoSrc: "/uploads/pcp/classroom-lecture.mp4",
			poster: "/uploads/pcp/theme_toppers/vikas_dhakharwal_air779.jpg",
			name: "Vikas Dhakharwal",
			exam: "AIR 779 IIT Kanpur",
			college: "IIT Kanpur Qualified",
			batch: "Foundation Classroom",
			quote: "Faculty personal attention at PCP is unmatched across Rajasthan.",
			tag: "IIT Kanpur Selected",
			tagBg: "bg-amber-300 text-slate-950"
		}
	];
	const videoItems = [...baseVideos, ...baseVideos.map((item) => ({
		...item,
		id: item.id + 100
	}))];
	const updateMeasurements = useCallback(() => {
		if (cardRefs.current[0]) setItemWidth(cardRefs.current[0].offsetWidth || 240);
	}, []);
	useEffect(() => {
		updateMeasurements();
		window.addEventListener("resize", updateMeasurements);
		return () => window.removeEventListener("resize", updateMeasurements);
	}, [updateMeasurements]);
	const handleMouseMove = (e) => {
		setMousePos({
			x: e.clientX,
			y: e.clientY
		});
		if (scaledIndex === null && sectionRef.current && trackRef.current) {
			const sectionRect = sectionRef.current.getBoundingClientRect();
			const relX = Math.max(0, Math.min(1, (e.clientX - sectionRect.left) / sectionRect.width));
			const trackWidth = trackRef.current.scrollWidth;
			const viewportWidth = sectionRect.width;
			const maxPan = Math.max(0, trackWidth - viewportWidth + 60);
			setPanningX(-(relX * maxPan));
		}
	};
	const handleTouchStart = (e) => {
		touchStartX.current = e.touches[0].clientX;
		touchStartPan.current = panningX;
	};
	const handleTouchMove = (e) => {
		if (scaledIndex !== null) return;
		const diff = e.touches[0].clientX - touchStartX.current;
		if (sectionRef.current && trackRef.current) {
			const sectionWidth = sectionRef.current.offsetWidth;
			const trackWidth = trackRef.current.scrollWidth;
			const maxPan = Math.max(0, trackWidth - sectionWidth + 60);
			const newPan = Math.min(0, Math.max(-maxPan, touchStartPan.current + diff));
			setPanningX(newPan);
		}
	};
	const handleCardClick = (idx, e) => {
		e.stopPropagation();
		if (scaledIndex === idx) {
			setScaledIndex(null);
			setUnmutedIndex(null);
			if (videoRefs.current[idx]) videoRefs.current[idx].muted = true;
		} else {
			if (unmutedIndex !== null && videoRefs.current[unmutedIndex]) videoRefs.current[unmutedIndex].muted = true;
			setScaledIndex(idx);
			setUnmutedIndex(idx);
			if (videoRefs.current[idx]) {
				videoRefs.current[idx].muted = false;
				videoRefs.current[idx].play().catch(() => {});
			}
			if (sectionRef.current && trackRef.current) {
				const sectionWidth = sectionRef.current.offsetWidth;
				const cardEl = cardRefs.current[idx];
				if (cardEl) {
					const cardLeft = cardEl.offsetLeft;
					const cardW = cardEl.offsetWidth;
					const idealCenterPan = -(cardLeft - sectionWidth / 2 + cardW / 2);
					const trackWidth = trackRef.current.scrollWidth;
					const maxPan = Math.max(0, trackWidth - sectionWidth + 60);
					const clampedPan = Math.min(0, Math.max(-maxPan, idealCenterPan));
					setPanningX(clampedPan);
				}
			}
		}
	};
	const toggleSound = (idx, e) => {
		e.stopPropagation();
		if (videoRefs.current[idx]) {
			const isCurrentlyMuted = videoRefs.current[idx].muted;
			videoRefs.current[idx].muted = !isCurrentlyMuted;
			setUnmutedIndex(!isCurrentlyMuted ? idx : null);
		}
	};
	const handleSectionClick = () => {
		if (scaledIndex !== null) {
			if (videoRefs.current[scaledIndex]) videoRefs.current[scaledIndex].muted = true;
			setScaledIndex(null);
			setUnmutedIndex(null);
		}
	};
	useEffect(() => {
		const handleKeyDown = (e) => {
			if (e.key === "Escape") {
				if (scaledIndex !== null && videoRefs.current[scaledIndex]) videoRefs.current[scaledIndex].muted = true;
				setScaledIndex(null);
				setUnmutedIndex(null);
			}
		};
		window.addEventListener("keydown", handleKeyDown);
		return () => window.removeEventListener("keydown", handleKeyDown);
	}, [scaledIndex]);
	return /* @__PURE__ */ jsxs("section", {
		id: "video-reviews",
		ref: sectionRef,
		onClick: handleSectionClick,
		onMouseMove: handleMouseMove,
		onTouchStart: handleTouchStart,
		onTouchMove: handleTouchMove,
		onMouseEnter: () => setIsHoveringSection(true),
		onMouseLeave: () => {
			setIsHoveringSection(false);
			setMousePos({
				x: -300,
				y: -300
			});
		},
		style: {
			cursor: isHoveringSection ? "none" : "default",
			contain: "none"
		},
		className: `w-full relative overflow-visible select-none py-8 sm:py-10 lg:py-12 bg-white transition-all duration-200 ${scaledIndex !== null ? "z-[100]" : "z-30"}`,
		children: [
			/* @__PURE__ */ jsx("div", { className: "absolute top-1/2 -left-20 -translate-y-1/2 w-80 sm:w-96 h-80 sm:h-96 bg-purple-200/25 rounded-full blur-[110px] pointer-events-none" }),
			/* @__PURE__ */ jsx("div", { className: "absolute top-1/2 -right-20 -translate-y-1/2 w-80 sm:w-96 h-80 sm:h-96 bg-amber-200/20 rounded-full blur-[110px] pointer-events-none" }),
			isHoveringSection && /* @__PURE__ */ jsx("div", {
				style: {
					left: `${mousePos.x}px`,
					top: `${mousePos.y}px`
				},
				className: `fixed z-[130] pointer-events-none -translate-x-1/2 -translate-y-1/2 rounded-full flex items-center justify-center transition-all duration-150 ease-out hidden md:flex ${scaledIndex !== null ? "w-[56px] h-[56px] bg-[#280063] text-white shadow-2xl ring-2 ring-purple-300" : "w-[52px] h-[52px] bg-white text-[#280063] shadow-xl ring-2 ring-purple-200 font-extrabold"}`,
				children: /* @__PURE__ */ jsx("span", {
					className: "text-xs font-black tracking-wider uppercase select-none text-center leading-tight",
					children: scaledIndex !== null ? "Close" : "Watch\nVideo"
				})
			}),
			/* @__PURE__ */ jsxs("div", {
				className: "max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-8 mb-6 sm:mb-8 text-center relative z-10 pointer-events-auto",
				children: [/* @__PURE__ */ jsxs("h2", {
					className: "text-2xl sm:text-3xl lg:text-4xl font-black text-slate-900 tracking-tight leading-tight",
					children: ["Real Journey. Real Rankers. ", /* @__PURE__ */ jsx("span", {
						className: "text-[#280063]",
						children: "Real Video Voices."
					})]
				}), /* @__PURE__ */ jsx("p", {
					className: "mt-2 text-xs sm:text-sm text-slate-600 max-w-2xl mx-auto font-normal",
					children: "Hover and click any video card to expand and watch live classroom, faculty doubt desks, and topper journey reels directly in action."
				})]
			}),
			/* @__PURE__ */ jsx("div", {
				className: "relative z-20 w-full overflow-visible py-4",
				children: /* @__PURE__ */ jsx("div", {
					ref: trackRef,
					style: {
						transform: `translate3d(${panningX}px, 0px, 0px)`,
						transition: scaledIndex !== null ? "transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)" : "transform 0.2s ease-out"
					},
					className: "flex items-center gap-4 sm:gap-5 px-4 sm:px-8 lg:px-12 will-change-transform overflow-visible",
					children: videoItems.map((item, idx) => {
						const isScaled = scaledIndex === idx;
						const isUnmuted = unmutedIndex === idx;
						const siblingShift = Math.round(itemWidth * .68);
						let siblingTransform = "translate3d(0px, 0px, 0px)";
						if (scaledIndex !== null) {
							if (idx < scaledIndex) siblingTransform = `translate3d(-${siblingShift}px, 0px, 0px)`;
							else if (idx > scaledIndex) siblingTransform = `translate3d(${siblingShift}px, 0px, 0px)`;
						}
						return /* @__PURE__ */ jsxs("div", {
							ref: (el) => cardRefs.current[idx] = el,
							onClick: (e) => handleCardClick(idx, e),
							style: {
								transformOrigin: "50% 50%",
								transform: isScaled ? "scale(1.75, 1.75)" : `${siblingTransform} scale(1, 1)`,
								zIndex: isScaled ? 120 : 10,
								boxShadow: isScaled ? "0 30px 80px -15px rgba(46, 8, 84, 0.55), 0 0 0 2px rgba(168, 85, 247, 0.6)" : "0 4px 14px -3px rgba(46, 8, 84, 0.12)",
								transition: "transform 0.55s cubic-bezier(0.16, 1, 0.3, 1), z-index 0.1s ease, box-shadow 0.35s ease"
							},
							className: `w-[190px] sm:w-[220px] lg:w-[250px] h-[280px] sm:h-[320px] lg:h-[360px] shrink-0 cursor-pointer relative overflow-hidden select-none will-change-transform bg-slate-950 rounded-2xl border ${isScaled ? "border-purple-400" : "border-purple-200/90 hover:border-purple-400"} group`,
							children: [
								/* @__PURE__ */ jsx("video", {
									ref: (el) => videoRefs.current[idx] = el,
									src: item.videoSrc,
									poster: item.poster,
									autoPlay: true,
									loop: true,
									muted: !isUnmuted,
									playsInline: true,
									preload: "metadata",
									className: "w-full h-full object-cover select-none pointer-events-none group-hover:scale-105 transition-transform duration-700"
								}),
								/* @__PURE__ */ jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-slate-950/95 via-slate-950/30 to-black/40 pointer-events-none" }),
								/* @__PURE__ */ jsxs("div", {
									className: "absolute top-3 inset-x-3 flex items-center justify-between z-10 pointer-events-none",
									children: [/* @__PURE__ */ jsx("span", {
										className: `px-2 py-0.5 rounded-full text-xs font-black uppercase tracking-tight shadow-md ${item.tagBg}`,
										children: item.tag
									}), /* @__PURE__ */ jsx("button", {
										type: "button",
										onClick: (e) => toggleSound(idx, e),
										className: "w-7 h-7 rounded-full bg-slate-950/75 backdrop-blur-md text-white hover:bg-[#280063] flex items-center justify-center transition-colors pointer-events-auto border border-white/20",
										title: isUnmuted ? "Mute audio" : "Unmute audio",
										"aria-label": "Toggle sound",
										children: isUnmuted ? /* @__PURE__ */ jsx(Volume2, { className: "w-3.5 h-3.5 text-emerald-400" }) : /* @__PURE__ */ jsx(VolumeX, { className: "w-3.5 h-3.5 text-slate-300" })
									})]
								}),
								!isScaled && /* @__PURE__ */ jsx("div", {
									className: "absolute inset-0 flex items-center justify-center pointer-events-none opacity-80 group-hover:opacity-100 transition-opacity",
									children: /* @__PURE__ */ jsx("div", {
										className: "w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm border border-white/40 flex items-center justify-center text-white group-hover:scale-110 transition-transform",
										children: /* @__PURE__ */ jsx(Play, { className: "w-4 h-4 ml-0.5 fill-current" })
									})
								}),
								/* @__PURE__ */ jsxs("div", {
									className: "absolute bottom-0 inset-x-0 p-3 sm:p-4 z-10 pointer-events-none text-white",
									children: [
										/* @__PURE__ */ jsxs("div", {
											className: "flex items-center gap-1 mb-1",
											children: [[...Array(5)].map((_, i) => /* @__PURE__ */ jsx(Star, { className: "w-2.5 h-2.5 fill-amber-400 text-amber-400" }, i)), /* @__PURE__ */ jsx("span", {
												className: "text-xs text-purple-200 font-bold ml-0.5",
												children: "Video Review"
											})]
										}),
										/* @__PURE__ */ jsx("h3", {
											className: "font-extrabold text-sm tracking-tight text-white leading-snug truncate",
											children: item.name
										}),
										/* @__PURE__ */ jsxs("p", {
											className: "text-xs sm:text-xs text-amber-300 font-semibold truncate leading-tight",
											children: [
												item.exam,
												" • ",
												item.college
											]
										}),
										/* @__PURE__ */ jsxs("p", {
											className: `text-xs sm:text-xs text-slate-300 mt-1 italic leading-snug ${isScaled ? "line-clamp-none" : "line-clamp-2"}`,
											children: [
												"\"",
												item.quote,
												"\""
											]
										})
									]
								})
							]
						}, `${item.id}-${idx}`);
					})
				})
			}),
			/* @__PURE__ */ jsx("div", {
				className: "max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-8 mt-6 relative z-10 pointer-events-auto",
				children: /* @__PURE__ */ jsxs("div", {
					className: "p-3.5 sm:p-4 rounded-2xl bg-white border border-purple-200/90 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left",
					children: [/* @__PURE__ */ jsxs("div", {
						className: "flex items-center gap-3",
						children: [/* @__PURE__ */ jsx("div", {
							className: "w-9 h-9 rounded-full bg-red-600 flex items-center justify-center shrink-0 shadow-xs",
							children: /* @__PURE__ */ jsx(Play, { className: "w-4 h-4 fill-white text-white ml-0.5" })
						}), /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("p", {
							className: "text-xs sm:text-sm font-extrabold text-[#280063]",
							children: "200+ Topper Video Interviews & Daily Classroom Lectures"
						}), /* @__PURE__ */ jsx("p", {
							className: "text-xs text-slate-500",
							children: "Subscribe to official PCP Sikar YouTube channel (@PCPSikar) for complete video archives."
						})] })]
					}), /* @__PURE__ */ jsxs("a", {
						href: "https://www.youtube.com/@PCPSikar",
						target: "_blank",
						rel: "noopener noreferrer",
						className: "inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold text-xs shrink-0 transition-transform hover:scale-105",
						children: [/* @__PURE__ */ jsx("span", { children: "Open YouTube @PCPSikar" }), /* @__PURE__ */ jsx(ExternalLink, { className: "w-3.5 h-3.5" })]
					})]
				})
			})
		]
	});
}
//#endregion
export { PcpVideoReviewsSection as default };
