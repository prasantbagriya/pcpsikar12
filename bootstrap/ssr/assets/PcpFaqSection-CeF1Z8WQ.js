import { t as __exportAll } from "./rolldown-runtime-D7D4PA-g.js";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, CheckCircle2, ChevronDown, PhoneCall, Search } from "lucide-react";
//#region resources/js/Pages/HomeComponents/PcpFaqSection.jsx
var PcpFaqSection_exports = /* @__PURE__ */ __exportAll({ default: () => PcpFaqSection });
function PcpFaqSection({ items = null, categories: propCategories = null, title = null, subtitle = null, bgClass = "bg-white", showTrustHighlights = true } = {}) {
	const [openIndex, setOpenIndex] = useState(0);
	const [activeCategory, setActiveCategory] = useState("all");
	const sectionRef = useRef(null);
	useEffect(() => {
		const root = sectionRef.current;
		if (!root) return;
		const targets = root.querySelectorAll(".reveal-scroll");
		if (!targets.length) return;
		if (typeof IntersectionObserver === "undefined") {
			targets.forEach((el) => el.classList.add("is-revealed"));
			return;
		}
		const observer = new IntersectionObserver((entries) => {
			entries.forEach((entry) => {
				if (entry.isIntersecting) {
					entry.target.classList.add("is-revealed");
					observer.unobserve(entry.target);
				}
			});
		}, {
			threshold: .05,
			rootMargin: "0px 0px -10px 0px"
		});
		targets.forEach((el) => observer.observe(el));
		const timer = setTimeout(() => {
			targets.forEach((el) => el.classList.add("is-revealed"));
		}, 400);
		return () => {
			clearTimeout(timer);
			observer.disconnect();
		};
	}, [activeCategory]);
	const categories = propCategories || [
		{
			id: "all",
			label: "All Questions"
		},
		{
			id: "admissions",
			label: "Admissions & Fees"
		},
		{
			id: "academics",
			label: "NEET & JEE Academics"
		},
		{
			id: "hostel",
			label: "Hostels & Campus"
		}
	];
	const faqs = items || [
		{
			category: "academics",
			q: "What makes Sikar Rajasthan's premier coaching and education hub?",
			a: "Sikar has emerged as India's leading alternative to overcrowded coaching cities. It offers a distraction-free environment, disciplined residential campuses, 12-hour continuous faculty doubt resolution desks, and proven top national ranks including All India Rank 1 in NEET-UG and AIR 225 in JEE Advanced directly from classroom batches."
		},
		{
			category: "admissions",
			q: "How to compare and choose the best coaching institute in Sikar?",
			a: "When comparing coaching institutes in Sikar, look for: 1) Verified classroom results (single-institute selections, not distance learning); 2) Permanent, full-time faculty from IITs/NITs; 3) Daily one-on-one faculty doubt desks; 4) Transparent fee structures with merit scholarships; and 5) Disciplined in-house AC residential hostels with round-the-clock mentorship."
		},
		{
			category: "admissions",
			q: "Does PCP offer scholarships on coaching fees?",
			a: "Yes! Deserving and meritorious students can secure up to 100% scholarship on tuition fees through the annual Prince Olympiad, the P-SAT (PCP Scholarship cum Admission Test), and high marks in Class 10th or 12th Board exams. Over ₹5+ Crores worth of academic scholarships are distributed every academic session."
		},
		{
			category: "academics",
			q: "What courses and integrated school programs are offered?",
			a: "PCP offers comprehensive classroom programs for: 1) NEET-UG (Classes 11th, 12th & 12th Pass Droppers); 2) IIT-JEE Main + Advanced (Classes 11th, 12th & Repeaters); 3) Pre-Foundation (Classes 7th to 10th for Olympiads, NTSE & STSE); and 4) School-Integrated Programs combining CBSE/RBSE board education with national competitive coaching under one roof."
		},
		{
			category: "hostel",
			q: "What are the hostel, boarding, and dining facilities for outside students?",
			a: "PCP features dedicated, state-of-the-art residential hostel wings separately for boys and girls within secured gated campuses. Hostels include air-conditioned rooms, 24/7 CCTV surveillance, resident faculty wardens, supervised night study sessions, and pure vegetarian dining halls serving 4 nutritious meals daily."
		},
		{
			category: "academics",
			q: "How does the 12-Hour Continuous Faculty Doubt Desk system work?",
			a: "Unlike typical institutes where students struggle to find teachers after lectures, PCP operates dedicated continuous doubt resolution counters from 8:00 AM to 8:00 PM. Experienced Kota and Sikar HODs sit one-on-one with students to clarify conceptual doubts, numerical problem-solving, and test desk analyses."
		},
		{
			category: "academics",
			q: "What is PCP's selection ratio record compared to Kota coachings?",
			a: "PCP holds the highest selection efficiency ratio in North India: 1 out of every 4 students qualifies for JEE Advanced, and 1 out of every 5 students secures a Government MBBS seat in NEET. Over 1,000+ classroom students achieved government medical college selections in 2024-2026 alone."
		},
		{
			category: "hostel",
			q: "How can parents monitor their child's academic attendance and test progress?",
			a: "Parents receive automated real-time SMS alerts and mobile app updates following every weekly OMR test desk. Detailed performance analytics cover subject-wise percentile, All India Rank predictions, classroom attendance records, and personal teacher feedback."
		},
		{
			category: "admissions",
			q: "What is the admission procedure and batch commencement schedule for 2026-27?",
			a: "Admissions for Target (12th Pass), Foundation (11th & 12th), and Pre-Foundation batches commence from January 2026. Direct admission is available through academic merit or P-SAT scholarship percentiles. New batches start weekly in April, May, and June."
		},
		{
			category: "admissions",
			q: "What is the fee installment policy and scholarship criteria?",
			a: "Fees can be deposited in convenient interest-free installments throughout the academic year. Merit concessions are directly mapped to Class 10/12 board percentages and P-SAT scores, with immediate concession certificates provided at the admission desk."
		},
		{
			category: "hostel",
			q: "Are there separate residential hostel wings and study halls for girls?",
			a: "Yes. PCP provides 100% independent, gated girls' hostel wings managed exclusively by female wardens and security personnel. It includes in-house study libraries, dedicated medical care rooms, biometric attendance, and strict visitor verification."
		},
		{
			category: "hostel",
			q: "What medical support and recreational facilities are available on campus?",
			a: "The campus houses a 24/7 medical infirmary with visiting doctors and an on-campus ambulance. To keep students mentally sharp and energized, campuses include green sports grounds for cricket, basketball, badminton, and yoga sessions."
		}
	];
	const filteredFaqs = activeCategory === "all" ? faqs : faqs.filter((f) => f.category === activeCategory);
	const toggleFaq = (idx) => {
		setOpenIndex(openIndex === idx ? null : idx);
	};
	const faqSchema = {
		"@context": "https://schema.org",
		"@type": "FAQPage",
		"mainEntity": faqs.map((item) => ({
			"@type": "Question",
			"name": item.q || item.question,
			"acceptedAnswer": {
				"@type": "Answer",
				"text": item.a || item.answer
			}
		}))
	};
	return /* @__PURE__ */ jsxs("section", {
		ref: sectionRef,
		id: "faq-section",
		className: `relative pt-10 sm:pt-14 pb-12 sm:pb-16 ${bgClass} text-slate-900 overflow-x-clip no-contain font-sans select-none`,
		children: [
			/* @__PURE__ */ jsx("div", { className: "absolute top-1/2 -left-20 -translate-y-1/2 w-80 sm:w-96 h-80 sm:h-96 bg-purple-200/20 rounded-full blur-[110px] pointer-events-none" }),
			/* @__PURE__ */ jsx("div", { className: "absolute top-1/2 -right-20 -translate-y-1/2 w-80 sm:w-96 h-80 sm:h-96 bg-purple-200/20 rounded-full blur-[110px] pointer-events-none" }),
			/* @__PURE__ */ jsx("script", {
				type: "application/ld+json",
				dangerouslySetInnerHTML: { __html: JSON.stringify(faqSchema) }
			}),
			/* @__PURE__ */ jsx("div", {
				className: "relative z-10 w-full max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-8",
				children: /* @__PURE__ */ jsxs("div", {
					className: "grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start relative",
					children: [/* @__PURE__ */ jsxs("div", {
						className: "lg:col-span-5 lg:sticky lg:top-28 self-start space-y-5",
						children: [
							/* @__PURE__ */ jsxs("div", {
								className: "reveal-scroll is-revealed",
								children: [/* @__PURE__ */ jsx("h2", {
									className: "text-3xl sm:text-4xl lg:text-[42px] font-black text-slate-900 tracking-tight leading-tight",
									children: title || /* @__PURE__ */ jsxs(Fragment, { children: [
										"Frequently Asked",
										" ",
										/* @__PURE__ */ jsx("span", {
											className: "text-[#280063] underline decoration-[#280063]/40 decoration-4 underline-offset-4",
											children: "Questions"
										})
									] })
								}), /* @__PURE__ */ jsx("p", {
									className: "mt-3 text-sm sm:text-base text-slate-600 leading-relaxed font-normal",
									children: subtitle || "Everything you need to know about coaching admissions, fee structures, residential hostels, faculty mentorship, and competitive preparation in Sikar."
								})]
							}),
							/* @__PURE__ */ jsx("div", {
								className: "reveal-scroll is-revealed flex flex-wrap gap-2 pt-1",
								children: categories.map((cat) => {
									return /* @__PURE__ */ jsx("button", {
										type: "button",
										onClick: () => {
											setActiveCategory(cat.id);
											setOpenIndex(0);
										},
										className: `px-3.5 py-1.5 rounded-full text-[13px] font-medium transition-all duration-200 cursor-pointer ${activeCategory === cat.id ? "bg-[#280063] text-white shadow-xs" : "bg-white border border-purple-200/90 text-slate-700 hover:border-[#280063] hover:text-[#280063]"}`,
										children: cat.label
									}, cat.id);
								})
							}),
							/* @__PURE__ */ jsxs("div", {
								className: "reveal-scroll is-revealed rounded-2xl p-5 sm:p-6 bg-white border border-purple-200/90 shadow-[0_10px_30px_-10px_rgba(46,8,84,0.08)] flex flex-col sm:flex-row items-start gap-4",
								children: [/* @__PURE__ */ jsx("div", {
									className: "w-12 h-12 rounded-xl bg-purple-100 flex items-center justify-center shrink-0 text-[#280063] shadow-2xs",
									children: /* @__PURE__ */ jsx(Search, { className: "w-6 h-6 text-[#280063]" })
								}), /* @__PURE__ */ jsxs("div", {
									className: "flex-1",
									children: [
										/* @__PURE__ */ jsx("h3", {
											className: "font-bold text-slate-900 text-base mb-1",
											children: "Still have questions?"
										}),
										/* @__PURE__ */ jsx("p", {
											className: "text-sm text-slate-600 mb-4 leading-relaxed font-normal",
											children: "Chat with senior educational counselors for personalized guidance on courses, batch selection, and campus visits."
										}),
										/* @__PURE__ */ jsxs("div", {
											className: "flex flex-wrap items-center gap-2.5",
											children: [/* @__PURE__ */ jsxs("a", {
												href: "/contact",
												className: "inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#280063] hover:bg-[#360082] text-white font-semibold text-[13px] shadow-sm transition-all",
												children: [/* @__PURE__ */ jsx("span", { children: "Contact Support" }), /* @__PURE__ */ jsx(ArrowRight, { className: "w-3.5 h-3.5 text-purple-200" })]
											}), /* @__PURE__ */ jsxs("a", {
												href: "tel:9610892222",
												className: "inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-purple-50 hover:bg-purple-100 text-[#280063] font-medium text-[13px] border border-purple-200/80 transition-colors",
												children: [/* @__PURE__ */ jsx(PhoneCall, { className: "w-3.5 h-3.5 text-[#280063]" }), /* @__PURE__ */ jsx("span", { children: "9610-89-2222" })]
											})]
										})
									]
								})]
							}),
							showTrustHighlights && /* @__PURE__ */ jsxs("div", {
								className: "reveal-scroll is-revealed pt-1 flex flex-col gap-2",
								children: [/* @__PURE__ */ jsxs("div", {
									className: "flex items-center gap-2 text-[13px] text-slate-700 font-medium",
									children: [/* @__PURE__ */ jsx(CheckCircle2, { className: "w-4 h-4 text-emerald-600 shrink-0" }), /* @__PURE__ */ jsx("span", { children: "100% Transparent Fee & Scholarship Guidelines" })]
								}), /* @__PURE__ */ jsxs("div", {
									className: "flex items-center gap-2 text-[13px] text-slate-700 font-medium",
									children: [/* @__PURE__ */ jsx(CheckCircle2, { className: "w-4 h-4 text-emerald-600 shrink-0" }), /* @__PURE__ */ jsx("span", { children: "Verified Classroom Student Results (AIR 1 NEET, AIR 225 JEE)" })]
								})]
							})
						]
					}), /* @__PURE__ */ jsx("div", {
						className: "lg:col-span-7 space-y-2.5",
						children: filteredFaqs.map((faq, index) => {
							const isOpen = openIndex === index;
							return /* @__PURE__ */ jsx("div", {
								className: "reveal-scroll is-revealed",
								style: { transitionDelay: `${index * 40}ms` },
								children: /* @__PURE__ */ jsxs("div", {
									className: `group rounded-2xl transition-all duration-300 border ${isOpen ? "bg-white border-[#280063] ring-2 ring-purple-100/90 shadow-md shadow-purple-500/5" : "bg-white/80 border-purple-100/90 hover:border-purple-300 hover:bg-white shadow-2xs"}`,
									children: [/* @__PURE__ */ jsxs("button", {
										type: "button",
										className: "w-full px-4 py-3 sm:px-5 sm:py-3.5 flex items-center justify-between text-left focus:outline-none focus:ring-0 border-none bg-transparent cursor-pointer",
										onClick: () => toggleFaq(index),
										"aria-expanded": isOpen,
										children: [/* @__PURE__ */ jsx("span", {
											className: `font-semibold text-sm sm:text-[15px] pr-4 transition-colors duration-200 ${isOpen ? "text-[#280063] font-bold" : "text-slate-800 group-hover:text-[#280063]"}`,
											children: faq.q || faq.question
										}), /* @__PURE__ */ jsx("div", {
											className: `shrink-0 w-8 h-8 sm:w-9 sm:h-9 rounded-full flex items-center justify-center transition-all duration-300 ${isOpen ? "bg-[#280063] text-white rotate-180 shadow-xs" : "bg-purple-50 text-[#280063] group-hover:bg-purple-100"}`,
											children: /* @__PURE__ */ jsx(ChevronDown, { className: "w-4 h-4 sm:w-4.5 sm:h-4.5" })
										})]
									}), /* @__PURE__ */ jsx("div", {
										className: `overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"}`,
										children: /* @__PURE__ */ jsxs("div", {
											className: "px-4 pb-3.5 sm:px-5 sm:pb-4 pt-0.5",
											children: [/* @__PURE__ */ jsx("div", { className: "w-full h-px bg-purple-50 mb-2" }), /* @__PURE__ */ jsx("p", {
												className: "text-slate-700 text-sm leading-relaxed font-normal m-0",
												children: faq.a || faq.answer
											})]
										})
									})]
								})
							}, index);
						})
					})]
				})
			})
		]
	});
}
//#endregion
export { PcpFaqSection_exports as n, PcpFaqSection as t };
