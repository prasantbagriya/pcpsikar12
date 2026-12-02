import { Link } from "@inertiajs/react";
import { jsx, jsxs } from "react/jsx-runtime";
import "react";
import { ArrowUpRight, Sparkles } from "lucide-react";
//#region resources/js/Pages/Results/SatinRibbonShowcase.jsx
/**
* Editorial Satin Ribbon Showcase
* Inspired by React Bits Pro Hero 27 — an editorial showcase with a glossy
* Royal Purple & Gold satin ribbon headline flowing smoothly across the page.
*/
function SatinRibbonShowcase() {
	return /* @__PURE__ */ jsxs("section", {
		id: "satin-ribbon-editorial",
		className: "relative py-16 sm:py-24 bg-white overflow-hidden select-none border-t border-purple-100/70",
		children: [
			/* @__PURE__ */ jsx("style", { children: `
                @keyframes ribbonFlow {
                    0% { startOffset: 0%; }
                    100% { startOffset: -50%; }
                }
                .satin-ribbon-shadow {
                    filter: drop-shadow(0 22px 32px rgba(46, 8, 84, 0.24));
                }
            ` }),
			/* @__PURE__ */ jsx("div", {
				"aria-hidden": "true",
				className: "pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_75%_55%_at_50%_55%,rgba(91,64,207,0.06)_0%,rgba(255,193,7,0.04)_45%,transparent_75%)]"
			}),
			/* @__PURE__ */ jsx("div", {
				className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10",
				children: /* @__PURE__ */ jsxs("div", {
					className: "flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8 sm:mb-12",
					children: [/* @__PURE__ */ jsxs("div", {
						className: "max-w-2xl space-y-3",
						children: [/* @__PURE__ */ jsxs("div", {
							className: "inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-50 border border-purple-200/80 text-[#280063] text-xs font-extrabold uppercase tracking-[0.2em]",
							children: [/* @__PURE__ */ jsx(Sparkles, { className: "w-3.5 h-3.5 text-amber-500" }), /* @__PURE__ */ jsx("span", { children: "Editorial Merit Chronicle • 2009–2026" })]
						}), /* @__PURE__ */ jsxs("h2", {
							className: "text-3xl sm:text-5xl lg:text-[56px] font-black text-[#0f172a] tracking-tight leading-[1.05] m-0",
							children: [
								"Where Daily Discipline Flows Into",
								" ",
								/* @__PURE__ */ jsx("span", {
									className: "text-[#280063]",
									children: "National Ranks."
								})
							]
						})]
					}), /* @__PURE__ */ jsxs("div", {
						className: "flex flex-col sm:flex-row items-start sm:items-center gap-4 lg:pb-1",
						children: [/* @__PURE__ */ jsx("p", {
							className: "text-xs sm:text-sm text-slate-600 max-w-xs leading-relaxed m-0",
							children: "Every percentile and All-India Rank is built inside structured classrooms, 12-hour faculty doubt desks, and NCERT-first testing."
						}), /* @__PURE__ */ jsxs(Link, {
							href: "/courses",
							className: "shrink-0 inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#280063] hover:bg-[#280063] text-white text-xs sm:text-sm font-bold transition-all shadow-md shadow-purple-950/15 no-underline",
							children: [/* @__PURE__ */ jsx("span", { children: "Explore Programs" }), /* @__PURE__ */ jsx(ArrowUpRight, { className: "w-4 h-4 text-[#FFCC00]" })]
						})]
					})]
				})
			}),
			/* @__PURE__ */ jsx("div", {
				className: "relative w-full overflow-hidden py-2 sm:py-4",
				children: /* @__PURE__ */ jsxs("svg", {
					viewBox: "0 0 1440 240",
					fill: "none",
					xmlns: "http://www.w3.org/2000/svg",
					className: "w-[116%] -ml-[8%] sm:w-full sm:ml-0 h-[155px] sm:h-[220px] lg:h-[250px] satin-ribbon-shadow overflow-visible",
					preserveAspectRatio: "none",
					children: [
						/* @__PURE__ */ jsxs("defs", { children: [
							/* @__PURE__ */ jsxs("linearGradient", {
								id: "pcpSatinGradient",
								x1: "0%",
								y1: "0%",
								x2: "100%",
								y2: "0%",
								children: [
									/* @__PURE__ */ jsx("stop", {
										offset: "0%",
										stopColor: "#1e0438"
									}),
									/* @__PURE__ */ jsx("stop", {
										offset: "22%",
										stopColor: "#280063"
									}),
									/* @__PURE__ */ jsx("stop", {
										offset: "45%",
										stopColor: "#280063"
									}),
									/* @__PURE__ */ jsx("stop", {
										offset: "55%",
										stopColor: "#280063"
									}),
									/* @__PURE__ */ jsx("stop", {
										offset: "78%",
										stopColor: "#280063"
									}),
									/* @__PURE__ */ jsx("stop", {
										offset: "100%",
										stopColor: "#1e0438"
									})
								]
							}),
							/* @__PURE__ */ jsxs("linearGradient", {
								id: "pcpSatinSheen",
								x1: "0%",
								y1: "0%",
								x2: "100%",
								y2: "0%",
								children: [
									/* @__PURE__ */ jsx("stop", {
										offset: "0%",
										stopColor: "rgba(255,255,255,0)"
									}),
									/* @__PURE__ */ jsx("stop", {
										offset: "30%",
										stopColor: "rgba(255,193,7,0.55)"
									}),
									/* @__PURE__ */ jsx("stop", {
										offset: "50%",
										stopColor: "rgba(255,255,255,0.65)"
									}),
									/* @__PURE__ */ jsx("stop", {
										offset: "70%",
										stopColor: "rgba(255,193,7,0.45)"
									}),
									/* @__PURE__ */ jsx("stop", {
										offset: "100%",
										stopColor: "rgba(255,255,255,0)"
									})
								]
							}),
							/* @__PURE__ */ jsx("path", {
								id: "satinRibbonPath",
								d: "M -120,155 C 210,35 480,225 780,115 C 1060,12 1280,195 1580,82"
							})
						] }),
						/* @__PURE__ */ jsx("use", {
							href: "#satinRibbonPath",
							stroke: "url(#pcpSatinGradient)",
							strokeWidth: "62",
							strokeLinecap: "round"
						}),
						/* @__PURE__ */ jsx("use", {
							href: "#satinRibbonPath",
							stroke: "url(#pcpSatinSheen)",
							strokeWidth: "62",
							strokeLinecap: "round",
							opacity: "0.32"
						}),
						/* @__PURE__ */ jsx("use", {
							href: "#satinRibbonPath",
							stroke: "#FFCC00",
							strokeWidth: "2",
							strokeOpacity: "0.45",
							transform: "translate(0, -28)"
						}),
						/* @__PURE__ */ jsx("use", {
							href: "#satinRibbonPath",
							stroke: "#FFCC00",
							strokeWidth: "2",
							strokeOpacity: "0.35",
							transform: "translate(0, 28)"
						}),
						/* @__PURE__ */ jsx("text", {
							fill: "#ffffff",
							fontSize: "20",
							fontWeight: "900",
							letterSpacing: "0.16em",
							dominantBaseline: "central",
							className: "font-sans uppercase",
							children: /* @__PURE__ */ jsxs("textPath", {
								href: "#satinRibbonPath",
								startOffset: "0%",
								children: ["AIR 1 NEET (720/720)  ✦  99.9768 %TILE JEE MAIN  ✦  1:4 IIT-JEE SELECTION RATIO  ✦  10,000+ DOCTORS & IITIANS  ✦  PRINCE EDUHUB SIKAR  ✦  AIR 1 NEET (720/720)  ✦  99.9768 %TILE JEE MAIN  ✦  1:4 IIT-JEE SELECTION RATIO  ✦  ", /* @__PURE__ */ jsx("animate", {
									attributeName: "startOffset",
									from: "0%",
									to: "-50%",
									dur: "26s",
									repeatCount: "indefinite"
								})]
							})
						})
					]
				})
			}),
			/* @__PURE__ */ jsx("div", {
				className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 mt-4 sm:mt-6",
				children: /* @__PURE__ */ jsxs("div", {
					className: "grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-purple-100",
					children: [
						/* @__PURE__ */ jsxs("div", {
							className: "flex items-center justify-between sm:justify-start gap-3",
							children: [/* @__PURE__ */ jsx("span", {
								className: "text-xs font-black uppercase tracking-wider text-[#280063]",
								children: "01 / Verified Legacy"
							}), /* @__PURE__ */ jsx("span", {
								className: "text-xs text-slate-500 font-medium",
								children: "17+ Years in Sikar"
							})]
						}),
						/* @__PURE__ */ jsxs("div", {
							className: "flex items-center justify-between sm:justify-center gap-3",
							children: [/* @__PURE__ */ jsx("span", {
								className: "text-xs font-black uppercase tracking-wider text-[#280063]",
								children: "02 / Classroom First"
							}), /* @__PURE__ */ jsx("span", {
								className: "text-xs text-slate-500 font-medium",
								children: "Zero Dummy Batches"
							})]
						}),
						/* @__PURE__ */ jsxs("div", {
							className: "flex items-center justify-between sm:justify-end gap-3",
							children: [/* @__PURE__ */ jsx("span", {
								className: "text-xs font-black uppercase tracking-wider text-[#280063]",
								children: "03 / Direct Mentorship"
							}), /* @__PURE__ */ jsx("span", {
								className: "text-xs text-slate-500 font-medium",
								children: "12-Hr Faculty Desks"
							})]
						})
					]
				})
			})
		]
	});
}
//#endregion
export { SatinRibbonShowcase as default };
