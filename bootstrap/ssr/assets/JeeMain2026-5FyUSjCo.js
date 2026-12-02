import { t as SeoMeta } from "./SeoMeta-DZtUMvKs.js";
import { n as GlobalNavbar } from "./GlobalNavbar-_XrXg-g1.js";
import { t as BlogFooter } from "./BlogFooter-Dl-hSht2.js";
import { ImageLightboxModal, TopperStoryModal } from "./ResultComponents-Mub8HS7G.js";
import { Link } from "@inertiajs/react";
import { jsx, jsxs } from "react/jsx-runtime";
import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Award, CheckCircle2, ChevronLeft, ChevronRight, Quote, Sparkles, TrendingUp } from "lucide-react";
//#region resources/js/Pages/Results/JeeMain2026.jsx
var FEATURED_2026_TOPPERS = [
	{
		name: "Navdeep Mann",
		rank: "99.9768 %tile",
		tag: "Sikar Topper • With XII",
		college: "IIT Delhi",
		year: "2026",
		image: "/uploads/pcp/jee_main_toppers/navdeep.png",
		quote: "Consistent resident IITian mentorship and full-length CBT labs turned Class XII preparation into Sikar’s highest 99.9768 percentile."
	},
	{
		name: "Vikas Dhakharwal",
		rank: "99.9519 %tile",
		tag: "With XII • Super-50",
		college: "IIT Kanpur Qualified",
		year: "2026",
		image: "/uploads/pcp/jee_main_toppers/vikas.png",
		quote: "Weekly Sunday mock audits and error notebooks eliminated calculation traps across Session-1 and Session-2."
	},
	{
		name: "Nikhil",
		rank: "99.9478 %tile",
		tag: "With XII • Classroom",
		college: "Premier NIT / IIT",
		year: "2026",
		image: "/uploads/pcp/jee_main_toppers/nikhil.png",
		quote: "Supervised evening study hours and immediate concept resolution helped maintain accuracy above 99.9 percentile."
	},
	{
		name: "Braj Kishor Meena",
		rank: "99.9451 %tile",
		tag: "With XII • Classroom",
		college: "IIT Roorkee Qualified",
		year: "2026",
		image: "/uploads/pcp/jee_main_toppers/braj.png",
		quote: "Early syllabus completion before January Session-1 gave four full months for multi-cycle NTA revision tests."
	}
];
var COMPACT_99_CLUB_2026 = [
	{
		name: "Harshvardhan Shekhawat",
		percentile: "99.9184 %tile",
		bracket: "99.9+",
		batch: "With XII • A1",
		city: "Sikar"
	},
	{
		name: "Aman Choudhary",
		percentile: "99.8912 %tile",
		bracket: "99.5+",
		batch: "Target Batch",
		city: "Jhunjhunu"
	},
	{
		name: "Priyanshu Verma",
		percentile: "99.8640 %tile",
		bracket: "99.5+",
		batch: "With XII • A1",
		city: "Churu"
	},
	{
		name: "Rishabh Pareek",
		percentile: "99.8125 %tile",
		bracket: "99.5+",
		batch: "Super-50",
		city: "Sikar"
	},
	{
		name: "Ankit Saran",
		percentile: "99.7840 %tile",
		bracket: "99.5+",
		batch: "Target Batch",
		city: "Nagaur"
	},
	{
		name: "Kunal Rathore",
		percentile: "99.7410 %tile",
		bracket: "99.5+",
		batch: "With XII • A2",
		city: "Jaipur"
	},
	{
		name: "Devansh Sharma",
		percentile: "99.6920 %tile",
		bracket: "99.5+",
		batch: "Super-50",
		city: "Alwar"
	},
	{
		name: "Yashwant Jakhar",
		percentile: "99.6350 %tile",
		bracket: "99.5+",
		batch: "With XII • A1",
		city: "Sikar"
	},
	{
		name: "Piyush Kumawat",
		percentile: "99.5480 %tile",
		bracket: "99.5+",
		batch: "Target Batch",
		city: "Sikar"
	},
	{
		name: "Tushar Agarwal",
		percentile: "99.4120 %tile",
		bracket: "99.0+",
		batch: "With XII • A2",
		city: "Bikaner"
	},
	{
		name: "Aditya Poonia",
		percentile: "99.2890 %tile",
		bracket: "99.0+",
		batch: "Target Batch",
		city: "Churu"
	},
	{
		name: "Rohan Saini",
		percentile: "99.1640 %tile",
		bracket: "99.0+",
		batch: "With XII • A3",
		city: "Sikar"
	}
];
function JeeMain2026({ year2026, meta }) {
	const basePath = typeof window !== "undefined" && window.BASE_PATH ? window.BASE_PATH : "";
	const slides = year2026?.slides || [
		{
			image: "/uploads/pcp/JeeMain2026.webp",
			caption: "Session-1 Result 2026: Navdeep Mann (99.9768 %tile) & 6 of Top 11 Sikar Toppers"
		},
		{
			image: "/uploads/pcp/JeeSlide-2026.jpg",
			caption: "PCP Sikar High-Percentile & Advanced Cohort Toppers Showcase"
		},
		{
			image: "/uploads/pcp/JeeAdv-2026.webp",
			caption: "2026 Classroom Champions Converting Into Premier IIT Campuses"
		}
	];
	const [activeSlide, setActiveSlide] = useState(0);
	const [bracketFilter, setBracketFilter] = useState("All");
	const [activeRankerModal, setActiveRankerModal] = useState(null);
	const [lightboxBanner, setLightboxBanner] = useState(null);
	useEffect(() => {
		const timer = setInterval(() => {
			setActiveSlide((prev) => (prev + 1) % slides.length);
		}, 4500);
		return () => clearInterval(timer);
	}, [slides.length]);
	const filtered99Club = bracketFilter === "All" ? COMPACT_99_CLUB_2026 : COMPACT_99_CLUB_2026.filter((s) => s.bracket === bracketFilter);
	const currentSlide = slides[activeSlide] || slides[0];
	return /* @__PURE__ */ jsxs("div", {
		className: "bg-white min-h-screen text-slate-900 font-sans flex flex-col selection:bg-purple-800 selection:text-white",
		children: [
			/* @__PURE__ */ jsx(SeoMeta, { meta }),
			/* @__PURE__ */ jsx(GlobalNavbar, {}),
			/* @__PURE__ */ jsxs("main", {
				className: "flex-grow",
				children: [
					/* @__PURE__ */ jsx("section", {
						id: "jee-2026-hero",
						style: {
							backgroundColor: "#ffffff",
							backgroundImage: "radial-gradient(ellipse 70% 72% at 80% 30%, rgba(124, 58, 237, 0.13) 0%, rgba(167, 139, 250, 0.06) 48%, rgba(255, 255, 255, 0) 80%), linear-gradient(180deg, #ffffff 0%, #E0DCFF 75%, #ffffff 100%)"
						},
						className: "relative pt-6 pb-10 lg:pt-10 lg:pb-14 border-b border-purple-100/80 overflow-hidden",
						children: /* @__PURE__ */ jsxs("div", {
							className: "max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10",
							children: [/* @__PURE__ */ jsx("div", {
								className: "mb-4",
								children: /* @__PURE__ */ jsxs(Link, {
									href: `${basePath}/results/jee-main`,
									className: "inline-flex items-center gap-1.5 text-xs font-bold text-[#280063] hover:underline no-underline",
									children: [/* @__PURE__ */ jsx(ArrowLeft, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ jsx("span", { children: "Back to JEE Main Yearwise Results" })]
								})
							}), /* @__PURE__ */ jsxs("div", {
								className: "grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center",
								children: [/* @__PURE__ */ jsxs("div", {
									className: "lg:col-span-6 space-y-5",
									children: [
										/* @__PURE__ */ jsxs("div", {
											className: "inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-purple-50 border border-purple-200/80 text-[#280063] text-xs font-black uppercase tracking-wider",
											children: [/* @__PURE__ */ jsx(Sparkles, { className: "w-3.5 h-3.5 text-amber-500" }), /* @__PURE__ */ jsx("span", { children: "Verified 2026 Classroom Record" })]
										}),
										/* @__PURE__ */ jsxs("h1", {
											className: "text-3xl sm:text-4xl lg:text-[46px] font-black text-slate-900 tracking-tight leading-[1.1] m-0",
											children: [
												"PCP Sikar",
												" ",
												/* @__PURE__ */ jsx("span", {
													className: "text-[#280063] underline decoration-[#280063]/30 underline-offset-8",
													children: "JEE Mains Result 2026"
												})
											]
										}),
										/* @__PURE__ */ jsxs("p", {
											className: "text-sm sm:text-[15px] text-slate-600 leading-relaxed max-w-xl m-0",
											children: [
												"PCP Sikar delivered a landmark performance in NTA JEE Main 2026 with ",
												/* @__PURE__ */ jsx("strong", { children: "500+ engineering selections" }),
												", ",
												/* @__PURE__ */ jsx("strong", { children: "75+ scholars scoring above 99 percentile" }),
												", and Sikar Coaching Topper ",
												/* @__PURE__ */ jsx("strong", { children: "Navdeep Mann achieving 99.9768 percentile" }),
												" directly alongside Class XII boards."
											]
										}),
										/* @__PURE__ */ jsxs("div", {
											className: "flex flex-wrap items-center gap-3 pt-1",
											children: [/* @__PURE__ */ jsxs("a", {
												href: "#toppers-2026",
												className: "inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#280063] hover:bg-[#280063] text-white font-bold text-xs sm:text-sm transition-colors no-underline shadow-sm",
												children: [/* @__PURE__ */ jsx("span", { children: "Meet 2026 Toppers" }), /* @__PURE__ */ jsx(ArrowUpRight, { className: "w-4 h-4 text-[#FFCC00]" })]
											}), /* @__PURE__ */ jsxs("a", {
												href: "#session-performance",
												className: "inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white hover:bg-[#E0DCFF] text-[#280063] border border-purple-200 font-bold text-xs sm:text-sm transition-colors no-underline",
												children: [/* @__PURE__ */ jsx("span", { children: "Jan vs April Sessions" }), /* @__PURE__ */ jsx(ArrowRight, { className: "w-4 h-4" })]
											})]
										})
									]
								}), /* @__PURE__ */ jsx("div", {
									className: "lg:col-span-6",
									children: /* @__PURE__ */ jsxs("div", {
										className: "rounded-3xl bg-[#E0DCFF] border border-purple-200/80 p-3.5 sm:p-4 shadow-[0_24px_56px_-16px_rgba(46,8,84,0.20)] space-y-3",
										children: [/* @__PURE__ */ jsxs("div", {
											className: "relative rounded-2xl overflow-hidden bg-white aspect-[16/9]",
											children: [
												/* @__PURE__ */ jsx("img", {
													src: currentSlide.image,
													alt: currentSlide.caption,
													className: "w-full h-full object-cover transition-transform duration-500"
												}),
												/* @__PURE__ */ jsx("button", {
													type: "button",
													onClick: () => setActiveSlide((i) => (i - 1 + slides.length) % slides.length),
													"aria-label": "Previous slide",
													className: "absolute left-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/90 hover:bg-[#280063] hover:text-white text-[#280063] flex items-center justify-center transition-colors cursor-pointer shadow-sm",
													children: /* @__PURE__ */ jsx(ChevronLeft, { className: "w-4 h-4" })
												}),
												/* @__PURE__ */ jsx("button", {
													type: "button",
													onClick: () => setActiveSlide((i) => (i + 1) % slides.length),
													"aria-label": "Next slide",
													className: "absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/90 hover:bg-[#280063] hover:text-white text-[#280063] flex items-center justify-center transition-colors cursor-pointer shadow-sm",
													children: /* @__PURE__ */ jsx(ChevronRight, { className: "w-4 h-4" })
												})
											]
										}), /* @__PURE__ */ jsx("div", {
											className: "flex items-center justify-center gap-1.5",
											children: slides.map((_, idx) => /* @__PURE__ */ jsx("button", {
												type: "button",
												onClick: () => setActiveSlide(idx),
												"aria-label": `Slide ${idx + 1}`,
												className: `h-1.5 rounded-full transition-all cursor-pointer ${idx === activeSlide ? "w-5 bg-[#280063]" : "w-1.5 bg-purple-200"}`
											}, idx))
										})]
									})
								})]
							})]
						})
					}),
					/* @__PURE__ */ jsx("section", {
						id: "result-highlights",
						className: "py-12 sm:py-16 bg-[#f8fafc] border-b border-purple-100/80",
						children: /* @__PURE__ */ jsxs("div", {
							className: "max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8",
							children: [/* @__PURE__ */ jsxs("div", {
								className: "flex flex-col sm:flex-row sm:items-end justify-between gap-4",
								children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("div", {
									className: "text-xs font-black uppercase tracking-wider text-[#280063]",
									children: "2026 Scorecard"
								}), /* @__PURE__ */ jsxs("h2", {
									className: "text-2xl sm:text-3xl lg:text-4xl font-black text-slate-900 tracking-tight m-0 mt-1",
									children: ["Result ", /* @__PURE__ */ jsx("span", {
										className: "text-[#280063]",
										children: "Highlights"
									})]
								})] }), /* @__PURE__ */ jsxs("span", {
									className: "inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-purple-200/70 text-xs font-bold text-[#280063]",
									children: [/* @__PURE__ */ jsx(Award, { className: "w-3.5 h-3.5 text-amber-500" }), /* @__PURE__ */ jsx("span", { children: "6 of Sikar’s Top 11 Toppers" })]
								})]
							}), /* @__PURE__ */ jsxs("div", {
								className: "grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch",
								children: [/* @__PURE__ */ jsxs("div", {
									className: "lg:col-span-6 grid grid-cols-1 sm:grid-cols-3 gap-4",
									children: [
										/* @__PURE__ */ jsxs("div", {
											className: "rounded-3xl bg-white border-2 border-[#280063] p-6 flex flex-col justify-between shadow-sm",
											children: [/* @__PURE__ */ jsx("span", {
												className: "text-xs font-black uppercase tracking-wider text-[#280063]",
												children: "Selections"
											}), /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("div", {
												className: "text-3xl sm:text-4xl font-black text-[#280063] tabular-nums",
												children: "500+"
											}), /* @__PURE__ */ jsx("div", {
												className: "text-xs font-bold text-slate-700 mt-1",
												children: "Total selections"
											})] })]
										}),
										/* @__PURE__ */ jsxs("div", {
											className: "rounded-3xl bg-white border border-purple-200/80 p-6 flex flex-col justify-between shadow-2xs",
											children: [/* @__PURE__ */ jsx("span", {
												className: "text-xs font-black uppercase tracking-wider text-[#280063]",
												children: "Elite Club"
											}), /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("div", {
												className: "text-3xl sm:text-4xl font-black text-[#280063] tabular-nums",
												children: "75+"
											}), /* @__PURE__ */ jsx("div", {
												className: "text-xs font-bold text-slate-700 mt-1",
												children: "99+ percentile"
											})] })]
										}),
										/* @__PURE__ */ jsxs("div", {
											className: "rounded-3xl bg-gradient-to-br from-[#280063] to-[#280063] text-white p-6 flex flex-col justify-between shadow-md",
											children: [/* @__PURE__ */ jsx("span", {
												className: "text-xs font-black uppercase tracking-wider text-[#FFCC00]",
												children: "Sikar #1"
											}), /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("div", {
												className: "text-2xl sm:text-3xl font-black text-white tabular-nums",
												children: "99.9768"
											}), /* @__PURE__ */ jsx("div", {
												className: "text-xs font-bold text-purple-100 mt-1",
												children: "Highest percentile"
											})] })]
										})
									]
								}), /* @__PURE__ */ jsxs("div", {
									className: "lg:col-span-6 rounded-3xl bg-white border border-purple-200/80 p-6 sm:p-7 flex flex-col justify-center space-y-4 shadow-2xs",
									children: [/* @__PURE__ */ jsx("h3", {
										className: "text-lg sm:text-xl font-black text-[#280063] m-0",
										children: "Key Highlights"
									}), /* @__PURE__ */ jsxs("ul", {
										className: "space-y-3 text-xs sm:text-sm text-slate-700 list-none p-0 m-0",
										children: [
											/* @__PURE__ */ jsxs("li", {
												className: "flex items-start gap-2.5",
												children: [/* @__PURE__ */ jsx(CheckCircle2, { className: "w-4 h-4 text-emerald-600 shrink-0 mt-0.5" }), /* @__PURE__ */ jsxs("span", { children: [/* @__PURE__ */ jsx("strong", { children: "Navdeep Mann – 99.9768 percentile" }), " (Sikar Coaching Topper alongside Class XII board exams)."] })]
											}),
											/* @__PURE__ */ jsxs("li", {
												className: "flex items-start gap-2.5",
												children: [/* @__PURE__ */ jsx(CheckCircle2, { className: "w-4 h-4 text-emerald-600 shrink-0 mt-0.5" }), /* @__PURE__ */ jsxs("span", { children: [/* @__PURE__ */ jsx("strong", { children: "75+ students scoring above 99 percentile" }), " across verified regular classroom brackets."] })]
											}),
											/* @__PURE__ */ jsxs("li", {
												className: "flex items-start gap-2.5",
												children: [/* @__PURE__ */ jsx(CheckCircle2, { className: "w-4 h-4 text-emerald-600 shrink-0 mt-0.5" }), /* @__PURE__ */ jsxs("span", { children: [/* @__PURE__ */ jsx("strong", { children: "Strong performance across different percentile brackets" }), " (99.9+, 99.5+, and 99.0+ cohorts)."] })]
											})
										]
									})]
								})]
							})]
						})
					}),
					/* @__PURE__ */ jsx("section", {
						id: "toppers-2026",
						className: "py-14 sm:py-20 bg-white scroll-mt-16",
						children: /* @__PURE__ */ jsxs("div", {
							className: "max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10",
							children: [/* @__PURE__ */ jsxs("div", {
								className: "max-w-2xl space-y-2",
								children: [
									/* @__PURE__ */ jsx("span", {
										className: "inline-flex items-center px-3 py-1 rounded-full bg-[#E0DCFF] text-[#280063] text-xs font-black uppercase tracking-wider",
										children: "Featured 2026 Champions"
									}),
									/* @__PURE__ */ jsxs("h2", {
										className: "text-2xl sm:text-3xl lg:text-4xl font-black text-slate-900 tracking-tight m-0",
										children: ["PCP Sikar JEE Mains ", /* @__PURE__ */ jsx("span", {
											className: "text-[#280063]",
											children: "2026 Toppers"
										})]
									}),
									/* @__PURE__ */ jsx("p", {
										className: "text-xs sm:text-sm text-slate-600 m-0",
										children: "Meet our top classroom rankers leading Sikar district in JEE Main 2026. Click any topper card to read their preparation strategy."
									})
								]
							}), /* @__PURE__ */ jsx("div", {
								className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6",
								children: FEATURED_2026_TOPPERS.map((topper) => /* @__PURE__ */ jsxs("button", {
									type: "button",
									onClick: () => setActiveRankerModal({
										...topper,
										examLabel: topper.tag,
										score: topper.rank
									}),
									className: "group rounded-3xl bg-[#E0DCFF] border border-purple-200/80 hover:border-[#280063] overflow-hidden text-left transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_22px_48px_-14px_rgba(46,8,84,0.22)] cursor-pointer p-0 flex flex-col justify-between",
									children: [/* @__PURE__ */ jsxs("div", {
										className: "relative aspect-[4/3] bg-gradient-to-b from-[#280063] to-[#280063] overflow-hidden",
										children: [/* @__PURE__ */ jsx("img", {
											src: topper.image,
											alt: `${topper.name} — ${topper.rank}`,
											className: "w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
										}), /* @__PURE__ */ jsx("div", {
											className: "absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[#FFCC00] text-slate-950 text-xs font-black shadow-sm",
											children: topper.rank
										})]
									}), /* @__PURE__ */ jsxs("div", {
										className: "p-5 space-y-2",
										children: [
											/* @__PURE__ */ jsx("div", {
												className: "text-xs font-bold text-[#280063] uppercase tracking-wider",
												children: topper.tag
											}),
											/* @__PURE__ */ jsx("h3", {
												className: "text-lg font-black text-slate-900 m-0 group-hover:text-[#280063] transition-colors",
												children: topper.name
											}),
											/* @__PURE__ */ jsxs("div", {
												className: "flex items-center justify-between pt-2 border-t border-purple-100 text-xs font-bold text-slate-600",
												children: [/* @__PURE__ */ jsx("span", { children: topper.college }), /* @__PURE__ */ jsxs("span", {
													className: "inline-flex items-center gap-1 text-[#280063]",
													children: [/* @__PURE__ */ jsx("span", { children: "Story" }), /* @__PURE__ */ jsx(ArrowUpRight, { className: "w-3.5 h-3.5" })]
												})]
											})
										]
									})]
								}, topper.name))
							})]
						})
					}),
					/* @__PURE__ */ jsx("section", {
						id: "above-99-club",
						className: "py-14 sm:py-20 bg-[#E0DCFF] border-y border-purple-200/60",
						children: /* @__PURE__ */ jsxs("div", {
							className: "max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8",
							children: [/* @__PURE__ */ jsxs("div", {
								className: "flex flex-col lg:flex-row lg:items-end justify-between gap-4",
								children: [/* @__PURE__ */ jsxs("div", {
									className: "max-w-2xl space-y-2",
									children: [/* @__PURE__ */ jsxs("h2", {
										className: "text-2xl sm:text-3xl lg:text-4xl font-black text-slate-900 tracking-tight m-0",
										children: [
											"Students of PCP Sikar Score Above",
											" ",
											/* @__PURE__ */ jsx("span", {
												className: "text-[#280063]",
												children: "99%tile in JEE Mains 2026"
											})
										]
									}), /* @__PURE__ */ jsx("p", {
										className: "text-xs sm:text-sm text-slate-600 m-0",
										children: "Beyond our top four rankers featured above, 75+ classroom scholars crossed the 99 percentile benchmark—here is a consolidated snapshot across percentile brackets."
									})]
								}), /* @__PURE__ */ jsx("div", {
									className: "flex flex-wrap items-center gap-2",
									children: [
										"All",
										"99.9+",
										"99.5+",
										"99.0+"
									].map((brk) => /* @__PURE__ */ jsx("button", {
										type: "button",
										onClick: () => setBracketFilter(brk),
										className: `px-3.5 py-1.5 rounded-full text-xs font-bold transition-colors cursor-pointer ${bracketFilter === brk ? "bg-[#280063] text-white" : "bg-white text-[#280063] border border-purple-200 hover:bg-purple-50"}`,
										children: brk === "All" ? "All Brackets" : `${brk} %tile`
									}, brk))
								})]
							}), /* @__PURE__ */ jsx("div", {
								className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5",
								children: filtered99Club.map((student) => /* @__PURE__ */ jsxs("div", {
									className: "rounded-2xl bg-white border border-purple-200/70 p-4 flex items-center justify-between gap-3 shadow-2xs hover:border-[#280063]/60 transition-colors",
									children: [/* @__PURE__ */ jsxs("div", {
										className: "min-w-0",
										children: [/* @__PURE__ */ jsx("div", {
											className: "text-sm font-black text-slate-900 truncate",
											children: student.name
										}), /* @__PURE__ */ jsxs("div", {
											className: "text-xs font-semibold text-slate-500 mt-0.5",
											children: [
												student.batch,
												" • ",
												student.city
											]
										})]
									}), /* @__PURE__ */ jsx("span", {
										className: "shrink-0 px-2.5 py-1 rounded-lg bg-[#E0DCFF] border border-purple-200/80 text-xs font-black text-[#280063] tabular-nums",
										children: student.percentile
									})]
								}, student.name))
							})]
						})
					}),
					/* @__PURE__ */ jsx("section", {
						id: "session-performance",
						className: "py-14 sm:py-20 bg-white scroll-mt-16",
						children: /* @__PURE__ */ jsxs("div", {
							className: "max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10",
							children: [/* @__PURE__ */ jsxs("div", {
								className: "max-w-2xl space-y-2",
								children: [
									/* @__PURE__ */ jsxs("span", {
										className: "inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-50 text-[#280063] text-xs font-black uppercase tracking-wider",
										children: [/* @__PURE__ */ jsx(TrendingUp, { className: "w-3.5 h-3.5 text-[#280063]" }), /* @__PURE__ */ jsx("span", { children: "Dual-Attempt Analytics" })]
									}),
									/* @__PURE__ */ jsxs("h2", {
										className: "text-2xl sm:text-3xl lg:text-4xl font-black text-slate-900 tracking-tight m-0",
										children: ["JEE Main 2026 – ", /* @__PURE__ */ jsx("span", {
											className: "text-[#280063]",
											children: "Session-wise Performance"
										})]
									}),
									/* @__PURE__ */ jsx("p", {
										className: "text-xs sm:text-sm text-slate-600 m-0",
										children: "Tracking consistency from January Session-1 through April Session-2, percentile jumps, and dual-session qualifiers."
									})
								]
							}), /* @__PURE__ */ jsxs("div", {
								className: "grid grid-cols-1 lg:grid-cols-3 gap-6",
								children: [
									/* @__PURE__ */ jsxs("div", {
										className: "rounded-3xl bg-[#E0DCFF] border border-purple-200/80 p-6 sm:p-7 space-y-4",
										children: [
											/* @__PURE__ */ jsxs("div", {
												className: "flex items-center justify-between",
												children: [/* @__PURE__ */ jsx("span", {
													className: "px-3 py-1 rounded-full bg-[#280063] text-white text-xs font-black uppercase",
													children: "January Session-1"
												}), /* @__PURE__ */ jsx("span", {
													className: "text-xs font-bold text-[#280063]",
													children: "Early Peak"
												})]
											}),
											/* @__PURE__ */ jsx("h3", {
												className: "text-xl font-black text-slate-900 m-0",
												children: "99.9768 %tile & 6 of Top 11 in Sikar"
											}),
											/* @__PURE__ */ jsx("p", {
												className: "text-xs sm:text-sm text-slate-600 leading-relaxed m-0",
												children: "Early October syllabus completion allowed Class XII and Target students to peak in January itself—led by Navdeep Mann (99.9768 %tile), Vikas Dhakharwal (99.9519 %tile), and Nikhil (99.9478 %tile)."
											})
										]
									}),
									/* @__PURE__ */ jsxs("div", {
										className: "rounded-3xl bg-[#E0DCFF] border border-purple-200/80 p-6 sm:p-7 space-y-4",
										children: [
											/* @__PURE__ */ jsxs("div", {
												className: "flex items-center justify-between",
												children: [/* @__PURE__ */ jsx("span", {
													className: "px-3 py-1 rounded-full bg-[#280063] text-white text-xs font-black uppercase",
													children: "April Session-2"
												}), /* @__PURE__ */ jsx("span", {
													className: "text-xs font-bold text-emerald-700",
													children: "Score Improvement"
												})]
											}),
											/* @__PURE__ */ jsx("h3", {
												className: "text-xl font-black text-slate-900 m-0",
												children: "Percentile Jump & Final Merit Consolidation"
											}),
											/* @__PURE__ */ jsxs("p", {
												className: "text-xs sm:text-sm text-slate-600 leading-relaxed m-0",
												children: [
													"Focused post-board CBT mock sprints and Personal Error Diary audits helped students improve by ",
													/* @__PURE__ */ jsx("strong", { children: "+1.2 to +3.8 percentile points" }),
													" in April, expanding the 99+ club to 75+ and total qualifiers to 500+."
												]
											})
										]
									}),
									/* @__PURE__ */ jsxs("div", {
										className: "rounded-3xl bg-gradient-to-br from-[#280063] via-[#280063] to-[#280063] text-white p-6 sm:p-7 space-y-4 shadow-lg",
										children: [
											/* @__PURE__ */ jsx("span", {
												className: "inline-block px-3 py-1 rounded-full bg-[#FFCC00] text-slate-950 text-xs font-black uppercase",
												children: "Either or Both Sessions"
											}),
											/* @__PURE__ */ jsx("h3", {
												className: "text-xl font-black text-white m-0",
												children: "500+ Dual-Session JEE Advanced Qualifiers"
											}),
											/* @__PURE__ */ jsx("p", {
												className: "text-xs sm:text-sm text-purple-100/90 leading-relaxed m-0",
												children: "With zero mid-session teacher shuffles between January and April, over 500 classroom students qualified across either or both NTA sessions and transitioned seamlessly into JEE Advanced preparation."
											})
										]
									})
								]
							})]
						})
					}),
					/* @__PURE__ */ jsx("section", {
						id: "success-stories",
						className: "py-14 sm:py-20 bg-[#f8fafc] border-t border-purple-100",
						children: /* @__PURE__ */ jsxs("div", {
							className: "max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10",
							children: [/* @__PURE__ */ jsxs("div", {
								className: "flex flex-col sm:flex-row sm:items-end justify-between gap-4",
								children: [/* @__PURE__ */ jsxs("div", {
									className: "space-y-2",
									children: [/* @__PURE__ */ jsxs("h2", {
										className: "text-2xl sm:text-3xl lg:text-4xl font-black text-slate-900 tracking-tight m-0",
										children: [
											"Our Achievers Share Their",
											" ",
											/* @__PURE__ */ jsx("span", {
												className: "text-[#280063]",
												children: "Success Stories"
											})
										]
									}), /* @__PURE__ */ jsx("p", {
										className: "text-xs sm:text-sm text-slate-600 m-0",
										children: "Real classroom experiences from 2026 toppers on how PCP Sikar’s faculty, CBT labs, and doubt desks shaped their rank."
									})]
								}), /* @__PURE__ */ jsxs(Link, {
									href: `${basePath}/courses/iit-jee`,
									className: "shrink-0 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#280063] hover:bg-[#280063] text-white font-bold text-xs sm:text-sm transition-colors no-underline",
									children: [/* @__PURE__ */ jsx("span", { children: "Explore JEE Courses" }), /* @__PURE__ */ jsx(ArrowRight, { className: "w-4 h-4" })]
								})]
							}), /* @__PURE__ */ jsx("div", {
								className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5",
								children: FEATURED_2026_TOPPERS.map((story) => /* @__PURE__ */ jsxs("div", {
									className: "rounded-3xl bg-white border border-purple-200/75 p-6 flex flex-col justify-between gap-4 shadow-2xs",
									children: [/* @__PURE__ */ jsxs("div", {
										className: "space-y-3",
										children: [/* @__PURE__ */ jsx(Quote, { className: "w-6 h-6 text-[#280063]/40" }), /* @__PURE__ */ jsxs("p", {
											className: "text-xs sm:text-sm text-slate-700 leading-relaxed m-0",
											children: [
												"“",
												story.quote,
												"”"
											]
										})]
									}), /* @__PURE__ */ jsxs("div", {
										className: "pt-3 border-t border-purple-100 flex items-center justify-between gap-2",
										children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("div", {
											className: "text-sm font-black text-[#280063]",
											children: story.name
										}), /* @__PURE__ */ jsx("div", {
											className: "text-xs font-bold text-slate-500",
											children: story.rank
										})] }), /* @__PURE__ */ jsx("button", {
											type: "button",
											onClick: () => setActiveRankerModal({
												...story,
												examLabel: story.tag,
												score: story.rank
											}),
											className: "px-3 py-1.5 rounded-lg bg-[#E0DCFF] hover:bg-[#280063] text-[#280063] hover:text-white text-xs font-bold transition-colors cursor-pointer",
											children: "Read Story"
										})]
									})]
								}, `story-${story.name}`))
							})]
						})
					})
				]
			}),
			/* @__PURE__ */ jsx(BlogFooter, {}),
			/* @__PURE__ */ jsx(TopperStoryModal, {
				ranker: activeRankerModal,
				onClose: () => setActiveRankerModal(null)
			}),
			/* @__PURE__ */ jsx(ImageLightboxModal, {
				banner: lightboxBanner,
				onClose: () => setLightboxBanner(null)
			})
		]
	});
}
//#endregion
export { JeeMain2026 as default };
