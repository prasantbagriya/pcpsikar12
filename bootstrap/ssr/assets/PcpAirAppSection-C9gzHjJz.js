import { jsx, jsxs } from "react/jsx-runtime";
import "react";
import { Sparkles, Star } from "lucide-react";
//#region resources/js/Pages/HomeComponents/PcpAirAppSection.jsx
function PcpAirAppSection() {
	return /* @__PURE__ */ jsxs("section", {
		id: "pcp-air-app",
		className: "py-12 sm:py-14 lg:py-16 bg-white text-slate-800 font-sans relative overflow-hidden select-none border-y border-purple-100",
		children: [/* @__PURE__ */ jsx("div", {
			className: "absolute top-1/3 -right-20 w-[450px] h-[450px] bg-purple-100/40 rounded-full blur-[120px] pointer-events-none",
			"aria-hidden": "true"
		}), /* @__PURE__ */ jsx("div", {
			className: "max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10",
			children: /* @__PURE__ */ jsxs("div", {
				className: "grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center",
				children: [/* @__PURE__ */ jsxs("div", {
					className: "lg:col-span-6 space-y-5 text-left order-2 lg:order-1",
					children: [
						/* @__PURE__ */ jsxs("div", {
							className: "inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-50 text-[#280063] text-xs font-bold border border-purple-200/80 shadow-2xs w-fit",
							children: [/* @__PURE__ */ jsx(Sparkles, { className: "w-3.5 h-3.5 text-amber-500 shrink-0" }), /* @__PURE__ */ jsx("span", { children: "PCP On Air Learning Ecosystem" })]
						}),
						/* @__PURE__ */ jsxs("h2", {
							className: "text-xl sm:text-2xl md:text-3xl lg:text-[32px] font-black text-[#280063] tracking-tight leading-snug",
							children: [
								"PCP on Air:",
								" ",
								/* @__PURE__ */ jsx("span", {
									className: "text-[#280063]",
									children: "Smart Learning & Real-Time Test Prep"
								}),
								" ",
								"on Your Mobile"
							]
						}),
						/* @__PURE__ */ jsx("p", {
							className: "text-sm sm:text-base text-slate-600 font-normal leading-relaxed max-w-xl",
							children: "Empowering NEET & JEE aspirants with full digital continuity. Watch 1080p recorded & live video lectures, practice with CBT mock tests matching exact NTA patterns, and clear doubts with continuous 12-hour faculty counters on Sikar's premier learning platform."
						}),
						/* @__PURE__ */ jsxs("div", {
							className: "flex flex-wrap items-center gap-2 pt-1",
							children: [
								/* @__PURE__ */ jsx("span", {
									className: "px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-slate-100/90 text-slate-700 border border-slate-200/80",
									children: "1080p Video Lectures"
								}),
								/* @__PURE__ */ jsx("span", {
									className: "px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-purple-50 text-[#280063] border border-purple-200/80",
									children: "NTA CBT Mock Tests"
								}),
								/* @__PURE__ */ jsx("span", {
									className: "px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-emerald-50 text-emerald-800 border border-emerald-200/80",
									children: "12-Hr Faculty Doubt Desks"
								}),
								/* @__PURE__ */ jsx("span", {
									className: "px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-amber-50 text-amber-900 border border-amber-200/80",
									children: "NCERT DPP & Notes"
								})
							]
						}),
						/* @__PURE__ */ jsxs("div", {
							className: "pt-4 flex flex-wrap items-center gap-4 sm:gap-5",
							children: [/* @__PURE__ */ jsxs("div", {
								className: "p-3 bg-white rounded-2xl border border-slate-200/90 shadow-sm hover:shadow-md hover:border-purple-200 transition-all duration-300 flex items-center gap-3 group cursor-pointer",
								children: [/* @__PURE__ */ jsxs("div", {
									className: "relative w-16 h-16 sm:w-18 sm:h-18 shrink-0",
									children: [/* @__PURE__ */ jsxs("svg", {
										viewBox: "0 0 100 100",
										className: "w-full h-full text-slate-900",
										fill: "currentColor",
										children: [
											/* @__PURE__ */ jsx("rect", {
												x: "6",
												y: "6",
												width: "24",
												height: "24",
												rx: "4",
												fill: "#280063"
											}),
											/* @__PURE__ */ jsx("rect", {
												x: "10",
												y: "10",
												width: "16",
												height: "16",
												rx: "2",
												fill: "white"
											}),
											/* @__PURE__ */ jsx("rect", {
												x: "14",
												y: "14",
												width: "8",
												height: "8",
												rx: "1.5",
												fill: "#280063"
											}),
											/* @__PURE__ */ jsx("rect", {
												x: "70",
												y: "6",
												width: "24",
												height: "24",
												rx: "4",
												fill: "#280063"
											}),
											/* @__PURE__ */ jsx("rect", {
												x: "74",
												y: "10",
												width: "16",
												height: "16",
												rx: "2",
												fill: "white"
											}),
											/* @__PURE__ */ jsx("rect", {
												x: "78",
												y: "14",
												width: "8",
												height: "8",
												rx: "1.5",
												fill: "#280063"
											}),
											/* @__PURE__ */ jsx("rect", {
												x: "6",
												y: "70",
												width: "24",
												height: "24",
												rx: "4",
												fill: "#280063"
											}),
											/* @__PURE__ */ jsx("rect", {
												x: "10",
												y: "74",
												width: "16",
												height: "16",
												rx: "2",
												fill: "white"
											}),
											/* @__PURE__ */ jsx("rect", {
												x: "14",
												y: "78",
												width: "8",
												height: "8",
												rx: "1.5",
												fill: "#280063"
											}),
											/* @__PURE__ */ jsx("rect", {
												x: "36",
												y: "10",
												width: "6",
												height: "6",
												rx: "1",
												fill: "#280063"
											}),
											/* @__PURE__ */ jsx("rect", {
												x: "48",
												y: "10",
												width: "6",
												height: "6",
												rx: "1",
												fill: "#280063"
											}),
											/* @__PURE__ */ jsx("rect", {
												x: "10",
												y: "36",
												width: "6",
												height: "6",
												rx: "1",
												fill: "#280063"
											}),
											/* @__PURE__ */ jsx("rect", {
												x: "10",
												y: "48",
												width: "6",
												height: "6",
												rx: "1",
												fill: "#280063"
											}),
											/* @__PURE__ */ jsx("rect", {
												x: "36",
												y: "36",
												width: "7",
												height: "7",
												rx: "1",
												fill: "#280063"
											}),
											/* @__PURE__ */ jsx("rect", {
												x: "58",
												y: "36",
												width: "7",
												height: "7",
												rx: "1",
												fill: "#FFCC00"
											}),
											/* @__PURE__ */ jsx("rect", {
												x: "80",
												y: "36",
												width: "7",
												height: "7",
												rx: "1",
												fill: "#280063"
											}),
											/* @__PURE__ */ jsx("rect", {
												x: "36",
												y: "58",
												width: "7",
												height: "7",
												rx: "1",
												fill: "#280063"
											}),
											/* @__PURE__ */ jsx("rect", {
												x: "48",
												y: "58",
												width: "7",
												height: "7",
												rx: "1",
												fill: "#280063"
											}),
											/* @__PURE__ */ jsx("rect", {
												x: "68",
												y: "58",
												width: "7",
												height: "7",
												rx: "1",
												fill: "#FFCC00"
											}),
											/* @__PURE__ */ jsx("rect", {
												x: "40",
												y: "80",
												width: "7",
												height: "7",
												rx: "1",
												fill: "#280063"
											}),
											/* @__PURE__ */ jsx("rect", {
												x: "60",
												y: "80",
												width: "7",
												height: "7",
												rx: "1",
												fill: "#280063"
											}),
											/* @__PURE__ */ jsx("rect", {
												x: "80",
												y: "80",
												width: "7",
												height: "7",
												rx: "1",
												fill: "#280063"
											})
										]
									}), /* @__PURE__ */ jsx("div", {
										className: "absolute inset-0 m-auto w-5 h-5 rounded bg-white p-0.5 shadow-xs flex items-center justify-center pointer-events-none",
										children: /* @__PURE__ */ jsx("img", {
											src: "/uploads/pcp/pcp_app_icon.png",
											alt: "PCP Icon",
											className: "w-full h-full object-contain rounded-xs"
										})
									})]
								}), /* @__PURE__ */ jsxs("div", {
									className: "text-left leading-tight pr-1",
									children: [
										/* @__PURE__ */ jsx("div", {
											className: "text-xs font-bold text-slate-900 group-hover:text-[#280063] transition-colors",
											children: "Scan to Install"
										}),
										/* @__PURE__ */ jsx("div", {
											className: "text-xs text-slate-500 font-medium mt-0.5",
											children: "Google Lens or Camera"
										}),
										/* @__PURE__ */ jsx("div", {
											className: "text-xs text-[#280063] font-semibold mt-1",
											children: "com.tucmxt.krjete"
										})
									]
								})]
							}), /* @__PURE__ */ jsxs("div", {
								className: "flex flex-col sm:flex-row gap-2.5",
								children: [/* @__PURE__ */ jsxs("a", {
									href: "https://play.google.com/store/apps/details?id=com.tucmxt.krjete&hl=en_IN",
									target: "_blank",
									rel: "noopener noreferrer",
									className: "inline-flex items-center gap-3 px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-[#280063] text-white transition-all duration-200 shadow-sm hover:shadow hover:-translate-y-0.5 active:translate-y-0 font-bold group min-w-[155px]",
									children: [/* @__PURE__ */ jsx("svg", {
										className: "w-5 h-5 shrink-0 fill-current",
										viewBox: "0 0 24 24",
										children: /* @__PURE__ */ jsx("path", { d: "M3.609 1.814L13.792 12 3.61 22.186a1.944 1.944 0 01-.61-1.396V3.21c0-.528.225-1.01.609-1.396zm11.233 11.236l2.368 2.368-11.83 6.83 9.462-9.198zm0-2.1l-9.462-9.198 11.83 6.83-2.368 2.368zm1.05 1.05l3.208 1.852c1.077.622 1.077 1.638 0 2.26l-3.208 1.852-2.37-2.37 2.37-2.37z" })
									}), /* @__PURE__ */ jsxs("div", {
										className: "text-left leading-tight",
										children: [/* @__PURE__ */ jsx("div", {
											className: "text-xs uppercase tracking-wider text-slate-300 font-semibold",
											children: "GET IT ON"
										}), /* @__PURE__ */ jsx("div", {
											className: "text-xs sm:text-sm font-bold",
											children: "Google Play"
										})]
									})]
								}), /* @__PURE__ */ jsxs("a", {
									href: "https://apps.apple.com/in/app/prince-eduhub/id1581726526",
									target: "_blank",
									rel: "noopener noreferrer",
									className: "inline-flex items-center gap-3 px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-[#280063] text-white transition-all duration-200 shadow-sm hover:shadow hover:-translate-y-0.5 active:translate-y-0 font-bold group min-w-[155px]",
									children: [/* @__PURE__ */ jsx("svg", {
										className: "w-5 h-5 shrink-0 fill-current text-white",
										viewBox: "0 0 24 24",
										children: /* @__PURE__ */ jsx("path", { d: "M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.37c.61-.75 1.04-1.8 0.92-2.87-.93.04-2.02.63-2.66 1.38-.56.65-1.06 1.71-.93 2.74 1.05.08 2.08-.53 2.67-1.25z" })
									}), /* @__PURE__ */ jsxs("div", {
										className: "text-left leading-tight",
										children: [/* @__PURE__ */ jsx("div", {
											className: "text-xs uppercase tracking-wider text-slate-300 font-semibold",
											children: "Download on the"
										}), /* @__PURE__ */ jsx("div", {
											className: "text-xs sm:text-sm font-bold",
											children: "App Store"
										})]
									})]
								})]
							})]
						}),
						/* @__PURE__ */ jsxs("div", {
							className: "pt-2 flex flex-wrap items-center gap-3 text-xs text-slate-500 font-medium",
							children: [
								/* @__PURE__ */ jsx("div", {
									className: "flex text-amber-500 items-center gap-0.5",
									children: [...Array(5)].map((_, i) => /* @__PURE__ */ jsx(Star, { className: "w-3.5 h-3.5 fill-amber-400 text-amber-400" }, i))
								}),
								/* @__PURE__ */ jsx("span", {
									className: "font-bold text-slate-900",
									children: "4.8 Rating"
								}),
								/* @__PURE__ */ jsx("span", { children: "•" }),
								/* @__PURE__ */ jsx("span", { children: "12,400+ Verified Reviews" }),
								/* @__PURE__ */ jsx("span", { children: "•" }),
								/* @__PURE__ */ jsx("span", { children: "50,000+ Enrolled Students" })
							]
						})
					]
				}), /* @__PURE__ */ jsxs("div", {
					className: "lg:col-span-6 flex justify-center items-center relative py-8 lg:py-6 order-1 lg:order-2",
					children: [
						/* @__PURE__ */ jsx("div", { className: "w-[320px] h-[320px] sm:w-[420px] sm:h-[420px] lg:w-[460px] lg:h-[460px] rounded-full bg-gradient-to-br from-[#f8f6fc] via-[#f1edfb] to-[#e9e3f9] border border-purple-100/90 shadow-[0_20px_60px_-15px_rgba(46,8,84,0.06)] absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-0 pointer-events-none" }),
						/* @__PURE__ */ jsx("div", { className: "w-[260px] h-[260px] sm:w-[340px] sm:h-[340px] lg:w-[380px] lg:h-[380px] rounded-full bg-white/70 backdrop-blur-xs absolute top-[45%] left-[52%] -translate-x-1/2 -translate-y-1/2 z-0 pointer-events-none border border-white" }),
						/* @__PURE__ */ jsx("div", { className: "absolute top-6 right-12 w-4 h-4 rounded-full bg-[#FFCC00] shadow-sm shadow-[#FFCC00]/30 z-10 pointer-events-none" }),
						/* @__PURE__ */ jsx("div", { className: "absolute top-1/2 right-4 w-5 h-5 rounded-full bg-[#280063] shadow-sm shadow-purple-500/25 z-10 pointer-events-none" }),
						/* @__PURE__ */ jsx("div", { className: "absolute bottom-8 left-8 w-3.5 h-3.5 rounded-full bg-[#FFCC00] shadow-sm shadow-[#FFCC00]/30 z-10 pointer-events-none" }),
						/* @__PURE__ */ jsx("div", {
							className: "relative z-10 w-full max-w-[560px] px-2",
							children: /* @__PURE__ */ jsx("img", {
								src: "/uploads/pcp/pcp_on_air_3d_mockup.webp",
								alt: "PCP On Air App 3D Visual Mockup",
								className: "w-full h-auto object-contain transition-transform duration-500 ease-out hover:scale-[1.02]",
								style: { filter: "drop-shadow(0 20px 30px rgba(15, 23, 42, 0.12)) drop-shadow(0 4px 8px rgba(15, 23, 42, 0.05))" },
								loading: "lazy",
								decoding: "async"
							})
						})
					]
				})]
			})
		})]
	});
}
//#endregion
export { PcpAirAppSection as default };
