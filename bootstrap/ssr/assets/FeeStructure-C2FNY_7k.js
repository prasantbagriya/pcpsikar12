import { t as SeoMeta } from "./SeoMeta-CjfqolT9.js";
import { n as GlobalNavbar } from "./GlobalNavbar-_XrXg-g1.js";
import { t as BlogFooter } from "./BlogFooter-Dl-hSht2.js";
import { t as PcpFaqSection } from "./PcpFaqSection-CeF1Z8WQ.js";
import { Link } from "@inertiajs/react";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { useState } from "react";
import { ArrowRight, Award, BedDouble, Calculator, CheckCircle2, Compass, FileCheck2, GraduationCap, Info, PhoneCall, Stethoscope } from "lucide-react";
//#region resources/js/Pages/Static/FeeStructure.jsx
var TUITION_PROGRAMS = [
	{
		id: "neet",
		category: "senior",
		wing: "Medical Entrance",
		title: "NEET-UG Coaching (XI / XII / XIII Target)",
		badge: "Two Equal Installments",
		badgeStyle: "bg-[#990100] text-white",
		icon: Stethoscope,
		firstInstallment: "₹55,000",
		secondInstallment: "₹55,000",
		tuitionTotal: "₹1,10,000",
		basicSmts: "₹30,000",
		grandTotal: "₹1,40,000",
		numericBase: 14e4,
		notes: [
			"1st Installment (₹55,000) + Basic & SMTS (₹30,000) payable at admission",
			"2nd Installment (₹55,000) payable in the 1st week of September",
			"Includes complete NCERT modules, SMTS test series & 12-hour doubt access"
		]
	},
	{
		id: "jee",
		category: "senior",
		wing: "Engineering Wing",
		title: "IIT-JEE (Main + Advanced) Coaching",
		badge: "Highest Sikar Ratio",
		badgeStyle: "bg-[#FFCC00] text-[#280063]",
		icon: GraduationCap,
		firstInstallment: "₹60,000",
		secondInstallment: "₹60,000",
		tuitionTotal: "₹1,20,000",
		basicSmts: "₹30,000",
		grandTotal: "₹1,50,000",
		numericBase: 15e4,
		notes: [
			"1st Installment (₹60,000) + Basic & SMTS (₹30,000) payable at admission",
			"2nd Installment (₹60,000) payable in the 1st week of September",
			"Includes 500+ NTA CBT lab mocks, DPPs & permanent IITian faculty desks"
		]
	},
	{
		id: "pre-9-10",
		category: "foundation",
		wing: "Pre-Foundation Senior",
		title: "Pre-Foundation Classes IX & X",
		badge: "Olympiads + Boards",
		badgeStyle: "bg-[#E0DCFF] text-[#280063]",
		icon: Compass,
		firstInstallment: "₹57,000",
		secondInstallment: "₹57,000",
		tuitionTotal: "₹1,14,000",
		basicSmts: "Included in Tuition",
		grandTotal: "₹1,14,000",
		numericBase: 114e3,
		notes: [
			"1st Installment (₹57,000) at admission; 2nd Installment (₹57,000) in September",
			"One-time Registration Fee ₹5,000 mandatory for new admissions (includes uniform kit)",
			"Strong foundation for NTSE, STSE, IOQM, NSEJS & future IIT/NEET wings"
		]
	},
	{
		id: "pre-6-8",
		category: "foundation",
		wing: "Pre-Foundation Junior",
		title: "Pre-Foundation Classes VI, VII & VIII",
		badge: "Early Aptitude Track",
		badgeStyle: "bg-[#E0DCFF] text-[#280063]",
		icon: Compass,
		firstInstallment: "₹51,000",
		secondInstallment: "₹51,000",
		tuitionTotal: "₹1,02,000",
		basicSmts: "Included in Tuition",
		grandTotal: "₹1,02,000",
		numericBase: 102e3,
		notes: [
			"1st Installment (₹51,000) at admission; 2nd Installment (₹51,000) in September",
			"One-time Registration Fee ₹5,000 mandatory for new admissions (includes uniform kit)",
			"Conceptual Math, Science, Mental Ability & Olympiad enrichment"
		]
	}
];
var HOSTEL_TIERS = [
	{
		title: "Standard Residential Hostel (Classes XI, XII & XIII)",
		firstInst: "₹57,500",
		secondInst: "₹57,500",
		total: "₹1,15,000",
		highlight: true,
		features: [
			"Two equal installments (At Admission & September 1st week)",
			"4 nutritious pure-vegetarian meals daily + evening refreshments",
			"24/7 resident wardens, biometric attendance & Zero-Mobile study discipline"
		]
	},
	{
		title: "Air-Cooled Room Upgrades (Optional Annual Add-Ons)",
		firstInst: "Room Dependent",
		secondInst: "Annual Upgrade",
		total: "+₹5,000 to +₹23,000",
		highlight: false,
		features: [
			"3-Seated Centrally Air-Cooled Room: +₹5,000 per session",
			"2-Seated Centrally Air-Cooled Room: +₹10,000 per session",
			"3-Seated Centrally Air-Cooled w/ Attached Washroom: +₹18,000 – ₹23,000 (block dependent)"
		]
	},
	{
		title: "Pre-Foundation Residential Hostels (Classes VI to X)",
		firstInst: "2 Installments",
		secondInst: "Age-Supervised Care",
		total: "₹1,43,000 – ₹1,53,000",
		highlight: false,
		features: [
			"Dedicated junior hostel wings segregated by class & separate girls/boys blocks",
			"Evening guided homework supervision, laundry care & medical infirmary access",
			"Exact grade-wise fee confirmed at admission counseling desk based on class"
		]
	}
];
var FEE_FAQ_CATEGORIES = [
	{
		id: "all",
		label: "All Questions"
	},
	{
		id: "tuition",
		label: "Tuition & Installments"
	},
	{
		id: "scholarship",
		label: "Scholarships"
	},
	{
		id: "hostel",
		label: "Hostel & Registration"
	}
];
var FEE_FAQS = [
	{
		category: "tuition",
		q: "What is included in the NEET and IIT-JEE coaching fee structure?",
		a: "NEET-UG (₹1,40,000 Grand Total) includes ₹1,10,000 tuition across two equal ₹55,000 installments plus ₹30,000 Basic Fee & SMTS (Student Mentorship & Test Series). IIT-JEE Advanced (₹1,50,000 Grand Total) includes ₹1,20,000 tuition across two ₹60,000 installments plus ₹30,000 Basic & SMTS."
	},
	{
		category: "tuition",
		q: "When are the first and second installments due?",
		a: "The First Installment (along with Basic/SMTS & ₹5,000 one-time new-admission registration kit where applicable) is payable at the time of admission. The Second Equal Installment is due in the first week of September."
	},
	{
		category: "hostel",
		q: "Are school/board registration charges separate from coaching tuition?",
		a: "Yes, optional integrated school or college registrations are billed separately as applicable: CBSE School registration is approx. ₹25,000/year, direct board processing is approx. ₹10,000, and parallel college registration (e.g., Prince College) is approx. ₹17,000/year."
	},
	{
		category: "scholarship",
		q: "How can students qualify for up to 100% merit scholarship on fees?",
		a: "Students can secure major fee concessions through high scores in P-SAT (Prince Scholarship cum Admission Test), Prince Olympiad, Class 10th/12th Board percentages (RBSE/CBSE), or prior NEET/JEE Main percentile brackets."
	},
	{
		category: "hostel",
		q: "What does the mandatory ₹5,000 new-admission registration fee cover?",
		a: "The one-time ₹5,000 registration fee applies to new classroom admissions and includes the official PCP uniform kit, identity verification, and academic onboarding file."
	}
];
function formatInr(num) {
	return "₹" + num.toLocaleString("en-IN");
}
function FeeStructure({ meta }) {
	const basePath = typeof window !== "undefined" && window.BASE_PATH ? window.BASE_PATH : "";
	const [activeFilter, setActiveFilter] = useState("all");
	const [calcProgram, setCalcProgram] = useState("jee");
	const [meritScore, setMeritScore] = useState(92);
	const visiblePrograms = activeFilter === "all" ? TUITION_PROGRAMS : TUITION_PROGRAMS.filter((p) => p.category === activeFilter);
	const selectedProg = TUITION_PROGRAMS.find((p) => p.id === calcProgram) || TUITION_PROGRAMS[1];
	const getScholarshipTier = (score) => {
		if (score >= 97) return {
			pct: 90,
			label: "Elite Scholar Waiver (Up to 90%–100% Merit)"
		};
		if (score >= 94) return {
			pct: 75,
			label: "Super Diamond Merit Tier"
		};
		if (score >= 91) return {
			pct: 50,
			label: "Diamond Merit Tier"
		};
		if (score >= 88) return {
			pct: 35,
			label: "Platinum Merit Tier"
		};
		if (score >= 83) return {
			pct: 20,
			label: "Gold Merit Tier"
		};
		return {
			pct: 10,
			label: "P-SAT / Early Admission Concession"
		};
	};
	const tier = getScholarshipTier(meritScore);
	const estSavings = Math.round(selectedProg.numericBase * tier.pct / 100);
	const estNetPayable = selectedProg.numericBase - estSavings;
	return /* @__PURE__ */ jsxs("div", {
		className: "bg-white min-h-screen text-[#0f172a] font-sans flex flex-col selection:bg-[#FFCC00]/40 selection:text-[#280063]",
		children: [
			/* @__PURE__ */ jsx(SeoMeta, { meta }),
			/* @__PURE__ */ jsx(GlobalNavbar, {}),
			/* @__PURE__ */ jsxs("main", {
				className: "flex-grow",
				children: [
					/* @__PURE__ */ jsx("section", {
						id: "fee-hero",
						style: {
							backgroundColor: "#ffffff",
							backgroundImage: "radial-gradient(ellipse 70% 70% at 85% 20%, rgba(216, 204, 252, 0.55) 0%, rgba(224, 220, 255, 0.2) 50%, rgba(255, 255, 255, 0) 80%)"
						},
						className: "lcp-section relative pt-8 pb-12 lg:pt-12 lg:pb-16 border-b border-[#D8CCFC]",
						children: /* @__PURE__ */ jsx("div", {
							className: "max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8",
							children: /* @__PURE__ */ jsxs("div", {
								className: "grid grid-cols-1 lg:grid-cols-12 gap-8 items-center",
								children: [/* @__PURE__ */ jsxs("div", {
									className: "lg:col-span-7 space-y-5",
									children: [
										/* @__PURE__ */ jsxs("div", {
											className: "inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#E0DCFF] border border-[#D8CCFC] text-[#280063] text-[13px] sm:text-sm font-medium",
											children: [/* @__PURE__ */ jsx(FileCheck2, { className: "w-4 h-4 text-[#990100]" }), /* @__PURE__ */ jsx("span", { children: "PCP Sikar & Jaipur • Official Session Fee Guide" })]
										}),
										/* @__PURE__ */ jsxs("h1", {
											className: "text-3xl sm:text-4xl lg:text-[46px] font-extrabold text-[#0f172a] leading-[1.14] m-0",
											children: [
												"Transparent",
												" ",
												/* @__PURE__ */ jsx("span", {
													className: "text-[#280063] underline decoration-[#FFCC00] decoration-4 underline-offset-8",
													children: "Fee Structure"
												}),
												", Installments & Scholarships"
											]
										}),
										/* @__PURE__ */ jsxs("p", {
											className: "text-[#334155] leading-relaxed max-w-2xl m-0",
											children: [
												"Complete breakdown of ",
												/* @__PURE__ */ jsx("strong", { children: "NEET-UG, IIT-JEE (Main + Advanced), and Pre-Foundation (Classes VI–X)" }),
												" classroom tuition fees, two equal installment dates, residential hostel options, and merit-based fee waivers."
											]
										}),
										/* @__PURE__ */ jsxs("div", {
											className: "flex flex-wrap items-center gap-3 pt-1",
											children: [/* @__PURE__ */ jsxs("a", {
												href: "#scholarship-calculator",
												className: "inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#280063] text-white font-semibold text-sm no-underline shadow-sm",
												children: [/* @__PURE__ */ jsx(Calculator, { className: "w-4 h-4 text-[#FFCC00]" }), /* @__PURE__ */ jsx("span", { children: "Estimate Scholarship Fee" })]
											}), /* @__PURE__ */ jsxs("a", {
												href: "tel:+919610892222",
												className: "inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#FFCC00] text-[#280063] font-bold text-sm no-underline shadow-sm",
												children: [/* @__PURE__ */ jsx(PhoneCall, { className: "w-4 h-4" }), /* @__PURE__ */ jsx("span", {
													className: "tabular-nums",
													children: "Fee Helpline: 9610-89-2222"
												})]
											})]
										})
									]
								}), /* @__PURE__ */ jsxs("div", {
									className: "lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-4",
									children: [
										/* @__PURE__ */ jsxs("div", {
											className: "rounded-3xl bg-[#280063] text-white p-6 space-y-2 shadow-md sm:col-span-2",
											children: [
												/* @__PURE__ */ jsx("div", {
													className: "text-xs font-semibold text-[#FFCC00]",
													children: "Two Interest-Free Installments"
												}),
												/* @__PURE__ */ jsx("div", {
													className: "text-2xl font-extrabold text-white",
													children: "Admission + September 1st Week"
												}),
												/* @__PURE__ */ jsx("p", {
													className: "text-[#E0DCFF] text-sm m-0",
													children: "Both tuition and residential hostel charges follow a transparent 50%-50% split schedule."
												})
											]
										}),
										/* @__PURE__ */ jsxs("div", {
											className: "rounded-3xl bg-white border border-[#D8CCFC] p-5 space-y-1",
											children: [/* @__PURE__ */ jsx("div", {
												className: "text-2xl font-extrabold text-[#280063]",
												children: "Up to 100%"
											}), /* @__PURE__ */ jsx("div", {
												className: "text-xs font-semibold text-[#334155]",
												children: "Merit scholarship via P-SAT, Board % & NEET/JEE score"
											})]
										}),
										/* @__PURE__ */ jsxs("div", {
											className: "rounded-3xl bg-[#E0DCFF] border border-[#D8CCFC] p-5 space-y-1",
											children: [/* @__PURE__ */ jsx("div", {
												className: "text-2xl font-extrabold text-[#990100]",
												children: "₹5,000 Kit"
											}), /* @__PURE__ */ jsx("div", {
												className: "text-xs font-semibold text-[#280063]",
												children: "One-time new-admission registration & uniform"
											})]
										})
									]
								})]
							})
						})
					}),
					/* @__PURE__ */ jsx("section", {
						id: "tuition-fees",
						className: "py-14 sm:py-16 bg-[#E0DCFF]/40 border-b border-[#D8CCFC] scroll-mt-16",
						children: /* @__PURE__ */ jsxs("div", {
							className: "max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8",
							children: [
								/* @__PURE__ */ jsxs("div", {
									className: "flex flex-col lg:flex-row lg:items-end justify-between gap-4",
									children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsxs("h2", {
										className: "text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0f172a] m-0",
										children: ["Classroom ", /* @__PURE__ */ jsx("span", {
											className: "text-[#280063]",
											children: "Tuition Fee Structure"
										})]
									}), /* @__PURE__ */ jsx("p", {
										className: "text-[#334155] mt-2 m-0",
										children: "Exact course-wise 1st Installment, 2nd Installment, SMTS (Mentorship & Test Series), and Grand Total."
									})] }), /* @__PURE__ */ jsx("div", {
										className: "inline-flex items-center p-1 rounded-2xl bg-white border border-[#D8CCFC] gap-1 shrink-0",
										children: [
											{
												id: "all",
												label: "All Wings"
											},
											{
												id: "senior",
												label: "NEET & IIT-JEE"
											},
											{
												id: "foundation",
												label: "Classes VI–X"
											}
										].map((tab) => /* @__PURE__ */ jsx("button", {
											type: "button",
											onClick: () => setActiveFilter(tab.id),
											className: `px-4 py-2 rounded-xl text-[13px] font-medium cursor-pointer transition-colors ${activeFilter === tab.id ? "bg-[#280063] text-white" : "text-[#334155] hover:text-[#280063]"}`,
											children: tab.label
										}, tab.id))
									})]
								}),
								/* @__PURE__ */ jsx("div", {
									className: "grid grid-cols-1 lg:grid-cols-2 gap-6",
									children: visiblePrograms.map((prog) => {
										const Icon = prog.icon;
										return /* @__PURE__ */ jsxs("article", {
											className: "rounded-3xl bg-white border border-[#D8CCFC] hover:border-[#280063] p-6 sm:p-8 shadow-sm flex flex-col justify-between gap-5 transition-all",
											children: [/* @__PURE__ */ jsxs("div", {
												className: "space-y-4",
												children: [
													/* @__PURE__ */ jsxs("div", {
														className: "flex flex-wrap items-center justify-between gap-2",
														children: [/* @__PURE__ */ jsxs("span", {
															className: "inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#E0DCFF] text-[#280063] text-[13px] font-medium",
															children: [/* @__PURE__ */ jsx(Icon, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ jsx("span", { children: prog.wing })]
														}), /* @__PURE__ */ jsx("span", {
															className: `px-3.5 py-1 rounded-full text-[13px] font-medium ${prog.badgeStyle}`,
															children: prog.badge
														})]
													}),
													/* @__PURE__ */ jsx("h3", {
														className: "text-xl sm:text-2xl font-bold text-[#0f172a] m-0",
														children: prog.title
													}),
													/* @__PURE__ */ jsxs("div", {
														className: "grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1",
														children: [
															/* @__PURE__ */ jsxs("div", {
																className: "rounded-2xl bg-[#E0DCFF]/45 p-3.5 border border-[#D8CCFC]",
																children: [/* @__PURE__ */ jsx("div", {
																	className: "text-xs font-medium text-[#334155]",
																	children: "1st Installment"
																}), /* @__PURE__ */ jsx("div", {
																	className: "text-base font-extrabold text-[#280063] mt-0.5 tabular-nums",
																	children: prog.firstInstallment
																})]
															}),
															/* @__PURE__ */ jsxs("div", {
																className: "rounded-2xl bg-[#E0DCFF]/45 p-3.5 border border-[#D8CCFC]",
																children: [/* @__PURE__ */ jsx("div", {
																	className: "text-xs font-medium text-[#334155]",
																	children: "2nd (Sept)"
																}), /* @__PURE__ */ jsx("div", {
																	className: "text-base font-extrabold text-[#280063] mt-0.5 tabular-nums",
																	children: prog.secondInstallment
																})]
															}),
															/* @__PURE__ */ jsxs("div", {
																className: "rounded-2xl bg-[#E0DCFF]/45 p-3.5 border border-[#D8CCFC]",
																children: [/* @__PURE__ */ jsx("div", {
																	className: "text-xs font-medium text-[#334155]",
																	children: "Basic + SMTS"
																}), /* @__PURE__ */ jsx("div", {
																	className: "text-base font-extrabold text-[#280063] mt-0.5 tabular-nums",
																	children: prog.basicSmts
																})]
															}),
															/* @__PURE__ */ jsxs("div", {
																className: "rounded-2xl bg-[#280063] text-white p-3.5",
																children: [/* @__PURE__ */ jsx("div", {
																	className: "text-xs font-medium text-[#D8CCFC]",
																	children: "Grand Total"
																}), /* @__PURE__ */ jsx("div", {
																	className: "text-lg font-extrabold text-[#FFCC00] mt-0.5 tabular-nums",
																	children: prog.grandTotal
																})]
															})
														]
													}),
													/* @__PURE__ */ jsx("ul", {
														className: "space-y-2 text-[#334155] list-none p-0 m-0 pt-2",
														children: prog.notes.map((n, idx) => /* @__PURE__ */ jsxs("li", {
															className: "flex items-start gap-2",
															children: [/* @__PURE__ */ jsx(CheckCircle2, { className: "w-4 h-4 text-[#280063] shrink-0 mt-1" }), /* @__PURE__ */ jsx("span", { children: n })]
														}, idx))
													})
												]
											}), /* @__PURE__ */ jsxs("div", {
												className: "pt-2 border-t border-[#E0DCFF] flex items-center justify-between gap-3",
												children: [/* @__PURE__ */ jsx("span", {
													className: "text-xs font-semibold text-[#334155]",
													children: "Eligible for P-SAT & Board Scholarships"
												}), /* @__PURE__ */ jsxs("button", {
													type: "button",
													onClick: () => {
														if (prog.id === "pre-6-8") setCalcProgram("pre-9-10");
														else setCalcProgram(prog.id);
														document.getElementById("scholarship-calculator")?.scrollIntoView({ behavior: "smooth" });
													},
													className: "inline-flex items-center gap-1.5 text-sm font-semibold text-[#280063] hover:underline cursor-pointer",
													children: [/* @__PURE__ */ jsx("span", { children: "Calculate Concession" }), /* @__PURE__ */ jsx(ArrowRight, { className: "w-4 h-4" })]
												})]
											})]
										}, prog.id);
									})
								}),
								/* @__PURE__ */ jsx("div", {
									className: "rounded-3xl bg-white border border-[#D8CCFC] p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6",
									children: /* @__PURE__ */ jsxs("div", {
										className: "flex items-start gap-3.5",
										children: [/* @__PURE__ */ jsx("div", {
											className: "w-10 h-10 rounded-xl bg-[#E0DCFF] text-[#280063] flex items-center justify-center shrink-0",
											children: /* @__PURE__ */ jsx(Info, { className: "w-5 h-5" })
										}), /* @__PURE__ */ jsxs("div", {
											className: "space-y-1",
											children: [/* @__PURE__ */ jsx("h3", {
												className: "text-lg font-bold text-[#0f172a] m-0",
												children: "Registration Kit & Optional School / Board Integrations"
											}), /* @__PURE__ */ jsxs("p", {
												className: "text-[#334155] m-0",
												children: [
													"Mandatory new-admission ",
													/* @__PURE__ */ jsx("strong", { children: "Coaching Registration Fee is ₹5,000" }),
													" (includes uniform kit). Optional school/college integrations as applicable: CBSE School registration (~₹25,000/yr), Direct Board processing (~₹10,000), or Prince College registration (~₹17,000/yr)."
												]
											})]
										})]
									})
								})
							]
						})
					}),
					/* @__PURE__ */ jsx("section", {
						id: "hostel-fees",
						className: "py-14 sm:py-16 bg-white scroll-mt-16",
						children: /* @__PURE__ */ jsxs("div", {
							className: "max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8",
							children: [/* @__PURE__ */ jsxs("div", {
								className: "max-w-2xl space-y-2",
								children: [
									/* @__PURE__ */ jsxs("div", {
										className: "inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E0DCFF] text-[#280063] text-[13px] font-medium",
										children: [/* @__PURE__ */ jsx(BedDouble, { className: "w-4 h-4 text-[#990100]" }), /* @__PURE__ */ jsx("span", { children: "Residential Care • Boys & Girls Separate Campuses" })]
									}),
									/* @__PURE__ */ jsxs("h2", {
										className: "text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0f172a] m-0",
										children: ["Hostel & Boarding ", /* @__PURE__ */ jsx("span", {
											className: "text-[#280063]",
											children: "Fee Structure"
										})]
									}),
									/* @__PURE__ */ jsx("p", {
										className: "text-[#334155] m-0",
										children: "Hostel fees are also split cleanly into two installments at admission and September 1st week."
									})
								]
							}), /* @__PURE__ */ jsx("div", {
								className: "grid grid-cols-1 lg:grid-cols-3 gap-6",
								children: HOSTEL_TIERS.map((tierCard) => /* @__PURE__ */ jsx("div", {
									className: `rounded-3xl p-6 sm:p-7 flex flex-col justify-between gap-5 border ${tierCard.highlight ? "bg-[#280063] text-white border-[#280063] shadow-lg" : "bg-white text-[#0f172a] border-[#D8CCFC]"}`,
									children: /* @__PURE__ */ jsxs("div", {
										className: "space-y-4",
										children: [
											/* @__PURE__ */ jsx("div", {
												className: "flex items-center justify-between text-xs font-semibold",
												children: /* @__PURE__ */ jsxs("span", {
													className: tierCard.highlight ? "text-[#FFCC00]" : "text-[#990100]",
													children: [
														tierCard.firstInst,
														" • ",
														tierCard.secondInst
													]
												})
											}),
											/* @__PURE__ */ jsx("h3", {
												className: `text-xl font-bold m-0 ${tierCard.highlight ? "text-white" : "text-[#0f172a]"}`,
												children: tierCard.title
											}),
											/* @__PURE__ */ jsx("div", {
												className: `text-2xl sm:text-3xl font-extrabold tabular-nums ${tierCard.highlight ? "text-[#FFCC00]" : "text-[#280063]"}`,
												children: tierCard.total
											}),
											/* @__PURE__ */ jsx("ul", {
												className: `space-y-2.5 list-none p-0 m-0 pt-3 border-t ${tierCard.highlight ? "border-white/15 text-[#E0DCFF]" : "border-[#E0DCFF] text-[#334155]"}`,
												children: tierCard.features.map((feat, idx) => /* @__PURE__ */ jsxs("li", {
													className: "flex items-start gap-2",
													children: [/* @__PURE__ */ jsx(CheckCircle2, { className: `w-4 h-4 shrink-0 mt-1 ${tierCard.highlight ? "text-[#FFCC00]" : "text-[#280063]"}` }), /* @__PURE__ */ jsx("span", { children: feat })]
												}, idx))
											})
										]
									})
								}, tierCard.title))
							})]
						})
					}),
					/* @__PURE__ */ jsx("section", {
						id: "scholarship-calculator",
						className: "py-14 sm:py-16 bg-[#E0DCFF]/45 border-y border-[#D8CCFC] scroll-mt-16",
						children: /* @__PURE__ */ jsx("div", {
							className: "max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8",
							children: /* @__PURE__ */ jsxs("div", {
								className: "rounded-3xl bg-white border-2 border-[#280063] p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center shadow-sm",
								children: [/* @__PURE__ */ jsxs("div", {
									className: "lg:col-span-7 space-y-5",
									children: [
										/* @__PURE__ */ jsxs("span", {
											className: "inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FFCC00] text-[#280063] text-[13px] sm:text-sm font-medium",
											children: [/* @__PURE__ */ jsx(Award, { className: "w-4 h-4" }), /* @__PURE__ */ jsx("span", { children: "Interactive Scholarship Estimator" })]
										}),
										/* @__PURE__ */ jsxs("h2", {
											className: "text-2xl sm:text-3xl font-extrabold text-[#0f172a] m-0",
											children: ["Check Your ", /* @__PURE__ */ jsx("span", {
												className: "text-[#280063]",
												children: "P-SAT & Board Merit Concession"
											})]
										}),
										/* @__PURE__ */ jsxs("p", {
											className: "text-[#334155] m-0",
											children: [
												"Scholarships up to ",
												/* @__PURE__ */ jsx("strong", { children: "100% Tuition Waiver" }),
												" are offered across NEET, JEE percentiles, Class 10th/12th Board marks (RBSE/CBSE), Prince Olympiad, and P-SAT evaluations."
											]
										}),
										/* @__PURE__ */ jsxs("div", {
											className: "space-y-2",
											children: [/* @__PURE__ */ jsx("div", {
												className: "text-sm font-semibold text-[#0f172a]",
												children: "Select Coaching Program:"
											}), /* @__PURE__ */ jsx("div", {
												className: "flex flex-wrap gap-2",
												children: TUITION_PROGRAMS.slice(0, 3).map((pItem) => /* @__PURE__ */ jsxs("button", {
													type: "button",
													onClick: () => setCalcProgram(pItem.id),
													className: `px-4 py-2 rounded-xl text-[13px] font-medium cursor-pointer border transition-colors ${calcProgram === pItem.id ? "bg-[#280063] text-white border-[#280063]" : "bg-white text-[#280063] border-[#D8CCFC] hover:bg-[#E0DCFF]"}`,
													children: [
														pItem.wing,
														" (",
														pItem.grandTotal,
														")"
													]
												}, pItem.id))
											})]
										}),
										/* @__PURE__ */ jsxs("div", {
											className: "space-y-2 pt-2",
											children: [
												/* @__PURE__ */ jsxs("div", {
													className: "flex items-center justify-between text-sm font-semibold",
													children: [/* @__PURE__ */ jsx("span", {
														className: "text-[#0f172a]",
														children: "Class 10th / 12th Board or P-SAT % Score:"
													}), /* @__PURE__ */ jsxs("span", {
														className: "text-lg font-extrabold text-[#990100] tabular-nums",
														children: [meritScore, "%"]
													})]
												}),
												/* @__PURE__ */ jsx("input", {
													type: "range",
													min: "75",
													max: "99",
													value: meritScore,
													onChange: (e) => setMeritScore(Number(e.target.value)),
													className: "w-full accent-[#280063] cursor-pointer"
												}),
												/* @__PURE__ */ jsxs("div", {
													className: "flex justify-between text-xs text-[#334155] font-medium",
													children: [
														/* @__PURE__ */ jsx("span", { children: "75% (Baseline)" }),
														/* @__PURE__ */ jsx("span", { children: "90% (Platinum)" }),
														/* @__PURE__ */ jsx("span", { children: "97%+ (Elite Waiver)" })
													]
												})
											]
										})
									]
								}), /* @__PURE__ */ jsxs("div", {
									className: "lg:col-span-5 rounded-3xl bg-[#280063] text-white p-6 sm:p-8 space-y-5",
									children: [
										/* @__PURE__ */ jsxs("div", {
											className: "flex items-center justify-between border-b border-white/15 pb-4",
											children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("div", {
												className: "text-xs font-medium text-[#D8CCFC]",
												children: "Estimated Merit Bracket"
											}), /* @__PURE__ */ jsx("div", {
												className: "text-lg font-bold text-[#FFCC00] mt-0.5",
												children: tier.label
											})] }), /* @__PURE__ */ jsxs("span", {
												className: "px-3.5 py-1 rounded-full bg-[#FFCC00] text-[#280063] text-sm font-bold tabular-nums",
												children: [tier.pct, "% OFF"]
											})]
										}),
										/* @__PURE__ */ jsxs("div", {
											className: "space-y-3 text-sm",
											children: [
												/* @__PURE__ */ jsxs("div", {
													className: "flex items-center justify-between",
													children: [/* @__PURE__ */ jsx("span", {
														className: "text-[#E0DCFF]",
														children: "Base Program Fee:"
													}), /* @__PURE__ */ jsx("span", {
														className: "font-semibold text-white tabular-nums",
														children: formatInr(selectedProg.numericBase)
													})]
												}),
												/* @__PURE__ */ jsxs("div", {
													className: "flex items-center justify-between",
													children: [/* @__PURE__ */ jsx("span", {
														className: "text-[#E0DCFF]",
														children: "Estimated Scholarship Savings:"
													}), /* @__PURE__ */ jsxs("span", {
														className: "font-bold text-[#FFCC00] tabular-nums",
														children: ["- ", formatInr(estSavings)]
													})]
												}),
												/* @__PURE__ */ jsxs("div", {
													className: "pt-3 border-t border-white/15 flex items-center justify-between",
													children: [/* @__PURE__ */ jsx("span", {
														className: "font-semibold text-white",
														children: "Estimated Net Fee:"
													}), /* @__PURE__ */ jsx("span", {
														className: "text-2xl font-extrabold text-[#FFCC00] tabular-nums",
														children: formatInr(estNetPayable)
													})]
												})
											]
										}),
										/* @__PURE__ */ jsxs("div", {
											className: "pt-1 flex flex-col sm:flex-row gap-2.5",
											children: [/* @__PURE__ */ jsxs(Link, {
												href: `${basePath}/contact`,
												className: "flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#FFCC00] text-[#280063] font-bold text-sm no-underline",
												children: [/* @__PURE__ */ jsx("span", { children: "Claim Official Waiver" }), /* @__PURE__ */ jsx(ArrowRight, { className: "w-4 h-4" })]
											}), /* @__PURE__ */ jsx(Link, {
												href: `${basePath}/jaipur`,
												className: "inline-flex items-center justify-center px-4 py-3 rounded-xl bg-white/10 text-white text-sm font-medium no-underline border border-white/20",
												children: /* @__PURE__ */ jsx("span", { children: "Jaipur Desk" })
											})]
										})
									]
								})]
							})
						})
					}),
					/* @__PURE__ */ jsx(PcpFaqSection, {
						items: FEE_FAQS,
						categories: FEE_FAQ_CATEGORIES,
						bgClass: "bg-white",
						showTrustHighlights: true,
						title: /* @__PURE__ */ jsxs(Fragment, { children: [
							"Fee Structure —",
							" ",
							/* @__PURE__ */ jsx("span", {
								className: "text-[#280063] underline decoration-[#FFCC00] decoration-4 underline-offset-4",
								children: "Frequently Asked Questions"
							})
						] }),
						subtitle: "Clear answers about installments, SMTS charges, hostel options, optional school fees, and P-SAT merit concessions."
					})
				]
			}),
			/* @__PURE__ */ jsx(BlogFooter, {})
		]
	});
}
//#endregion
export { FeeStructure as default };
