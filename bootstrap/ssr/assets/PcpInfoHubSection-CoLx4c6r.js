import { Link } from "@inertiajs/react";
import { jsx, jsxs } from "react/jsx-runtime";
import "react";
import { ArrowRight, Calculator, Check, FlaskConical, Microscope, Sparkles, Trophy, Zap } from "lucide-react";
//#region resources/js/Pages/HomeComponents/PcpInfoHubSection.jsx
var EXAMS = [
	{
		id: "neet",
		category: "Medical",
		title: "NEET-UG Medical",
		subtitle: "Targeted MBBS & BDS prep with complete NCERT line-by-line mastery and weekly OMR tests.",
		badge: "AIR 1 Track",
		features: ["12-Hr Live Faculty Doubt Desks", "Weekly AIIMS-Pattern OMR Tests"],
		targetGoal: "Target: Top GMCs / AIIMS",
		icon: Microscope,
		iconBg: "bg-purple-50 text-[#280063] border-purple-200",
		tagBg: "bg-purple-50 text-[#280063] border-purple-200",
		btnBg: "bg-[#280063] hover:bg-[#280063] text-white",
		ctaLink: "/courses"
	},
	{
		id: "jee_main",
		category: "Engineering",
		title: "JEE Main (NITs)",
		subtitle: "Comprehensive prep for premier NITs with high-frequency CBT computer lab simulations.",
		badge: "99.9%ile Track",
		features: ["NTA-Style CBT Computer Labs", "Daily Practice Problem Sheets"],
		targetGoal: "Target: Top NITs & IIITs",
		icon: Calculator,
		iconBg: "bg-amber-50 text-amber-800 border-amber-200",
		tagBg: "bg-amber-50 text-amber-900 border-amber-200",
		btnBg: "bg-[#FFCC00] hover:bg-[#FFCC00] text-[#280063] font-bold",
		ctaLink: "/courses"
	},
	{
		id: "jee_adv",
		category: "Elite IITs",
		title: "JEE Advanced",
		subtitle: "Specialized Super-50 batch mentored directly by senior IITian faculty for top 500 ranks.",
		badge: "Super-50 Batch",
		features: ["Direct Senior IITian Mentors", "Multi-Concept Problem Sets"],
		targetGoal: "Target: Top 500 IIT Ranks",
		icon: FlaskConical,
		iconBg: "bg-purple-50 text-[#280063] border-purple-200",
		tagBg: "bg-purple-50 text-[#280063] border-purple-200",
		btnBg: "bg-[#280063] hover:bg-[#280063] text-white",
		ctaLink: "/courses"
	},
	{
		id: "foundation",
		category: "Foundation",
		title: "Pre-Foundation",
		subtitle: "Classes 5th to 10th foundation for IJSO, NTSE, PRMO, and early STEM competitive excellence.",
		badge: "Classes 5-10",
		features: ["Olympiad & NTSE Mastery", "Advanced Mental Ability & Math"],
		targetGoal: "Target: Early STEM Excellence",
		icon: Trophy,
		iconBg: "bg-amber-50 text-amber-800 border-amber-200",
		tagBg: "bg-amber-50 text-amber-900 border-amber-200",
		btnBg: "bg-[#FFCC00] hover:bg-[#FFCC00] text-[#280063] font-bold",
		ctaLink: "/courses"
	}
];
function PcpInfoHubSection() {
	return /* @__PURE__ */ jsxs("section", {
		id: "info-hub",
		className: "py-6 sm:py-7 lg:py-8 bg-gradient-to-br from-[#1f043b] via-[#280063] to-[#150228] text-white select-none overflow-visible relative",
		children: [
			/* @__PURE__ */ jsx("div", { className: "absolute top-0 right-1/4 w-[500px] h-[250px] bg-purple-500/15 rounded-full blur-3xl pointer-events-none" }),
			/* @__PURE__ */ jsx("div", { className: "absolute bottom-0 left-10 w-[400px] h-[200px] bg-amber-500/10 rounded-full blur-3xl pointer-events-none" }),
			/* @__PURE__ */ jsx("div", {
				className: "max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10",
				children: /* @__PURE__ */ jsxs("div", {
					className: "grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-5 items-center",
					children: [/* @__PURE__ */ jsxs("div", {
						className: "lg:col-span-3 flex flex-col justify-center",
						children: [
							/* @__PURE__ */ jsx("div", {
								className: "mb-1.5",
								children: /* @__PURE__ */ jsxs("span", {
									className: "inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/10 text-amber-300 text-xs sm:text-xs font-bold tracking-wider uppercase border border-white/20",
									children: [/* @__PURE__ */ jsx(Sparkles, { className: "w-3 h-3 text-amber-300" }), /* @__PURE__ */ jsx("span", { children: "National Entrance Blueprint" })]
								})
							}),
							/* @__PURE__ */ jsxs("h2", {
								className: "text-xl sm:text-2xl lg:text-[23px] xl:text-[25px] font-black text-white tracking-tight leading-[1.18]",
								children: [
									"Everything You Need to Know About",
									" ",
									/* @__PURE__ */ jsx("span", {
										className: "text-[#FFCC00]",
										children: "JEE & NEET"
									})
								]
							}),
							/* @__PURE__ */ jsx("p", {
								className: "text-xs text-[#E0DCFF] font-normal leading-relaxed mt-1.5 line-clamp-3",
								children: "A single-glance blueprint of India’s competitive exams: total clarity, strategic preparation, and PCP’s proven selection tracks."
							})
						]
					}), /* @__PURE__ */ jsx("div", {
						className: "lg:col-span-9 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-3.5",
						children: EXAMS.map((exam) => {
							const Icon = exam.icon;
							return /* @__PURE__ */ jsx("div", {
								className: "rounded-xl sm:rounded-2xl bg-white text-slate-900 border border-slate-100 shadow-[0_8px_20px_-4px_rgba(0,0,0,0.25)] hover:shadow-2xl hover:-translate-y-1.5 hover:border-purple-200 transition-all duration-300 flex flex-col justify-between overflow-hidden group",
								children: /* @__PURE__ */ jsxs("div", {
									className: "p-3 sm:p-3.5 flex-1 flex flex-col justify-between",
									children: [/* @__PURE__ */ jsxs("div", { children: [
										/* @__PURE__ */ jsxs("div", {
											className: "flex items-center justify-between gap-1.5 mb-1.5",
											children: [/* @__PURE__ */ jsxs("div", {
												className: "flex items-center gap-1.5 min-w-0",
												children: [/* @__PURE__ */ jsx("div", {
													className: `w-6 h-6 sm:w-7 sm:h-7 rounded-lg flex items-center justify-center shrink-0 border ${exam.iconBg}`,
													children: /* @__PURE__ */ jsx(Icon, { className: "w-3.5 h-3.5" })
												}), /* @__PURE__ */ jsx("span", {
													className: `text-xs sm:text-xs font-bold uppercase tracking-wider px-2 py-0.5 rounded-md border truncate ${exam.tagBg}`,
													children: exam.category
												})]
											}), /* @__PURE__ */ jsx("span", {
												className: "text-xs sm:text-xs font-bold text-slate-700 bg-slate-100 group-hover:bg-purple-100 group-hover:text-purple-900 px-1.5 py-0.5 rounded-md border border-slate-200/80 transition-colors shrink-0",
												children: exam.badge
											})]
										}),
										/* @__PURE__ */ jsx("h3", {
											className: "text-xs sm:text-[13.5px] xl:text-[14.5px] font-bold text-slate-900 tracking-tight leading-snug group-hover:text-[#280063] transition-colors mt-1 line-clamp-1",
											children: exam.title
										}),
										/* @__PURE__ */ jsx("p", {
											className: "text-xs sm:text-xs text-slate-600 font-normal leading-relaxed mt-1 line-clamp-2",
											children: exam.subtitle
										}),
										/* @__PURE__ */ jsx("div", {
											className: "mt-2.5 pt-2 border-t border-slate-100 flex flex-col gap-1",
											children: exam.features.map((feat, fIdx) => /* @__PURE__ */ jsxs("div", {
												className: "flex items-center gap-1.5 text-xs sm:text-xs text-slate-600 font-medium",
												children: [/* @__PURE__ */ jsx(Check, { className: "w-3 h-3 text-emerald-600 shrink-0" }), /* @__PURE__ */ jsx("span", {
													className: "truncate",
													children: feat
												})]
											}, fIdx))
										}),
										/* @__PURE__ */ jsxs("div", {
											className: "mt-2 flex items-center justify-between text-xs sm:text-xs text-purple-800 font-semibold bg-purple-50 group-hover:bg-purple-100/80 px-2 py-1 rounded-md transition-colors",
											children: [/* @__PURE__ */ jsxs("span", {
												className: "flex items-center gap-1 truncate",
												children: [/* @__PURE__ */ jsx(Zap, { className: "w-2.5 h-2.5 text-amber-500 shrink-0" }), /* @__PURE__ */ jsx("span", {
													className: "truncate",
													children: exam.targetGoal
												})]
											}), /* @__PURE__ */ jsx("span", {
												className: "text-emerald-700 font-bold shrink-0 text-xs ml-1",
												children: "Open"
											})]
										})
									] }), /* @__PURE__ */ jsxs("div", {
										className: "pt-2 mt-2.5 border-t border-slate-100 flex items-center justify-between gap-1",
										children: [/* @__PURE__ */ jsx("span", {
											className: "text-xs sm:text-xs font-medium text-slate-500 shrink-0",
											children: "Session 2026-27"
										}), /* @__PURE__ */ jsxs(Link, {
											href: exam.ctaLink,
											className: `inline-flex items-center justify-center gap-1 px-2.5 py-1 rounded-lg text-xs sm:text-xs font-bold transition-all duration-200 shadow-xs group-hover:shadow-md ${exam.btnBg}`,
											children: [/* @__PURE__ */ jsx("span", { children: "View Batch" }), /* @__PURE__ */ jsx(ArrowRight, { className: "w-3 h-3 group-hover:translate-x-0.5 transition-transform" })]
										})]
									})]
								})
							}, exam.id);
						})
					})]
				})
			})
		]
	});
}
//#endregion
export { PcpInfoHubSection as default };
