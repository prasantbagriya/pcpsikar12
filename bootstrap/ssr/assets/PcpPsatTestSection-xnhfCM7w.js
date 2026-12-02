import { jsx, jsxs } from "react/jsx-runtime";
import { useState } from "react";
import { ArrowRight, Award, Check, CheckCircle2, Compass, Download, Rocket, ShieldCheck, Stethoscope } from "lucide-react";
//#region resources/js/Pages/HomeComponents/PcpPsatTestSection.jsx
function PcpPsatTestSection() {
	const [selectedStream, setSelectedStream] = useState("neet");
	const current = {
		neet: {
			title: "NEET-UG Medical Division",
			eligibility: "Classes 11th, 12th & 12th Pass (Dropper)",
			pattern: "720 Marks • NCERT Biology, Physics & Chemistry",
			scholarship: "Up to 100% Tuition & Hostel Fee Waiver"
		},
		jee: {
			title: "IIT-JEE Engineering Division",
			eligibility: "Classes 11th, 12th & 12th Pass (Dropper)",
			pattern: "300 Marks • Computer Based Test (CBT)",
			scholarship: "Direct Admission to Super-50 Batch + 100% Concession"
		},
		foundation: {
			title: "Pre-Foundation & Olympiad",
			eligibility: "Classes 5th, 6th, 7th, 8th, 9th & 10th",
			pattern: "Science, Mathematics & Mental Aptitude",
			scholarship: "Cash Awards, Gold Medals & School Fee Waivers"
		}
	}[selectedStream];
	return /* @__PURE__ */ jsx("section", {
		id: "psat-test-series",
		className: "w-full py-10 sm:py-12 lg:py-14 bg-white text-slate-900 font-sans relative select-none overflow-hidden",
		children: /* @__PURE__ */ jsx("div", {
			className: "w-full max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10",
			children: /* @__PURE__ */ jsxs("div", {
				className: "grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center",
				children: [/* @__PURE__ */ jsxs("div", {
					className: "lg:col-span-8 space-y-4 text-left",
					children: [
						/* @__PURE__ */ jsxs("h2", {
							className: "text-2xl sm:text-3xl lg:text-[34px] font-black text-slate-900 tracking-tight leading-[1.2]",
							children: [
								"P-SAT 2026-27",
								" ",
								/* @__PURE__ */ jsx("span", {
									className: "text-[#280063]",
									children: "All-India Test Series"
								}),
								" ",
								/* @__PURE__ */ jsx("span", {
									className: "text-amber-600",
									children: "& Talent Awards"
								})
							]
						}),
						/* @__PURE__ */ jsxs("p", {
							className: "text-xs sm:text-sm text-slate-600 font-normal leading-relaxed",
							children: [
								"India’s biggest talent discovery exam for NEET & JEE aspirants. Experience real NTA CBT simulation, benchmark your national rank, and compete for over ",
								/* @__PURE__ */ jsx("strong", {
									className: "text-slate-900 font-bold",
									children: "₹108 Crore in merit scholarships"
								}),
								"."
							]
						}),
						/* @__PURE__ */ jsxs("div", {
							className: "space-y-2.5",
							children: [/* @__PURE__ */ jsxs("div", {
								className: "flex flex-wrap items-center gap-2",
								children: [
									/* @__PURE__ */ jsxs("button", {
										type: "button",
										onClick: () => setSelectedStream("neet"),
										className: `px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all duration-200 cursor-pointer flex items-center gap-1.5 ${selectedStream === "neet" ? "bg-[#280063] text-white shadow-sm" : "bg-white text-slate-700 hover:bg-slate-50 border border-slate-200/80"}`,
										children: [
											/* @__PURE__ */ jsx(Stethoscope, { className: "w-3.5 h-3.5 text-emerald-400 shrink-0" }),
											/* @__PURE__ */ jsx("span", { children: "NEET-UG Medical" }),
											selectedStream === "neet" && /* @__PURE__ */ jsx(Check, { className: "w-3.5 h-3.5 text-amber-400" })
										]
									}),
									/* @__PURE__ */ jsxs("button", {
										type: "button",
										onClick: () => setSelectedStream("jee"),
										className: `px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all duration-200 cursor-pointer flex items-center gap-1.5 ${selectedStream === "jee" ? "bg-[#280063] text-white shadow-sm" : "bg-white text-slate-700 hover:bg-slate-50 border border-slate-200/80"}`,
										children: [
											/* @__PURE__ */ jsx(Compass, { className: `w-3.5 h-3.5 shrink-0 ${selectedStream === "jee" ? "text-[#FFCC00]" : "text-[#280063]"}` }),
											/* @__PURE__ */ jsx("span", { children: "IIT-JEE Engineering" }),
											selectedStream === "jee" && /* @__PURE__ */ jsx(Check, { className: "w-3.5 h-3.5 text-amber-400" })
										]
									}),
									/* @__PURE__ */ jsxs("button", {
										type: "button",
										onClick: () => setSelectedStream("foundation"),
										className: `px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all duration-200 cursor-pointer flex items-center gap-1.5 ${selectedStream === "foundation" ? "bg-[#280063] text-white shadow-sm" : "bg-white text-slate-700 hover:bg-slate-50 border border-slate-200/80"}`,
										children: [
											/* @__PURE__ */ jsx(Rocket, { className: "w-3.5 h-3.5 text-amber-400 shrink-0" }),
											/* @__PURE__ */ jsx("span", { children: "Pre-Foundation (5th–10th)" }),
											selectedStream === "foundation" && /* @__PURE__ */ jsx(Check, { className: "w-3.5 h-3.5 text-amber-400" })
										]
									})
								]
							}), /* @__PURE__ */ jsxs("div", {
								className: "text-xs text-slate-600 bg-slate-50 rounded-xl px-3.5 py-2.5 border border-slate-200/80 inline-flex items-center gap-2 shadow-2xs",
								children: [/* @__PURE__ */ jsx(CheckCircle2, { className: "w-3.5 h-3.5 text-emerald-600 shrink-0" }), /* @__PURE__ */ jsxs("span", { children: [
									/* @__PURE__ */ jsxs("strong", {
										className: "text-slate-900",
										children: [current.title, ":"]
									}),
									" ",
									current.scholarship,
									" (",
									current.eligibility,
									")"
								] })]
							})]
						}),
						/* @__PURE__ */ jsxs("div", {
							className: "flex items-center gap-1.5 text-xs text-slate-500 font-medium",
							children: [/* @__PURE__ */ jsx(ShieldCheck, { className: "w-3.5 h-3.5 text-emerald-600 shrink-0" }), /* @__PURE__ */ jsx("span", { children: "Free Registration for Top Scorers • Available Online on PCP Air App & Offline at 100+ Centers." })]
						})
					]
				}), /* @__PURE__ */ jsxs("div", {
					className: "lg:col-span-4 flex flex-col justify-center items-stretch lg:items-end",
					children: [/* @__PURE__ */ jsxs("div", {
						className: "flex flex-row lg:flex-col items-stretch gap-2.5 sm:gap-3 w-full",
						children: [/* @__PURE__ */ jsxs("a", {
							href: "https://princeeduhub.com",
							target: "_blank",
							rel: "noopener noreferrer",
							className: "flex-1 w-full px-4 sm:px-6 py-3.5 rounded-lg bg-[#280063] hover:bg-[#280063] text-white font-bold text-xs sm:text-sm shadow-sm hover:shadow hover:-translate-y-0.5 transition-all duration-200 flex items-center justify-center gap-2 group cursor-pointer text-center whitespace-nowrap",
							children: [/* @__PURE__ */ jsx("span", { children: "Register for P-SAT 2026-27" }), /* @__PURE__ */ jsx(ArrowRight, { className: "w-4 h-4 group-hover:translate-x-1 transition-transform shrink-0" })]
						}), /* @__PURE__ */ jsxs("a", {
							href: "#psat-syllabus",
							className: "flex-1 w-full px-4 sm:px-6 py-3.5 rounded-lg bg-slate-50 hover:bg-slate-100 text-slate-800 font-bold text-xs sm:text-sm border border-slate-200/90 shadow-2xs hover:shadow-xs transition-all flex items-center justify-center gap-2 cursor-pointer text-center whitespace-nowrap",
							children: [/* @__PURE__ */ jsx(Download, { className: "w-4 h-4 text-slate-500 shrink-0" }), /* @__PURE__ */ jsx("span", { children: "Download Syllabus" })]
						})]
					}), /* @__PURE__ */ jsxs("div", {
						className: "hidden lg:flex items-center gap-1.5 text-xs text-slate-400 mt-3",
						children: [/* @__PURE__ */ jsx(Award, { className: "w-3.5 h-3.5 text-[#280063]" }), /* @__PURE__ */ jsx("span", { children: "National Scholarship Registration Open" })]
					})]
				})]
			})
		})
	});
}
//#endregion
export { PcpPsatTestSection as default };
