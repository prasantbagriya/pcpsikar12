import { t as SeoMeta } from "./SeoMeta-CjfqolT9.js";
import { n as GlobalNavbar } from "./GlobalNavbar-_XrXg-g1.js";
import { t as BlogFooter } from "./BlogFooter-Dl-hSht2.js";
import { CounterItem, parseCounterStat } from "./PcpStatsBanner-C8jNr9XA.js";
import { ImageLightboxModal, TopperStoryModal } from "./ResultComponents-Mub8HS7G.js";
import TopperStrategyMarquee from "./TopperStrategyMarquee-eupUWw1G.js";
import { DEFAULT_TOPPERS } from "./JeeMain-CvVIRczr.js";
import { Link } from "@inertiajs/react";
import { jsx, jsxs } from "react/jsx-runtime";
import { useEffect, useState } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
//#region resources/js/Pages/Results/Index.jsx
function ResultsIndex({ catalog, meta }) {
	const [activeRankerModal, setActiveRankerModal] = useState(null);
	const [lightboxBanner, setLightboxBanner] = useState(null);
	const [activeScholarIdx, setActiveScholarIdx] = useState(0);
	const [isScholarAutoPaused, setIsScholarAutoPaused] = useState(false);
	const scholarsList = DEFAULT_TOPPERS;
	const activeScholar = scholarsList[activeScholarIdx] || scholarsList[0];
	useEffect(() => {
		if (isScholarAutoPaused || !scholarsList.length) return;
		const interval = setInterval(() => {
			setActiveScholarIdx((prev) => (prev + 1) % scholarsList.length);
		}, 4500);
		return () => clearInterval(interval);
	}, [isScholarAutoPaused, scholarsList.length]);
	const overviewStats = catalog?.overviewStats || [];
	const topRankers = catalog?.topRankers || [];
	const archiveFolders = catalog?.folders || [];
	return /* @__PURE__ */ jsxs("div", {
		className: "bg-white min-h-screen text-slate-900 font-sans flex flex-col selection:bg-purple-800 selection:text-white",
		children: [
			/* @__PURE__ */ jsx(SeoMeta, { meta }),
			/* @__PURE__ */ jsx(GlobalNavbar, {}),
			/* @__PURE__ */ jsxs("main", {
				className: "flex-grow",
				children: [
					/* @__PURE__ */ jsx("section", {
						id: "results-hero",
						style: {
							backgroundColor: "#ffffff",
							backgroundImage: "radial-gradient(ellipse 68% 74% at 80% 34%, rgba(124, 58, 237, 0.14) 0%, rgba(167, 139, 250, 0.08) 46%, rgba(255, 255, 255, 0) 80%), linear-gradient(180deg, #ffffff 0%, #E0DCFF 72%, #ffffff 100%)"
						},
						className: "relative bg-white pt-6 pb-8 lg:pt-8 lg:pb-11 overflow-hidden",
						children: /* @__PURE__ */ jsx("div", {
							className: "max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10",
							children: /* @__PURE__ */ jsxs("div", {
								className: "grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-center",
								children: [/* @__PURE__ */ jsxs("div", {
									className: "lg:col-span-6 space-y-4",
									children: [
										/* @__PURE__ */ jsxs("div", {
											className: "inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-purple-50 border border-purple-200/80 text-[#280063] text-xs font-bold uppercase tracking-wider shadow-sm",
											children: [/* @__PURE__ */ jsx("span", {
												className: "w-2 h-2 rounded-full bg-[#7c3aed] animate-pulse shrink-0",
												"aria-hidden": "true"
											}), /* @__PURE__ */ jsx("span", { children: "100% Classroom Selections • Audited 2023–2026" })]
										}),
										/* @__PURE__ */ jsxs("h1", {
											className: "text-3xl sm:text-4xl lg:text-[44px] xl:text-[48px] font-black text-slate-900 tracking-normal leading-[1.12] m-0",
											children: [
												"PCP Sikar",
												" ",
												/* @__PURE__ */ jsx("span", {
													className: "text-[#280063] underline decoration-[#280063]/35 underline-offset-8",
													children: "Results"
												})
											]
										}),
										/* @__PURE__ */ jsxs("p", {
											className: "text-sm sm:text-[15px] text-slate-600 leading-relaxed font-normal max-w-xl m-0",
											children: [
												"Verifiable entrance outcomes across ",
												/* @__PURE__ */ jsx("strong", { children: "NEET-UG" }),
												", ",
												/* @__PURE__ */ jsx("strong", { children: "JEE Advanced" }),
												", and ",
												/* @__PURE__ */ jsx("strong", { children: "JEE Main" }),
												"—guided by permanent resident IITian & Doctor faculty, 12-hour daily doubt desks, and zero purchased DLP ranks."
											]
										}),
										/* @__PURE__ */ jsxs("div", {
											className: "flex flex-wrap items-center gap-3 pt-0.5",
											children: [/* @__PURE__ */ jsxs("a", {
												href: "#topper-marquee",
												className: "inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#280063] hover:bg-[#280063] text-white font-bold text-xs sm:text-sm transition-colors no-underline shadow-sm",
												children: [/* @__PURE__ */ jsx("span", { children: "Watch Toppers Track" }), /* @__PURE__ */ jsx(ArrowUpRight, { className: "w-4 h-4 text-purple-200" })]
											}), /* @__PURE__ */ jsxs("a", {
												href: "#scholar-words",
												className: "inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white hover:bg-[#D8CCFC] text-[#280063] border border-purple-200/80 font-bold text-xs sm:text-sm transition-colors no-underline shadow-sm",
												children: [/* @__PURE__ */ jsx("span", { children: "Scholar Stories" }), /* @__PURE__ */ jsx(ArrowRight, { className: "w-4 h-4" })]
											})]
										}),
										/* @__PURE__ */ jsxs("div", {
											className: "grid grid-cols-3 gap-2 sm:gap-2.5 pt-1 max-w-lg",
											children: [
												/* @__PURE__ */ jsxs("div", {
													className: "rounded-xl bg-white border border-purple-200/75 px-2.5 sm:px-3 py-2 shadow-sm",
													children: [/* @__PURE__ */ jsx("div", {
														className: "text-xs sm:text-base font-black text-[#280063] leading-tight",
														children: "AIR 1"
													}), /* @__PURE__ */ jsx("div", {
														className: "text-xs sm:text-xs font-semibold text-slate-600 leading-tight mt-0.5",
														children: "NEET 720/720"
													})]
												}),
												/* @__PURE__ */ jsxs("div", {
													className: "rounded-xl bg-white border border-purple-200/75 px-2.5 sm:px-3 py-2 shadow-sm",
													children: [/* @__PURE__ */ jsx("div", {
														className: "text-xs sm:text-base font-black text-[#280063] leading-tight",
														children: "99.9768%"
													}), /* @__PURE__ */ jsx("div", {
														className: "text-xs sm:text-xs font-semibold text-slate-600 leading-tight mt-0.5",
														children: "JEE Sikar #1"
													})]
												}),
												/* @__PURE__ */ jsxs("div", {
													className: "rounded-xl bg-white border border-purple-200/75 px-2.5 sm:px-3 py-2 shadow-sm",
													children: [/* @__PURE__ */ jsx("div", {
														className: "text-xs sm:text-base font-black text-[#280063] leading-tight",
														children: "10,000+"
													}), /* @__PURE__ */ jsx("div", {
														className: "text-xs sm:text-xs font-semibold text-slate-600 leading-tight mt-0.5",
														children: "Doctors & IITians"
													})]
												})
											]
										})
									]
								}), /* @__PURE__ */ jsxs("div", {
									className: "lg:col-span-6 relative",
									children: [/* @__PURE__ */ jsx("div", {
										className: "hidden sm:block absolute -inset-2 rounded-[28px] bg-gradient-to-tr from-[#280063]/15 via-purple-300/30 to-white/60 -rotate-[2deg] pointer-events-none",
										"aria-hidden": "true"
									}), /* @__PURE__ */ jsx("div", {
										className: "relative h-[300px] sm:h-[330px] lg:h-[355px] rounded-3xl overflow-hidden bg-[#E0DCFF] border border-purple-200/80 shadow-[0_22px_50px_-14px_rgba(46,8,84,0.20)]",
										children: /* @__PURE__ */ jsx("img", {
											src: "/uploads/pcp/results_hero_showcase.jpg",
											alt: "PCP Sikar JEE & NEET National Excellence Trophy and Verified Trajectory",
											className: "w-full h-full object-cover object-center block"
										})
									})]
								})]
							})
						})
					}),
					/* @__PURE__ */ jsx("section", {
						id: "impact-numbers",
						style: {
							backgroundColor: "#ffffff",
							backgroundImage: "radial-gradient(ellipse 76% 62% at 50% 52%, rgba(139, 92, 246, 0.08) 0%, rgba(196, 181, 253, 0.04) 55%, rgba(255, 255, 255, 0) 84%)"
						},
						className: "py-8 sm:py-12 bg-white",
						children: /* @__PURE__ */ jsx("div", {
							className: "max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8",
							children: /* @__PURE__ */ jsxs("div", {
								className: "rounded-3xl bg-gradient-to-r from-[#280063] via-[#280063] to-[#280063] p-6 sm:p-10 text-white shadow-lg relative overflow-hidden",
								children: [
									/* @__PURE__ */ jsx("div", { className: "absolute -top-20 left-1/4 w-72 h-72 bg-purple-500/20 rounded-full blur-3xl pointer-events-none" }),
									/* @__PURE__ */ jsx("div", { className: "absolute -bottom-20 right-1/4 w-72 h-72 bg-[#FFCC00]/10 rounded-full blur-3xl pointer-events-none" }),
									/* @__PURE__ */ jsxs("div", {
										className: "grid grid-cols-1 lg:grid-cols-12 gap-4 items-center pb-6 border-b border-purple-400/20 relative z-10",
										children: [/* @__PURE__ */ jsx("div", {
											className: "lg:col-span-5",
											children: /* @__PURE__ */ jsxs("h2", {
												className: "text-2xl sm:text-3xl font-black text-white tracking-tight m-0",
												children: ["Our Impact ", /* @__PURE__ */ jsx("span", {
													className: "text-[#FFCC00] font-bold",
													children: "in Numbers"
												})]
											})
										}), /* @__PURE__ */ jsx("div", {
											className: "lg:col-span-7",
											children: /* @__PURE__ */ jsx("p", {
												className: "text-xs sm:text-sm text-purple-100/90 leading-relaxed m-0",
												children: "Academic discipline, permanent resident IITian & Doctor faculty, and 12-hour daily doubt counters—building India’s top medical and engineering ranks directly from classrooms."
											})
										})]
									}),
									/* @__PURE__ */ jsx("div", {
										className: "grid grid-cols-2 lg:grid-cols-4 gap-6 pt-6 relative z-10",
										children: overviewStats.map((stat, idx) => {
											const parsed = parseCounterStat(stat.value);
											if (!parsed.isNumeric) return /* @__PURE__ */ jsxs("div", {
												className: "text-left",
												children: [
													/* @__PURE__ */ jsx("div", {
														className: "text-3xl sm:text-4xl lg:text-[46px] font-black text-white tracking-tight tabular-nums leading-none",
														children: stat.value
													}),
													/* @__PURE__ */ jsx("div", {
														className: "text-xs sm:text-[13.5px] font-bold text-white mt-1.5 sm:mt-2",
														children: stat.label
													}),
													/* @__PURE__ */ jsx("div", {
														className: "text-xs font-medium text-white mt-0.5",
														children: stat.sub
													})
												]
											}, idx);
											return /* @__PURE__ */ jsx(CounterItem, {
												end: parsed.end,
												prefix: parsed.prefix,
												postfix: parsed.postfix,
												label: stat.label,
												subtitle: stat.sub
											}, idx);
										})
									})
								]
							})
						})
					}),
					/* @__PURE__ */ jsx("section", {
						id: "results-streams",
						className: "py-14 sm:py-20 bg-[#f8fafc] border-y border-purple-100/70 scroll-mt-16",
						children: /* @__PURE__ */ jsxs("div", {
							className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",
							children: [/* @__PURE__ */ jsx("div", {
								className: "text-center max-w-3xl mx-auto mb-10 sm:mb-14",
								children: /* @__PURE__ */ jsx("h2", {
									className: "text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight m-0",
									children: "Results across every stream"
								})
							}), /* @__PURE__ */ jsxs("div", {
								className: "grid grid-cols-1 md:grid-cols-3 gap-6",
								children: [
									/* @__PURE__ */ jsxs("div", {
										className: "rounded-3xl bg-white border-2 border-[#280063] p-7 sm:p-8 shadow-sm hover:shadow-md transition-all flex flex-col justify-between",
										children: [/* @__PURE__ */ jsxs("div", { children: [
											/* @__PURE__ */ jsx("div", {
												className: "text-xs font-extrabold text-[#280063] mb-2",
												children: "Medical Entrance • AIR 1 (720/720)"
											}),
											/* @__PURE__ */ jsx("h3", {
												className: "text-2xl sm:text-[26px] font-black text-slate-900 leading-tight m-0 mb-3",
												children: "NEET-UG Medical Results"
											}),
											/* @__PURE__ */ jsx("p", {
												className: "text-sm text-slate-600 leading-relaxed m-0",
												children: "1,150+ MBBS seats, AIR 1 Devesh Joshi (720/720) & AIR 87 Saurabh Agarwal (AIIMS Delhi)."
											})
										] }), /* @__PURE__ */ jsx("div", {
											className: "pt-6",
											children: /* @__PURE__ */ jsx(Link, {
												href: "/results/neet",
												className: "inline-flex items-center justify-center px-6 py-3 rounded-xl bg-[#280063] hover:bg-[#280063] text-white font-bold text-xs sm:text-sm transition-colors no-underline",
												children: "View Results"
											})
										})]
									}),
									/* @__PURE__ */ jsxs("div", {
										className: "rounded-3xl bg-white border border-purple-100 hover:border-[#280063]/40 p-7 sm:p-8 shadow-2xs hover:shadow-md transition-all flex flex-col justify-between",
										children: [/* @__PURE__ */ jsxs("div", { children: [
											/* @__PURE__ */ jsx("div", {
												className: "text-xs font-extrabold text-[#280063] mb-2",
												children: "IIT Entrance • 1:4 Ratio"
											}),
											/* @__PURE__ */ jsx("h3", {
												className: "text-2xl sm:text-[26px] font-black text-slate-900 leading-tight m-0 mb-3",
												children: "JEE Advanced Results"
											}),
											/* @__PURE__ */ jsx("p", {
												className: "text-sm text-slate-600 leading-relaxed m-0",
												children: "AIR 225 Sikar Topper (IIT Bombay), 4 ranks under AIR 800 & 350+ IIT qualifiers."
											})
										] }), /* @__PURE__ */ jsx("div", {
											className: "pt-6",
											children: /* @__PURE__ */ jsx(Link, {
												href: "/results/jee-advanced",
												className: "inline-flex items-center justify-center px-6 py-3 rounded-xl bg-[#f1f5f9] hover:bg-[#D8CCFC] text-[#280063] font-bold text-xs sm:text-sm transition-colors no-underline",
												children: "View Results"
											})
										})]
									}),
									/* @__PURE__ */ jsxs("div", {
										className: "rounded-3xl bg-white border border-purple-100 hover:border-[#280063]/40 p-7 sm:p-8 shadow-2xs hover:shadow-md transition-all flex flex-col justify-between",
										children: [/* @__PURE__ */ jsxs("div", { children: [
											/* @__PURE__ */ jsx("div", {
												className: "text-xs font-extrabold text-[#280063] mb-2",
												children: "NTA CBT • 99.9768 %tile"
											}),
											/* @__PURE__ */ jsx("h3", {
												className: "text-2xl sm:text-[26px] font-black text-slate-900 leading-tight m-0 mb-3",
												children: "JEE Main Results"
											}),
											/* @__PURE__ */ jsx("p", {
												className: "text-sm text-slate-600 leading-relaxed m-0",
												children: "6 of Sikar’s Top 11 toppers, 102+ in 99+ %tile club & 500+ annual qualifiers."
											})
										] }), /* @__PURE__ */ jsx("div", {
											className: "pt-6",
											children: /* @__PURE__ */ jsx(Link, {
												href: "/results/jee-main",
												className: "inline-flex items-center justify-center px-6 py-3 rounded-xl bg-[#f1f5f9] hover:bg-[#D8CCFC] text-[#280063] font-bold text-xs sm:text-sm transition-colors no-underline",
												children: "View Results"
											})
										})]
									})
								]
							})]
						})
					}),
					/* @__PURE__ */ jsx(TopperStrategyMarquee, {
						rankers: topRankers,
						onSelectTopper: setActiveRankerModal
					}),
					activeScholar && /* @__PURE__ */ jsxs("section", {
						id: "scholar-words",
						onMouseEnter: () => setIsScholarAutoPaused(true),
						onMouseLeave: () => setIsScholarAutoPaused(false),
						className: "py-14 sm:py-20 bg-gradient-to-b from-[#280063] via-[#280063] to-[#130124] text-white relative overflow-hidden",
						children: [
							/* @__PURE__ */ jsx("style", { children: `
                            @keyframes scholarFadeIn {
                                0% { opacity: 0; transform: translateY(6px); }
                                100% { opacity: 1; transform: translateY(0); }
                            }
                            @keyframes scholarProgressBar {
                                0% { width: 0%; }
                                100% { width: 100%; }
                            }
                        ` }),
							/* @__PURE__ */ jsx("div", { className: "absolute -top-24 right-1/4 w-[480px] h-[240px] bg-purple-500/20 rounded-full blur-3xl pointer-events-none" }),
							/* @__PURE__ */ jsxs("div", {
								className: "max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10",
								children: [
									/* @__PURE__ */ jsx("div", {
										className: "flex items-center justify-end mb-5",
										children: /* @__PURE__ */ jsxs("span", {
											className: "text-xs font-semibold text-purple-300/70 inline-flex items-center gap-1.5",
											children: [/* @__PURE__ */ jsx("span", { className: `w-1.5 h-1.5 rounded-full ${isScholarAutoPaused ? "bg-amber-400" : "bg-emerald-400 animate-pulse"}` }), /* @__PURE__ */ jsx("span", { children: isScholarAutoPaused ? "Paused on hover" : "Auto-playing" })]
										})
									}),
									/* @__PURE__ */ jsxs("div", {
										style: { animation: "scholarFadeIn 0.5s ease-out" },
										className: "grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pb-10 border-b border-white/10",
										children: [/* @__PURE__ */ jsx("div", {
											className: "lg:col-span-9",
											children: /* @__PURE__ */ jsxs("blockquote", {
												className: "text-xl sm:text-2xl lg:text-3xl font-black tracking-tight leading-snug text-white m-0",
												children: [
													"“",
													activeScholar.quote,
													"”"
												]
											})
										}), /* @__PURE__ */ jsxs("div", {
											className: "lg:col-span-3 lg:text-right text-xs text-purple-200/85 space-y-1",
											children: [
												/* @__PURE__ */ jsx("div", {
													className: "font-black text-white text-sm",
													children: activeScholar.name
												}),
												/* @__PURE__ */ jsxs("div", {
													className: "font-medium",
													children: [
														activeScholar.rank,
														" • ",
														activeScholar.college
													]
												}),
												/* @__PURE__ */ jsxs("button", {
													type: "button",
													onClick: () => setActiveRankerModal(activeScholar),
													className: "inline-flex items-center gap-1 font-bold text-purple-200 hover:text-white underline underline-offset-4 cursor-pointer pt-1",
													children: [/* @__PURE__ */ jsx("span", { children: "Read profile" }), /* @__PURE__ */ jsx(ArrowRight, { className: "w-3 h-3" })]
												})
											]
										})]
									}, `quote-${activeScholarIdx}`),
									/* @__PURE__ */ jsx("div", {
										className: "pt-6 flex flex-wrap items-center gap-6",
										children: scholarsList.slice(0, 6).map((t, idx) => {
											const active = idx === activeScholarIdx;
											return /* @__PURE__ */ jsxs("button", {
												type: "button",
												onClick: () => setActiveScholarIdx(idx),
												className: `relative inline-flex items-center gap-2.5 text-left transition-all duration-300 cursor-pointer pb-2 ${active ? "opacity-100 scale-102" : "opacity-50 hover:opacity-85"}`,
												children: [
													/* @__PURE__ */ jsx("div", {
														className: `w-9 h-9 rounded-full overflow-hidden bg-gradient-to-b from-[#3d1172] to-[#280063] shrink-0 transition-all ${active ? "ring-2 ring-white shadow-lg" : "ring-1 ring-white/25"}`,
														children: /* @__PURE__ */ jsx("img", {
															src: t.image,
															alt: t.name,
															className: "w-full h-full object-cover object-top"
														})
													}),
													/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("div", {
														className: "text-xs font-semibold text-white leading-tight",
														children: t.name
													}), /* @__PURE__ */ jsx("div", {
														className: "text-xs text-purple-200/85",
														children: t.rank
													})] }),
													active && !isScholarAutoPaused && /* @__PURE__ */ jsx("span", {
														className: "absolute bottom-0 left-0 h-0.5 bg-gradient-to-r from-purple-300 via-amber-300 to-white rounded-full",
														style: { animation: "scholarProgressBar 4.5s linear forwards" }
													}, `prog-${activeScholarIdx}`),
													active && isScholarAutoPaused && /* @__PURE__ */ jsx("span", { className: "absolute bottom-0 left-0 right-0 h-0.5 bg-amber-300 rounded-full" })
												]
											}, `${t.name}-${t.year}-${idx}`);
										})
									})
								]
							})
						]
					}),
					archiveFolders.length > 0 && /* @__PURE__ */ jsx("section", {
						id: "other-result-archives",
						className: "py-12 bg-white border-t border-purple-100/60",
						children: /* @__PURE__ */ jsxs("div", {
							className: "max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8",
							children: [/* @__PURE__ */ jsxs("h2", {
								className: "text-xl sm:text-2xl font-black text-slate-900 mb-5",
								children: ["Explore Other PCP Sikar ", /* @__PURE__ */ jsx("span", {
									className: "text-[#280063]",
									children: "Result Archives"
								})]
							}), /* @__PURE__ */ jsx("div", {
								className: "grid grid-cols-1 md:grid-cols-3 gap-5",
								children: archiveFolders.map((of) => /* @__PURE__ */ jsxs(Link, {
									href: of.url,
									className: "rounded-2xl bg-[#E0DCFF] p-5 border border-purple-200/80 hover:border-[#280063] hover:shadow-md transition-all flex items-center justify-between gap-4 no-underline group",
									children: [/* @__PURE__ */ jsxs("div", { children: [
										/* @__PURE__ */ jsx("span", {
											className: "text-xs font-bold uppercase tracking-wider text-[#280063] bg-white px-2.5 py-0.5 rounded-md border border-purple-100",
											children: of.headlineMetric
										}),
										/* @__PURE__ */ jsx("h3", {
											className: "text-base sm:text-lg font-black text-slate-900 group-hover:text-[#280063] mt-2",
											children: of.title
										}),
										/* @__PURE__ */ jsx("p", {
											className: "text-xs text-slate-600 mt-1 line-clamp-1",
											children: of.headlineSub
										})
									] }), /* @__PURE__ */ jsx("span", {
										className: "w-10 h-10 rounded-full bg-white group-hover:bg-[#280063] text-[#280063] group-hover:text-white flex items-center justify-center shrink-0 transition-colors shadow-2xs",
										children: /* @__PURE__ */ jsx(ArrowRight, { className: "w-4 h-4" })
									})]
								}, of.id))
							})]
						})
					})
				]
			}),
			/* @__PURE__ */ jsx(TopperStoryModal, {
				ranker: activeRankerModal,
				onClose: () => setActiveRankerModal(null)
			}),
			/* @__PURE__ */ jsx(ImageLightboxModal, {
				banner: lightboxBanner,
				onClose: () => setLightboxBanner(null)
			}),
			/* @__PURE__ */ jsx(BlogFooter, {})
		]
	});
}
//#endregion
export { ResultsIndex as default };
