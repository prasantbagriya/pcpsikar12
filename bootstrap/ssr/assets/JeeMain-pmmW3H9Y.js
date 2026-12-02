import { t as SeoMeta } from "./SeoMeta-DZtUMvKs.js";
import { n as GlobalNavbar } from "./GlobalNavbar-_XrXg-g1.js";
import { t as BlogFooter } from "./BlogFooter-Dl-hSht2.js";
import { t as PcpFaqSection } from "./PcpFaqSection-CeF1Z8WQ.js";
import { t as PerformanceComparisonChart } from "./PerformanceComparisonChart-aVBoXbYe.js";
import { t as QuorumStickySection } from "./QuorumStickySection-iVT-nFBn.js";
import { ImageLightboxModal, TopperSpotlightCard, TopperStoryModal } from "./ResultComponents-Mub8HS7G.js";
import { t as TopperConstellationSection } from "./TopperConstellationSection-XUZ2McnS.js";
import { Link } from "@inertiajs/react";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { useEffect, useState } from "react";
import { ArrowRight, ArrowUpRight, Award, Calendar, CheckCircle2, ChevronDown, ChevronLeft, ChevronRight, Sparkles, X, ZoomIn } from "lucide-react";
//#region resources/js/Pages/Results/JeeMain.jsx
var DEFAULT_TOPPERS = [
	{
		name: "Navdeep Mann",
		rank: "99.9768 %tile",
		tag: "Sikar Topper",
		college: "With XII • IIT Delhi",
		year: "2026",
		image: "/uploads/pcp/jee_main_toppers/navdeep.png",
		quote: "Consistent resident IITian mentorship and full-length CBT labs turned Class XII preparation into Sikar’s top percentile and IIT Delhi rank."
	},
	{
		name: "Vivek Gupta",
		rank: "99.9677 %tile",
		tag: "Super-50 Batch",
		college: "IIT Bombay",
		year: "2025",
		image: "/uploads/pcp/jee_main_toppers/vivek.png",
		quote: "Same faculty continuity from day one and 12-hour one-on-one doubt counters enabled 99.9677 percentile in Main and AIR 225 in Advanced."
	},
	{
		name: "Vikas Dhakharwal",
		rank: "99.9519 %tile",
		tag: "With XII",
		college: "IIT Kanpur Qualified",
		year: "2026",
		image: "/uploads/pcp/jee_main_toppers/vikas.png",
		quote: "Weekly Sunday mock audits and error notebooks eliminated silly calculation traps across Session-1 and JEE Advanced."
	},
	{
		name: "Nikhil",
		rank: "99.9478 %tile",
		tag: "With XII",
		college: "Premier NIT / IIT",
		year: "2026",
		image: "/uploads/pcp/jee_main_toppers/nikhil.png",
		quote: "Supervised evening study hours and immediate concept resolution helped maintain accuracy above 99.9 percentile."
	},
	{
		name: "Braj Kishor Meena",
		rank: "99.9451 %tile",
		tag: "With XII",
		college: "IIT Roorkee Qualified",
		year: "2026",
		image: "/uploads/pcp/jee_main_toppers/braj.png",
		quote: "Early syllabus completion before January Session-1 gave four full months for multi-cycle NTA revision tests."
	},
	{
		name: "Rahul Kumawat",
		rank: "99.9423 %tile",
		tag: "Target Batch",
		college: "Premier NIT / IIIT",
		year: "2025",
		image: "/uploads/pcp/jee_main_toppers/rahul.png",
		quote: "Structured DPPs and 500+ NTA computer labs calibrated exam speed and confidence under pressure."
	}
];
/**
* Clean soft-rounded media viewer with subtle slide dots & prev/next controls (no header label or zoom).
*/
function CompactResultMedia({ yr, aspectClass = "h-auto w-full" }) {
	const slides = yr.slides && yr.slides.length > 0 ? yr.slides : [{
		image: yr.banner,
		caption: yr.title
	}];
	const [activeSlide, setActiveSlide] = useState(0);
	useEffect(() => {
		setActiveSlide(0);
	}, [yr.year]);
	const current = slides[activeSlide] || slides[0];
	const hasMultiple = slides.length > 1;
	return /* @__PURE__ */ jsxs("div", {
		className: "rounded-2xl bg-[#E0DCFF] p-3 flex flex-col justify-between gap-2.5",
		children: [/* @__PURE__ */ jsxs("div", {
			className: "relative rounded-xl overflow-hidden bg-white group",
			children: [/* @__PURE__ */ jsx("img", {
				src: current.image,
				alt: current.caption || yr.title,
				className: `${aspectClass} object-contain block transition-transform duration-500`,
				loading: "lazy"
			}), hasMultiple && /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx("button", {
				type: "button",
				onClick: () => setActiveSlide((i) => (i - 1 + slides.length) % slides.length),
				"aria-label": "Previous slide",
				className: "absolute left-2.5 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-white/90 hover:bg-[#280063] hover:text-white text-[#280063] flex items-center justify-center transition-colors cursor-pointer shadow-sm",
				children: /* @__PURE__ */ jsx(ChevronLeft, { className: "w-4 h-4" })
			}), /* @__PURE__ */ jsx("button", {
				type: "button",
				onClick: () => setActiveSlide((i) => (i + 1) % slides.length),
				"aria-label": "Next slide",
				className: "absolute right-2.5 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-white/90 hover:bg-[#280063] hover:text-white text-[#280063] flex items-center justify-center transition-colors cursor-pointer shadow-sm",
				children: /* @__PURE__ */ jsx(ChevronRight, { className: "w-4 h-4" })
			})] })]
		}), hasMultiple && /* @__PURE__ */ jsx("div", {
			className: "flex items-center justify-center gap-1.5 pt-0.5",
			children: slides.map((_, idx) => /* @__PURE__ */ jsx("button", {
				type: "button",
				onClick: () => setActiveSlide(idx),
				"aria-label": `View slide ${idx + 1}`,
				className: `h-1.5 rounded-full transition-all cursor-pointer ${idx === activeSlide ? "w-5 bg-[#280063]" : "w-1.5 bg-purple-200 hover:bg-purple-400"}`
			}, idx))
		})]
	});
}
/**
* Interactive Session Breakdown Modal opened by "Explore JEE Main Result YYYY".
*/
function ExploreSessionModal({ session, onClose, onZoom, onSelectRanker }) {
	const basePath = typeof window !== "undefined" && window.BASE_PATH ? window.BASE_PATH : "";
	useEffect(() => {
		if (!session) return;
		const onKey = (e) => {
			if (e.key === "Escape") onClose();
		};
		window.addEventListener("keydown", onKey);
		return () => window.removeEventListener("keydown", onKey);
	}, [session, onClose]);
	if (!session) return null;
	return /* @__PURE__ */ jsx("div", {
		className: "fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-xs",
		onClick: onClose,
		role: "dialog",
		"aria-modal": "true",
		children: /* @__PURE__ */ jsxs("div", {
			className: "bg-white rounded-3xl max-w-2xl w-full shadow-2xl overflow-hidden max-h-[90vh] flex flex-col",
			onClick: (e) => e.stopPropagation(),
			children: [/* @__PURE__ */ jsxs("div", {
				className: "bg-gradient-to-r from-[#280063] via-[#280063] to-[#280063] p-5 sm:p-6 text-white relative shrink-0",
				children: [
					/* @__PURE__ */ jsx("button", {
						type: "button",
						onClick: onClose,
						"aria-label": "Close modal",
						className: "absolute top-4 right-4 w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center cursor-pointer",
						children: /* @__PURE__ */ jsx(X, { className: "w-4 h-4" })
					}),
					/* @__PURE__ */ jsx("span", {
						className: "inline-flex items-center px-2.5 py-0.5 rounded-full bg-white text-[#280063] text-xs font-black uppercase tracking-wider mb-2",
						children: session.badge
					}),
					/* @__PURE__ */ jsx("h3", {
						className: "text-xl sm:text-2xl font-black text-white leading-tight pr-8",
						children: session.cardHeading || session.title
					}),
					/* @__PURE__ */ jsx("p", {
						className: "text-xs text-purple-200 font-normal mt-1",
						children: session.driver
					})
				]
			}), /* @__PURE__ */ jsxs("div", {
				className: "p-5 sm:p-6 overflow-y-auto space-y-5",
				children: [
					/* @__PURE__ */ jsx("p", {
						className: "text-xs sm:text-sm text-slate-700 leading-relaxed m-0",
						children: session.summary
					}),
					/* @__PURE__ */ jsx("div", {
						className: "grid grid-cols-3 border border-purple-200/60 rounded-2xl divide-x divide-purple-100",
						children: (session.stats || []).map((st, idx) => /* @__PURE__ */ jsxs("div", {
							className: "p-3.5 text-center",
							children: [/* @__PURE__ */ jsx("div", {
								className: "text-base sm:text-lg font-black text-[#280063]",
								children: st.value
							}), /* @__PURE__ */ jsx("div", {
								className: "text-xs font-bold text-slate-600 mt-0.5",
								children: st.label
							})]
						}, idx))
					}),
					/* @__PURE__ */ jsx("ul", {
						className: "space-y-2 text-xs sm:text-sm text-slate-700 list-none p-0 m-0",
						children: (session.highlights || []).map((hl, idx) => /* @__PURE__ */ jsxs("li", {
							className: "flex items-start gap-2",
							children: [/* @__PURE__ */ jsx(CheckCircle2, { className: "w-4 h-4 text-emerald-600 shrink-0 mt-0.5" }), /* @__PURE__ */ jsx("span", { children: hl })]
						}, idx))
					}),
					session.rankers && session.rankers.length > 0 && /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("div", {
						className: "text-xs font-semibold uppercase tracking-wider text-[#280063] mb-2.5",
						children: "Featured Classroom Toppers"
					}), /* @__PURE__ */ jsx("div", {
						className: "grid grid-cols-1 sm:grid-cols-2 gap-3",
						children: session.rankers.map((r, rIdx) => /* @__PURE__ */ jsx(TopperSpotlightCard, {
							ranker: {
								...r,
								examLabel: r.tag || "JEE Main",
								year: session.year,
								score: r.rank
							},
							onSelect: (rk) => {
								onClose();
								onSelectRanker(rk);
							}
						}, rIdx))
					})] }),
					/* @__PURE__ */ jsxs("div", {
						className: "pt-4 border-t border-purple-100 flex flex-wrap items-center justify-between gap-3",
						children: [/* @__PURE__ */ jsxs("button", {
							type: "button",
							onClick: () => {
								onClose();
								onZoom({
									src: session.banner,
									title: session.cardHeading || session.title
								});
							},
							className: "inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#E0DCFF] hover:bg-[#e8e1f5] text-[#280063] text-xs font-semibold cursor-pointer",
							children: [/* @__PURE__ */ jsx(ZoomIn, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ jsx("span", { children: "Inspect Full Result Poster" })]
						}), session.legacyUrl && /* @__PURE__ */ jsxs(Link, {
							href: `${basePath}${session.legacyUrl}`,
							rel: "nofollow",
							className: "inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#280063] hover:bg-[#280063] text-white text-xs font-semibold no-underline transition-colors",
							children: [/* @__PURE__ */ jsxs("span", { children: [
								"Open ",
								session.year,
								" Summary Page"
							] }), /* @__PURE__ */ jsx(ArrowRight, { className: "w-3.5 h-3.5" })]
						})]
					})
				]
			})]
		})
	});
}
function JeeMain({ exam, folders, meta }) {
	const basePath = typeof window !== "undefined" && window.BASE_PATH ? window.BASE_PATH : "";
	const years = exam?.years || [];
	const featured2026 = years.find((y) => y.year === "2026") || years[0];
	const featured2025 = years.find((y) => y.year === "2025") || null;
	const featured2024 = years.find((y) => y.year === "2024") || null;
	const archivedYears = years.filter((y) => ![
		"2026",
		"2025",
		"2024"
	].includes(y.year));
	const rawRankers = years.flatMap((y) => (y.rankers || []).map((r) => ({
		...r,
		year: y.year,
		examLabel: r.tag || "JEE Main",
		score: r.rank,
		classroomMode: r.tag
	})));
	const topperRoster = (rawRankers.length >= 6 ? rawRankers.slice(0, 6) : DEFAULT_TOPPERS).map((rk, i) => ({
		...rk,
		quote: rk.quote || DEFAULT_TOPPERS[i]?.quote || DEFAULT_TOPPERS[0].quote
	}));
	const [selectedArchiveYear, setSelectedArchiveYear] = useState(archivedYears[0]?.year || "");
	const [activeRankerModal, setActiveRankerModal] = useState(null);
	const [activeExploreModal, setActiveExploreModal] = useState(null);
	const [lightboxBanner, setLightboxBanner] = useState(null);
	const currentArchiveYearData = archivedYears.find((y) => y.year === selectedArchiveYear) || archivedYears[0] || null;
	exam?.overallAchievements;
	const otherFolders = (folders || []).filter((f) => f.id !== (exam?.slug || "jee-main"));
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
										/* @__PURE__ */ jsxs("h1", {
											className: "text-3xl sm:text-4xl lg:text-[44px] xl:text-[48px] font-black text-slate-900 tracking-normal leading-[1.12] m-0",
											children: [
												"PCP Sikar",
												" ",
												/* @__PURE__ */ jsx("span", {
													className: "text-[#280063] underline decoration-[#280063]/35 underline-offset-8",
													children: "JEE Mains Result: Yearwise"
												})
											]
										}),
										/* @__PURE__ */ jsx("p", {
											className: "text-sm sm:text-[15px] text-slate-600 leading-relaxed font-normal max-w-xl m-0",
											children: "Discover PCP Sikar’s consistent year-by-year NTA JEE Main performance across Session-1 & Session-2—led by Sikar topper Navdeep Mann (99.9768 %tile), 102+ achievers in the 99+ percentile club, and 100% regular classroom coaching outcomes."
										}),
										/* @__PURE__ */ jsxs("div", {
											className: "flex flex-wrap items-center gap-3 pt-0.5",
											children: [/* @__PURE__ */ jsxs("a", {
												href: "#single-toppers",
												className: "inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#280063] hover:bg-[#280063] text-white font-bold text-xs sm:text-sm transition-colors no-underline shadow-sm",
												children: [/* @__PURE__ */ jsx("span", { children: "Single Topper Honours" }), /* @__PURE__ */ jsx(ArrowUpRight, { className: "w-4 h-4 text-purple-200" })]
											}), /* @__PURE__ */ jsxs("a", {
												href: "#yearwise-highlights",
												className: "inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white hover:bg-[#D8CCFC] text-[#280063] border border-purple-200/80 font-bold text-xs sm:text-sm transition-colors no-underline shadow-sm",
												children: [/* @__PURE__ */ jsx("span", { children: "Yearwise Archives" }), /* @__PURE__ */ jsx(ArrowRight, { className: "w-4 h-4" })]
											})]
										}),
										/* @__PURE__ */ jsxs("div", {
											className: "grid grid-cols-3 gap-2 sm:gap-2.5 pt-1 max-w-lg",
											children: [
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
														children: "06 / 11"
													}), /* @__PURE__ */ jsx("div", {
														className: "text-xs sm:text-xs font-semibold text-slate-600 leading-tight mt-0.5",
														children: "Sikar Top 11"
													})]
												}),
												/* @__PURE__ */ jsxs("div", {
													className: "rounded-xl bg-white border border-purple-200/75 px-2.5 sm:px-3 py-2 shadow-sm",
													children: [/* @__PURE__ */ jsx("div", {
														className: "text-xs sm:text-base font-black text-[#280063] leading-tight",
														children: "102+"
													}), /* @__PURE__ */ jsx("div", {
														className: "text-xs sm:text-xs font-semibold text-slate-600 leading-tight mt-0.5",
														children: "99+ Percentile"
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
											src: "/uploads/pcp/jee_main_hero_excellence.jpg",
											alt: "PCP Sikar JEE Main National Excellence Trophy and Verified Trajectory",
											className: "w-full h-full object-cover object-center block"
										})
									})]
								})]
							})
						})
					}),
					/* @__PURE__ */ jsx(TopperConstellationSection, {
						topperRoster,
						description: "Six classroom scholars among Sikar’s top 11 percentiles—isolated cleanly here without studio box frames. Click any circular portrait to inspect their complete rank journey.",
						plusLabel: "500+",
						plusTitle: "View all 500+ annual selections",
						onSelectTopper: setActiveRankerModal
					}),
					/* @__PURE__ */ jsx(QuorumStickySection, {
						id: "jee-main-milestones",
						eyebrow: "JEE Main • Yearwise & Academic Milestones",
						heading: "Five milestones, start to finish.",
						subtitle: "From Session-1 district dominance and 99+ percentile cohorts to 500+ NTA CBT labs and direct IIT/NIT conversions.",
						items: [
							{
								category: "JEE MAIN • SESSION-1 TOPPER",
								indexLabel: "01 / 2026",
								title: "99.9768 %tile — Navdeep Mann & 6 of Sikar’s Top 11",
								summary: "Led all coaching institutes in Sikar with Navdeep Mann topping Session-1 alongside Class XII boards, backed by 75+ scholars scoring above 99 percentile.",
								metric: "99.9768%",
								metricLabel: "peak NTA percentile alongside Class XII Boards",
								linkLabel: "Explore 2026 breakdown",
								onAction: () => featured2026 && setActiveExploreModal(featured2026),
								image: "/uploads/pcp/JeeMain2026.webp",
								imageAlt: "PCP Sikar JEE Main 2026 Toppers Poster",
								isPoster: true
							},
							{
								category: "JEE MAIN • 99+ CLUB",
								indexLabel: "02 / 2025",
								title: "102+ Scholars in the 99+ Percentile Bracket Across Dual Sessions",
								summary: "Vivek Gupta (99.9677 %tile) and Rahul Kumawat (99.9423 %tile) spearheaded 62+ scholars above 99.9 percentile and 380+ direct Premier NIT/IIIT admissions.",
								metric: "102+",
								metricLabel: "regular classroom students scoring above 99+ %tile",
								linkLabel: "Inspect 2025 session",
								onAction: () => sideBySideYears[0] && setActiveExploreModal(sideBySideYears[0]),
								image: "/uploads/pcp/JeeSlide-2026.jpg",
								imageAlt: "PCP Sikar High-Percentile Cohort Showcase",
								isPoster: true
							},
							{
								category: "NTA CBT INFRASTRUCTURE",
								indexLabel: "03 / LABS",
								title: "500+ Computer-Based Testing Systems for Exam Temperament",
								summary: "Early October syllabus completion opens four dedicated months of simulated NTA-interface mock exams, calibrating speed, accuracy, and onscreen navigation.",
								metric: "500+",
								metricLabel: "dedicated NTA-pattern CBT terminals in Sikar",
								linkLabel: "View JEE programs",
								linkHref: "/best-jee-coaching-in-sikar",
								image: "/uploads/pcp/pcp_classroom_smart_board.png",
								imageAlt: "PCP Sikar Classroom Lecture & Smart Board",
								isPoster: false
							},
							{
								category: "DAILY DOUBT & MENTORSHIP",
								indexLabel: "04 / SUPPORT",
								title: "12-Hour Permanent IITian Faculty Doubt Counters Every Day",
								summary: "Every weekly Sunday test mistake is logged into Personal Error Diaries and resolved one-on-one at permanent 8:00 AM to 8:00 PM campus doubt desks.",
								metric: "12 hrs",
								metricLabel: "daily continuous resident IITian doubt support",
								linkLabel: "Explore batch structure",
								linkHref: "/courses",
								image: "/uploads/pcp/pcp_doubt_counter_mentoring.png",
								imageAlt: "PCP Sikar 1-on-1 Faculty Doubt Resolution",
								isPoster: false
							},
							{
								category: "RESIDENTIAL CONSISTENCY",
								indexLabel: "05 / CONVERSION",
								title: "From High Main Percentiles Straight Into Top IITs & NITs",
								summary: "Zero mid-session teacher shuffles ensure the same mentors guiding January JEE Main guide students through April improvements and JEE Advanced ranks.",
								metric: "740+",
								metricLabel: "combined IIT & NIT seats across 2024–2026 cycles",
								linkLabel: "Compare multi-year chart",
								linkHref: "#performance-chart",
								image: "/uploads/pcp/JeeAdv-2026.webp",
								imageAlt: "PCP Sikar JEE Advanced Toppers Conversion",
								isPoster: true
							}
						],
						onZoom: setLightboxBanner
					}),
					/* @__PURE__ */ jsx("section", {
						id: "yearwise-highlights",
						className: "py-14 sm:py-20 bg-[#E0DCFF] scroll-mt-16",
						children: /* @__PURE__ */ jsxs("div", {
							className: "max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12",
							children: [
								/* @__PURE__ */ jsxs("div", {
									className: "flex flex-col md:flex-row md:items-end md:justify-between gap-4 pb-6 border-b border-purple-200/60",
									children: [/* @__PURE__ */ jsx("div", { children: /* @__PURE__ */ jsxs("h2", {
										className: "text-2xl sm:text-3xl lg:text-[40px] font-black text-slate-900 tracking-tight m-0",
										children: ["Year-Wise ", /* @__PURE__ */ jsx("span", {
											className: "text-[#280063]",
											children: "JEE Main Result Highlights"
										})]
									}) }), /* @__PURE__ */ jsx("p", {
										className: "text-xs sm:text-sm text-slate-600 max-w-md m-0",
										children: "Detailed verified records for 2026, 2025 & 2024—plus interactive archive dropdown for earlier sessions."
									})]
								}),
								featured2026 && /* @__PURE__ */ jsxs("article", {
									id: "year-2026",
									className: "rounded-[28px] bg-white border-2 border-[#280063] ring-4 ring-purple-100/80 shadow-[0_28px_70px_-18px_rgba(46,8,84,0.20)] overflow-hidden scroll-mt-20",
									children: [/* @__PURE__ */ jsxs("div", {
										className: "bg-gradient-to-r from-[#280063] via-[#280063] to-[#280063] px-6 sm:px-8 py-4 flex flex-wrap items-center justify-between gap-3 text-white",
										children: [/* @__PURE__ */ jsxs("div", {
											className: "flex items-center gap-3",
											children: [/* @__PURE__ */ jsx("span", {
												className: "px-3 py-1 rounded-full bg-[#FFCC00] text-slate-950 text-xs font-black uppercase tracking-wider",
												children: "Session 2026 • Highlight"
											}), /* @__PURE__ */ jsx("span", {
												className: "text-xs sm:text-sm font-bold text-purple-100",
												children: featured2026.badge
											})]
										}), /* @__PURE__ */ jsxs("span", {
											className: "inline-flex items-center gap-1.5 text-xs font-bold text-amber-300",
											children: [/* @__PURE__ */ jsx(Award, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ jsx("span", { children: featured2026.driver })]
										})]
									}), /* @__PURE__ */ jsxs("div", {
										className: "p-6 sm:p-8 lg:p-10 space-y-8",
										children: [
											/* @__PURE__ */ jsxs("div", {
												className: "grid grid-cols-1 lg:grid-cols-12 gap-8 items-center",
												children: [/* @__PURE__ */ jsxs("div", {
													className: "lg:col-span-6 space-y-5",
													children: [
														/* @__PURE__ */ jsx("h3", {
															className: "text-2xl sm:text-3xl lg:text-[34px] font-black text-slate-900 tracking-tight leading-tight m-0",
															children: featured2026.cardHeading
														}),
														/* @__PURE__ */ jsx("p", {
															className: "text-sm sm:text-[15px] text-slate-600 leading-relaxed m-0",
															children: featured2026.summary
														}),
														/* @__PURE__ */ jsx("div", {
															className: "grid grid-cols-3 gap-3",
															children: (featured2026.stats || []).map((st, idx) => /* @__PURE__ */ jsxs("div", {
																className: `rounded-2xl p-4 ${idx === 0 ? "bg-[#280063] text-white shadow-md" : "bg-[#E0DCFF] border border-purple-200/80 text-slate-900"}`,
																children: [/* @__PURE__ */ jsx("div", {
																	className: `text-xl sm:text-2xl font-black tabular-nums leading-none ${idx === 0 ? "text-[#FFCC00]" : "text-[#280063]"}`,
																	children: st.value
																}), /* @__PURE__ */ jsx("div", {
																	className: `text-xs font-bold mt-1.5 ${idx === 0 ? "text-purple-100" : "text-slate-600"}`,
																	children: st.label
																})]
															}, idx))
														}),
														/* @__PURE__ */ jsxs("div", {
															className: "flex flex-wrap items-center gap-3 pt-1",
															children: [/* @__PURE__ */ jsxs("button", {
																type: "button",
																onClick: () => setActiveExploreModal(featured2026),
																className: "inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#280063] hover:bg-[#280063] text-white font-bold text-xs sm:text-sm transition-colors cursor-pointer shadow-sm",
																children: [/* @__PURE__ */ jsx("span", { children: featured2026.exploreLabel }), /* @__PURE__ */ jsx(ArrowRight, { className: "w-4 h-4" })]
															}), /* @__PURE__ */ jsxs(Link, {
																href: `${basePath}/results/jee-mains/2026`,
																className: "inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#E0DCFF] hover:bg-purple-100/70 text-[#280063] border border-purple-200/80 font-bold text-xs sm:text-sm transition-colors no-underline",
																children: [/* @__PURE__ */ jsx("span", { children: "Full 2026 Report" }), /* @__PURE__ */ jsx(ArrowUpRight, { className: "w-4 h-4" })]
															})]
														})
													]
												}), /* @__PURE__ */ jsx("div", {
													className: "lg:col-span-6",
													children: /* @__PURE__ */ jsx(CompactResultMedia, { yr: featured2026 })
												})]
											}),
											/* @__PURE__ */ jsxs("div", {
												className: "grid grid-cols-1 lg:grid-cols-12 gap-6 pt-2 border-t border-purple-100",
												children: [/* @__PURE__ */ jsxs("div", {
													className: "lg:col-span-7 rounded-2xl bg-[#E0DCFF] border border-purple-200/70 p-5 sm:p-6 space-y-3",
													children: [/* @__PURE__ */ jsx("div", {
														className: "text-xs font-black uppercase tracking-wider text-[#280063]",
														children: "Key Highlights"
													}), /* @__PURE__ */ jsx("ul", {
														className: "space-y-2.5 text-xs sm:text-sm text-slate-700 list-none p-0 m-0",
														children: (featured2026.highlights || []).map((hl, idx) => /* @__PURE__ */ jsxs("li", {
															className: "flex items-start gap-2.5",
															children: [/* @__PURE__ */ jsx(CheckCircle2, { className: "w-4 h-4 text-emerald-600 shrink-0 mt-0.5" }), /* @__PURE__ */ jsx("span", { children: hl })]
														}, idx))
													})]
												}), /* @__PURE__ */ jsxs("div", {
													className: "lg:col-span-5 rounded-2xl bg-gradient-to-br from-[#E0DCFF] to-amber-50/70 border-l-4 border-[#280063] border-y border-r border-purple-200/60 p-5 sm:p-6 flex flex-col justify-center space-y-2",
													children: [/* @__PURE__ */ jsxs("div", {
														className: "inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-[#280063]",
														children: [/* @__PURE__ */ jsx(Sparkles, { className: "w-3.5 h-3.5 text-amber-500" }), /* @__PURE__ */ jsx("span", { children: "Takeaways from 2026 Result" })]
													}), /* @__PURE__ */ jsxs("p", {
														className: "text-xs sm:text-sm text-slate-700 leading-relaxed m-0",
														children: [
															"PCP Sikar produced ",
															/* @__PURE__ */ jsx("strong", { children: "6 of Sikar’s Top 11 toppers" }),
															" (~55% district top-rank share) directly from regular classrooms, led by Sikar Topper ",
															/* @__PURE__ */ jsx("strong", { children: "Navdeep Mann (99.9768 %tile)" }),
															" alongside Class XII boards—proving consistent resident faculty mentoring beats dummy schooling."
														]
													})]
												})]
											}),
											(featured2026.rankers || []).length > 0 && /* @__PURE__ */ jsxs("div", {
												className: "rounded-2xl bg-[#E0DCFF] border border-purple-200/70 p-5 sm:p-6 space-y-4",
												children: [/* @__PURE__ */ jsxs("div", {
													className: "flex flex-wrap items-center justify-between gap-2",
													children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("div", {
														className: "text-xs font-black uppercase tracking-wider text-[#280063]",
														children: "2026 JEE Main Achievers"
													}), /* @__PURE__ */ jsx("p", {
														className: "text-xs text-slate-500 m-0 mt-0.5",
														children: "Click any 2026 classroom topper to read their preparation strategy."
													})] }), /* @__PURE__ */ jsxs("a", {
														href: "#single-toppers",
														className: "inline-flex items-center gap-1 text-xs font-bold text-[#280063] hover:underline no-underline",
														children: [/* @__PURE__ */ jsx("span", { children: "View Full Achievers Roster" }), /* @__PURE__ */ jsx(ArrowUpRight, { className: "w-3.5 h-3.5" })]
													})]
												}), /* @__PURE__ */ jsx("div", {
													className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4",
													children: featured2026.rankers.map((rk, rIdx) => /* @__PURE__ */ jsx(TopperSpotlightCard, {
														ranker: {
															...rk,
															year: "2026",
															examLabel: rk.tag || "JEE Main",
															score: rk.rank
														},
														onSelect: (selected) => setActiveRankerModal(selected)
													}, rIdx))
												})]
											})
										]
									})]
								}),
								/* @__PURE__ */ jsx("div", {
									className: "grid grid-cols-1 gap-8",
									children: [featured2025, featured2024].filter(Boolean).map((yr, yrIdx) => /* @__PURE__ */ jsxs("article", {
										id: `year-${yr.year}`,
										className: "grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-white rounded-[28px] border border-purple-200/70 hover:border-[#280063]/45 p-6 sm:p-8 shadow-2xs hover:shadow-[0_20px_48px_-16px_rgba(46,8,84,0.14)] transition-all scroll-mt-20",
										children: [/* @__PURE__ */ jsx("div", {
											className: `lg:col-span-5 ${yrIdx % 2 === 1 ? "lg:order-2" : ""}`,
											children: /* @__PURE__ */ jsx(CompactResultMedia, {
												yr,
												aspectClass: "aspect-[16/10] w-full object-cover",
												onZoom: setLightboxBanner
											})
										}), /* @__PURE__ */ jsxs("div", {
											className: `lg:col-span-7 space-y-4 ${yrIdx % 2 === 1 ? "lg:order-1" : ""}`,
											children: [
												/* @__PURE__ */ jsxs("div", {
													className: "flex flex-wrap items-center gap-2 text-xs",
													children: [/* @__PURE__ */ jsxs("span", {
														className: "px-3 py-1 rounded-full bg-[#280063] text-white font-black",
														children: ["Session ", yr.year]
													}), /* @__PURE__ */ jsx("span", {
														className: "px-3 py-1 rounded-full bg-[#E0DCFF] text-[#280063] font-bold",
														children: yr.badge
													})]
												}),
												/* @__PURE__ */ jsx("h3", {
													className: "text-xl sm:text-2xl font-black text-slate-900 tracking-tight m-0",
													children: yr.cardHeading
												}),
												/* @__PURE__ */ jsx("p", {
													className: "text-xs sm:text-sm text-slate-600 leading-relaxed m-0",
													children: yr.summary
												}),
												/* @__PURE__ */ jsx("div", {
													className: "grid grid-cols-3 gap-3",
													children: (yr.stats || []).map((st, idx) => /* @__PURE__ */ jsxs("div", {
														className: "rounded-2xl bg-[#E0DCFF] border border-purple-100 p-3",
														children: [/* @__PURE__ */ jsx("div", {
															className: "text-sm sm:text-lg font-black text-[#280063] tabular-nums",
															children: st.value
														}), /* @__PURE__ */ jsx("div", {
															className: "text-xs font-bold text-slate-500 mt-0.5",
															children: st.label
														})]
													}, idx))
												}),
												/* @__PURE__ */ jsxs("div", {
													className: "space-y-1.5",
													children: [/* @__PURE__ */ jsx("div", {
														className: "text-xs font-black uppercase tracking-wider text-[#280063]",
														children: "Key Highlights"
													}), /* @__PURE__ */ jsx("ul", {
														className: "space-y-1.5 text-xs sm:text-sm text-slate-700 list-none p-0 m-0",
														children: (yr.highlights || []).map((hl, idx) => /* @__PURE__ */ jsxs("li", {
															className: "flex items-start gap-2",
															children: [/* @__PURE__ */ jsx(CheckCircle2, { className: "w-4 h-4 text-emerald-600 shrink-0 mt-0.5" }), /* @__PURE__ */ jsx("span", { children: hl })]
														}, idx))
													})]
												}),
												/* @__PURE__ */ jsx("div", {
													className: "pt-1",
													children: /* @__PURE__ */ jsxs("button", {
														type: "button",
														onClick: () => setActiveExploreModal(yr),
														className: "inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#280063] hover:bg-[#280063] text-white font-semibold text-sm transition-colors cursor-pointer",
														children: [/* @__PURE__ */ jsx("span", { children: yr.exploreLabel }), /* @__PURE__ */ jsx(ArrowRight, { className: "w-3.5 h-3.5" })]
													})
												})
											]
										})]
									}, yr.year))
								}),
								archivedYears.length > 0 && /* @__PURE__ */ jsxs("div", {
									id: "earlier-archive",
									className: "space-y-6 scroll-mt-20",
									children: [/* @__PURE__ */ jsxs("div", {
										className: "flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 bg-white rounded-2xl border border-purple-200/60 px-6 py-4",
										children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsxs("div", {
											className: "inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-[#280063]",
											children: [/* @__PURE__ */ jsx(Calendar, { className: "w-4 h-4 text-[#280063]" }), /* @__PURE__ */ jsx("span", { children: "Earlier Sessions Yearwise Archive" })]
										}), /* @__PURE__ */ jsx("p", {
											className: "text-xs text-slate-600 mt-0.5 m-0",
											children: "Select an archived JEE Main session year to inspect results in the same pattern."
										})] }), /* @__PURE__ */ jsxs("div", {
											className: "relative w-full sm:w-60 shrink-0",
											children: [/* @__PURE__ */ jsx("select", {
												"aria-label": "Select archived JEE Main result year",
												value: selectedArchiveYear,
												onChange: (e) => setSelectedArchiveYear(e.target.value),
												className: "w-full appearance-none rounded-xl bg-[#E0DCFF] border border-purple-200/60 text-[#280063] font-bold text-xs sm:text-sm px-4 py-2.5 pr-9 focus:outline-none focus:ring-2 focus:ring-[#280063]/20 cursor-pointer",
												children: archivedYears.map((ay) => /* @__PURE__ */ jsxs("option", {
													value: ay.year,
													children: ["JEE Main Result ", ay.year]
												}, ay.year))
											}), /* @__PURE__ */ jsx(ChevronDown, { className: "w-4 h-4 text-[#280063] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" })]
										})]
									}), currentArchiveYearData && /* @__PURE__ */ jsxs("article", {
										id: `year-${currentArchiveYearData.year}`,
										className: "grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-white rounded-2xl border border-purple-200/55 p-6 sm:p-8 scroll-mt-20",
										children: [/* @__PURE__ */ jsx("div", {
											className: "lg:col-span-5",
											children: /* @__PURE__ */ jsx(CompactResultMedia, {
												yr: currentArchiveYearData,
												aspectClass: "aspect-[16/10] w-full object-cover",
												onZoom: setLightboxBanner
											})
										}), /* @__PURE__ */ jsxs("div", {
											className: "lg:col-span-7 space-y-4",
											children: [
												/* @__PURE__ */ jsxs("div", {
													className: "flex flex-wrap items-center gap-2 text-xs",
													children: [/* @__PURE__ */ jsxs("span", {
														className: "px-3 py-0.5 rounded-full bg-[#280063] text-white font-black",
														children: ["Session ", currentArchiveYearData.year]
													}), /* @__PURE__ */ jsx("span", {
														className: "px-3 py-0.5 rounded-full bg-[#E0DCFF] text-[#280063] font-bold",
														children: currentArchiveYearData.badge
													})]
												}),
												/* @__PURE__ */ jsx("h3", {
													className: "text-xl sm:text-2xl font-black text-slate-900 tracking-tight m-0",
													children: currentArchiveYearData.cardHeading
												}),
												/* @__PURE__ */ jsx("p", {
													className: "text-xs sm:text-sm text-slate-600 leading-relaxed m-0",
													children: currentArchiveYearData.summary
												}),
												/* @__PURE__ */ jsx("div", {
													className: "grid grid-cols-3 border-y border-purple-200/60 py-3 gap-3",
													children: (currentArchiveYearData.stats || []).map((st, idx) => /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("div", {
														className: "text-sm sm:text-base font-black text-[#280063]",
														children: st.value
													}), /* @__PURE__ */ jsx("div", {
														className: "text-xs font-bold text-slate-500 mt-0.5",
														children: st.label
													})] }, idx))
												}),
												/* @__PURE__ */ jsx("ul", {
													className: "space-y-1.5 text-xs sm:text-sm text-slate-700 list-none p-0 m-0",
													children: (currentArchiveYearData.highlights || []).map((hl, idx) => /* @__PURE__ */ jsxs("li", {
														className: "flex items-start gap-2",
														children: [/* @__PURE__ */ jsx(CheckCircle2, { className: "w-4 h-4 text-emerald-600 shrink-0 mt-0.5" }), /* @__PURE__ */ jsx("span", { children: hl })]
													}, idx))
												}),
												/* @__PURE__ */ jsx("div", {
													className: "pt-1",
													children: /* @__PURE__ */ jsxs("button", {
														type: "button",
														onClick: () => setActiveExploreModal(currentArchiveYearData),
														className: "inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#280063] hover:bg-[#280063] text-white font-semibold text-sm transition-colors cursor-pointer",
														children: [/* @__PURE__ */ jsx("span", { children: currentArchiveYearData.exploreLabel }), /* @__PURE__ */ jsx(ArrowRight, { className: "w-3.5 h-3.5" })]
													})
												})
											]
										})]
									})]
								})
							]
						})
					}),
					/* @__PURE__ */ jsx(PerformanceComparisonChart, {
						chart: exam?.performanceChart,
						examType: "jee-main"
					}),
					/* @__PURE__ */ jsx(PcpFaqSection, {
						items: exam?.faqs || null,
						categories: exam?.faqCategories || null,
						bgClass: "bg-white",
						title: /* @__PURE__ */ jsxs(Fragment, { children: [
							"JEE Main Results —",
							" ",
							/* @__PURE__ */ jsx("span", {
								className: "text-[#280063] underline decoration-[#280063]/40 decoration-4 underline-offset-4",
								children: "Frequently Asked Questions"
							})
						] }),
						subtitle: "Everything students and parents need to know about PCP Sikar’s JEE Main selections, top percentiles, CBT lab preparation, and result verification."
					}),
					otherFolders.length > 0 && /* @__PURE__ */ jsx("section", {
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
								className: "grid grid-cols-1 md:grid-cols-2 gap-5",
								children: otherFolders.map((of) => /* @__PURE__ */ jsxs(Link, {
									href: `${basePath}${of.url}`,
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
					}),
					/* @__PURE__ */ jsx("section", {
						id: "explore-jee-courses",
						className: "py-12 sm:py-16 bg-[#f8fafc] border-t border-purple-100/70",
						children: /* @__PURE__ */ jsx("div", {
							className: "max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8",
							children: /* @__PURE__ */ jsxs("div", {
								className: "rounded-3xl bg-gradient-to-br from-[#280063] via-[#280063] to-[#280063] p-8 sm:p-12 text-white relative overflow-hidden shadow-xl",
								children: [
									/* @__PURE__ */ jsx("div", { className: "pointer-events-none absolute -top-24 -right-20 w-80 h-80 rounded-full bg-[#280063]/30 blur-3xl" }),
									/* @__PURE__ */ jsx("div", { className: "pointer-events-none absolute -bottom-24 -left-16 w-72 h-72 rounded-full bg-[#FFCC00]/15 blur-3xl" }),
									/* @__PURE__ */ jsxs("div", {
										className: "relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6",
										children: [/* @__PURE__ */ jsxs("div", {
											className: "max-w-2xl space-y-2.5",
											children: [
												/* @__PURE__ */ jsx("span", {
													className: "inline-flex items-center px-3 py-1 rounded-full bg-white/10 border border-white/15 text-[#FFCC00] text-xs font-black uppercase tracking-wider",
													children: "Admissions Open 2026–27"
												}),
												/* @__PURE__ */ jsx("h2", {
													className: "text-2xl sm:text-3xl lg:text-4xl font-black text-white tracking-tight leading-tight m-0",
													children: "Explore JEE Courses at PCP Sikar"
												}),
												/* @__PURE__ */ jsx("p", {
													className: "text-xs sm:text-sm text-purple-100/90 leading-relaxed m-0",
													children: "Join Class XI–XII Integrated Foundation, Target Dropper, or Super-50 residential batches with 500+ NTA CBT labs and 12-hour daily IITian faculty doubt counters."
												})
											]
										}), /* @__PURE__ */ jsxs("div", {
											className: "flex flex-wrap items-center gap-3 shrink-0",
											children: [/* @__PURE__ */ jsxs(Link, {
												href: `${basePath}/courses/iit-jee`,
												className: "inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#FFCC00] hover:bg-amber-300 text-slate-950 font-black text-xs sm:text-sm transition-colors no-underline shadow-sm",
												children: [/* @__PURE__ */ jsx("span", { children: "Explore IIT-JEE Courses" }), /* @__PURE__ */ jsx(ArrowRight, { className: "w-4 h-4" })]
											}), /* @__PURE__ */ jsx(Link, {
												href: `${basePath}/contact`,
												className: "inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 text-white border border-white/20 font-bold text-xs sm:text-sm transition-colors no-underline",
												children: /* @__PURE__ */ jsx("span", { children: "Book Campus Counseling" })
											})]
										})]
									})
								]
							})
						})
					})
				]
			}),
			/* @__PURE__ */ jsx(BlogFooter, {}),
			/* @__PURE__ */ jsx(TopperStoryModal, {
				ranker: activeRankerModal,
				onClose: () => setActiveRankerModal(null)
			}),
			/* @__PURE__ */ jsx(ExploreSessionModal, {
				session: activeExploreModal,
				onClose: () => setActiveExploreModal(null),
				onZoom: setLightboxBanner,
				onSelectRanker: setActiveRankerModal
			}),
			/* @__PURE__ */ jsx(ImageLightboxModal, {
				banner: lightboxBanner,
				onClose: () => setLightboxBanner(null)
			})
		]
	});
}
//#endregion
export { DEFAULT_TOPPERS, JeeMain as default };
