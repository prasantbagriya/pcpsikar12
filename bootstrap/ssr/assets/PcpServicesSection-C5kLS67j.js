import { jsx, jsxs } from "react/jsx-runtime";
import "react";
import { ArrowUpRight } from "lucide-react";
//#region resources/js/Pages/HomeComponents/PcpServicesSection.jsx
function PcpServicesSection() {
	return /* @__PURE__ */ jsxs("section", {
		id: "services",
		className: "py-8 sm:py-10 lg:py-12 bg-white relative select-none overflow-visible",
		children: [
			/* @__PURE__ */ jsx("div", { className: "absolute top-1/2 -left-20 -translate-y-1/2 w-80 sm:w-96 h-80 sm:h-96 bg-amber-200/20 rounded-full blur-[110px] pointer-events-none" }),
			/* @__PURE__ */ jsx("div", { className: "absolute top-1/2 -right-20 -translate-y-1/2 w-80 sm:w-96 h-80 sm:h-96 bg-amber-200/20 rounded-full blur-[110px] pointer-events-none" }),
			/* @__PURE__ */ jsx("div", {
				className: "max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10",
				children: /* @__PURE__ */ jsxs("div", {
					className: "grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start relative",
					children: [/* @__PURE__ */ jsxs("div", {
						className: "lg:col-span-5 lg:sticky lg:top-28 self-start space-y-4",
						children: [/* @__PURE__ */ jsxs("h2", {
							className: "reveal-scroll text-3xl sm:text-4xl lg:text-[42px] font-black text-slate-900 leading-[1.15] tracking-tight",
							children: [
								"Why Choosing",
								" ",
								/* @__PURE__ */ jsx("span", {
									className: "text-[#280063]",
									children: "PCP Sikar"
								}),
								" ",
								"is a smart choice"
							]
						}), /* @__PURE__ */ jsx("p", {
							className: "reveal-scroll text-slate-600 text-sm sm:text-base leading-relaxed max-w-md font-normal",
							children: "Delivering India’s highest selection ratio in JEE & NEET with North India’s only 12-hour continuous faculty doubt desks and disciplined residential campus."
						})]
					}), /* @__PURE__ */ jsx("div", {
						className: "lg:col-span-7 space-y-3 sm:space-y-3.5",
						children: [
							{
								number: "01",
								title: "NEET-UG Medical Classroom Division",
								description: "Rigorous NCERT-centric medical curriculum, daily practice problem (DPP) sessions, and continuous bi-weekly minor tests crafted by experienced medical coaching faculties with AIIMS benchmarks.",
								link: "/category/neet-ug",
								tag: "AIR 1 NEET Proven System"
							},
							{
								number: "02",
								title: "IIT-JEE Engineering Wing (Main & Advanced)",
								description: "Deep analytical and problem-solving pedagogy, daily mathematics and physics doubt counters, and national-level Computer-Based Tests (CBT) rivaling Kota & Hyderabad standards.",
								link: "/category/jee-coachings",
								tag: "AIR 225 Sikar Topper"
							},
							{
								number: "03",
								title: "Pre-Foundation & Olympiad Division",
								description: "Early competitive aptitude grooming, mental ability drills, and science Olympiad mentorship that builds an unbreakable conceptual base before entering Class 11.",
								link: "#scholarship",
								tag: "Classes 5th - 10th"
							},
							{
								number: "04",
								title: "12-Hour Continuous Faculty Doubt Counters",
								description: "Dedicated, continuous one-on-one doubt counters operating from 8:00 AM to 8:00 PM daily. Students sit directly with subject HODs to clear every question on the spot.",
								link: "/about",
								tag: "8:00 AM - 8:00 PM Daily"
							},
							{
								number: "05",
								title: "Disciplined Residential Campus & Separate Hostels",
								description: "Separate, air-cooled/AC hostels for boys and girls with strict biometric monitoring, nutritious home-style meals, hygienic dining halls, and resident faculty supervision.",
								link: "/about",
								tag: "Safe & Disciplined Hostels"
							},
							{
								number: "06",
								title: "P-SAT National Talent Scholarship Test",
								description: "Prince Eduhub's signature scholarship test identifying and rewarding young talent across Rajasthan, Haryana, UP, and Bihar with up to 100% coaching & hostel fee concessions.",
								link: "#scholarship",
								tag: "Up to 100% Scholarships"
							}
						].map((item, idx) => /* @__PURE__ */ jsx("div", {
							className: "reveal-scroll",
							style: { transitionDelay: `${idx * 60}ms` },
							children: /* @__PURE__ */ jsxs("a", {
								href: item.link,
								className: "aquafix-card-hover block group p-4 sm:p-5 lg:p-6 rounded-2xl bg-white hover:bg-gradient-to-br hover:from-white hover:to-purple-50/40 border border-slate-200/90 hover:border-[#280063] transition-all duration-300 shadow-[0_4px_16px_-4px_rgba(46,8,84,0.06)] hover:shadow-[0_14px_30px_-8px_rgba(91,64,207,0.15)] hover:-translate-y-0.5 cursor-pointer",
								children: [/* @__PURE__ */ jsxs("div", {
									className: "flex items-center justify-between gap-3 mb-2.5 sm:mb-3",
									children: [/* @__PURE__ */ jsxs("div", {
										className: "flex items-center gap-2.5 flex-wrap",
										children: [/* @__PURE__ */ jsx("div", {
											className: "w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-purple-200 text-[#280063] flex items-center justify-center flex-shrink-0 font-bold text-sm group-hover:bg-[#280063] group-hover:border-[#280063] group-hover:text-white transition-colors duration-300 shadow-2xs",
											children: /* @__PURE__ */ jsx("span", { children: item.number })
										}), /* @__PURE__ */ jsx("span", {
											className: "px-3 py-1 rounded-full text-[13px] font-medium bg-[#E0DCFF] text-[#280063]",
											children: item.tag
										})]
									}), /* @__PURE__ */ jsx("div", {
										className: "w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-purple-50 group-hover:bg-[#280063] flex items-center justify-center shrink-0 text-[#280063] group-hover:text-white transition-all duration-300 shadow-2xs",
										children: /* @__PURE__ */ jsx(ArrowUpRight, { className: "w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" })
									})]
								}), /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("h3", {
									className: "text-base sm:text-xl lg:text-2xl font-bold text-slate-900 group-hover:text-[#280063] transition-colors duration-200 leading-snug mb-2",
									children: item.title
								}), /* @__PURE__ */ jsx("p", {
									className: "text-xs sm:text-sm text-slate-600 group-hover:text-slate-700 leading-relaxed font-normal",
									children: item.description
								})] })]
							})
						}, idx))
					})]
				})
			})
		]
	});
}
//#endregion
export { PcpServicesSection as default };
