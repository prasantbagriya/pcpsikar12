import { t as SeoMeta } from "./SeoMeta-DZtUMvKs.js";
import { n as GlobalNavbar } from "./GlobalNavbar-_XrXg-g1.js";
import { t as BlogFooter } from "./BlogFooter-Dl-hSht2.js";
import { t as PcpFaqSection } from "./PcpFaqSection-CeF1Z8WQ.js";
import { t as QuorumStickySection } from "./QuorumStickySection-iVT-nFBn.js";
import { Link, useForm } from "@inertiajs/react";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { useState } from "react";
import { ArrowRight, ArrowUpRight, Award, BookOpen, Building2, CheckCircle2, Clock, Compass, GraduationCap, Mail, MapPin, Phone, PhoneCall, Quote, Send, ShieldCheck, Sparkles, Star, Stethoscope, Trophy, Users } from "lucide-react";
//#region resources/js/Pages/Static/Jaipur.jsx
var JAIPUR_KEY_HIGHLIGHTS = [
	"AIR-1 in NEET-UG (720/720)",
	"1:5 Selection Ratio in NEET",
	"1:3 Selection Ratio in JEE",
	"Discipline is the Key",
	"India’s Best Permanent Faculty",
	"Personalised Mentorship Guidance",
	"Customised Study Material",
	"12 Hours Daily Doubt Counters"
];
var JAIPUR_COURSES = [
	{
		id: "neet-ug",
		wing: "Medical Entrance Wing",
		title: "NEET-UG Medical Division",
		classes: "Class XI, XII (Integrated) & Target / Repeater (XIII)",
		badge: "AIR-1 Proven Pedagogy",
		badgeStyle: "bg-[#990100] text-white",
		icon: Stethoscope,
		summary: "Complete NCERT line-by-line mastery across Physics, Chemistry, Botany, and Zoology taught by Sikar’s senior Doctor & medical faculty team right at Gopalpura Bypass.",
		highlights: [
			"Daily NCERT revision drills & OMR speed calibration tests",
			"12-hour continuous faculty doubt counters (8:00 AM – 8:00 PM)",
			"Weekly AIIMS-level cumulative mock exams with error diary audits"
		],
		href: "/courses/neet-ug",
		ctaLabel: "Explore NEET-UG Program"
	},
	{
		id: "iit-jee",
		wing: "Engineering Wing",
		title: "IIT-JEE (Main + Advanced)",
		classes: "Class XI, XII & Super-50 Dropper / Target Batch",
		badge: "1:3 JEE Selection Track",
		badgeStyle: "bg-[#FFCC00] text-[#280063]",
		icon: GraduationCap,
		summary: "High-intensity engineering coaching led by permanent IITian & NITian faculties, focused on early January Session-1 syllabus completion and multi-concept Advanced problem solving.",
		highlights: [
			"Curated Daily Practice Problems (DPPs) & modular workbooks",
			"Simulated NTA CBT online + offline test series analysis",
			"Small supervised mentor cohorts for top percentile conversion"
		],
		href: "/Best-Coaching-for-JEE-in-Sikar",
		ctaLabel: "Explore IIT-JEE Program"
	},
	{
		id: "pre-foundation",
		wing: "Early Foundation Wing",
		title: "Pre-Foundation Care Programme",
		classes: "Students Moving to Classes 7th, 8th, 9th & 10th",
		badge: "Olympiads + Boards",
		badgeStyle: "bg-[#E0DCFF] text-[#280063]",
		icon: Compass,
		summary: "Scientific early-stage aptitude development aligning school Board mastery with National Science/Math Olympiads (IOQM, NSEJS), NTSE, STSE, and future NEET/JEE tracks.",
		highlights: [
			"Conceptual Science & Mathematics bridge modules alongside school",
			"Regular scholarship assessments through P-SAT & Prince Olympiad",
			"Personal mentor tracking & periodic student-parent counseling"
		],
		href: "/courses/pre-foundation",
		ctaLabel: "Explore Pre-Foundation"
	}
];
var JAIPUR_FACILITIES_ITEMS = [
	{
		category: "Gopalpura Classrooms",
		indexLabel: "01 / CAMPUS",
		title: "Advanced & Fully Equipped AC Classrooms",
		summary: "Centrally air-conditioned, acoustic smart classrooms at Balaji Tower, Gopalpura Bypass bring the distraction-free, laser-focused Sikar classroom environment to Jaipur.",
		metric: "Smart AC Rooms",
		metricLabel: "Metro & Bypass connected center",
		image: "/uploads/pcp/pcp_classroom_smart_board.png",
		linkLabel: "Explore Jaipur Courses",
		linkHref: "#jaipur-courses"
	},
	{
		category: "12-Hour Doubt Desks",
		indexLabel: "02 / DOUBTS",
		title: "12-Hour Continuous Faculty Doubt Counters",
		summary: "Permanent resident subject faculties man dedicated counters continuously from 8:00 AM to 8:00 PM so every student resolves Physics, Chemistry, Biology & Math doubts the same day.",
		metric: "8 AM – 8 PM",
		metricLabel: "Same-day one-on-one resolution",
		image: "/uploads/pcp/pcp_doubt_counter_mentoring.png",
		linkLabel: "Book Campus Visit",
		linkHref: "#jaipur-visit"
	},
	{
		category: "16-Hr Routine & Library",
		indexLabel: "03 / DISCIPLINE",
		title: "Digital Libraries & 16-Hour Guided Study Routine",
		summary: "Structured daily academic scheduling backed by quiet digital and physical self-study libraries builds unbeatable consistency from classroom hours into evening revision.",
		metric: "16-Hr Blueprint",
		metricLabel: "Digital library & reading discipline",
		image: "/uploads/pcp/pcp_hostel_study_room.png",
		linkLabel: "See Study System",
		linkHref: "#jaipur-why-choose"
	},
	{
		category: "Study Material & Tests",
		indexLabel: "04 / P-AITS",
		title: "Customised Study Material & Mock Test Series",
		summary: "Custom-curated Sikar DPPs, NCERT line-by-line modules, and weekly P-AITS CBT/OMR mock tests calibrated precisely to student performance keep All-India rank progress transparent.",
		metric: "P-AITS Mocks",
		metricLabel: "Performance-tuned sheets & test analytics",
		image: "/uploads/pcp/student_writing_exam.jpg",
		linkLabel: "Explore National Results",
		linkHref: "#jaipur-results"
	},
	{
		category: "Residential, Sports & Security",
		indexLabel: "05 / HOLISTIC",
		title: "Hostel Guidance, Sports Wellness & Priority Campus Security",
		summary: "Just like Sikar’s integrated Classes + Hostel + Mess + Sports ecosystem, our Gopalpura desk assists families with verified nearby residential hostels while enforcing biometric security & stress-free wellness.",
		metric: "Priority Care",
		metricLabel: "Safe monitored ecosystem & verified stay guidance",
		image: "/uploads/pcp/PCPjaipur.jpg",
		linkLabel: "View Fee Structure",
		linkHref: "/fee-structure"
	}
];
var JAIPUR_EIGHT_FACILITIES = [
	"Advanced & Fully Equipped Classrooms",
	"Digital Libraries & Self-Study Hubs",
	"16 Hours Structured Study Routine",
	"12 Hours Continuous Doubt Counters",
	"Classes + Verified Hostel + Mess Ecosystem",
	"Sports Grounds, Coaches & Holistic Wellness",
	"Customised Study Material & Mock Tests",
	"Biometric & Campus Security is Priority"
];
var WHY_CHOOSE_PCP_JAIPUR = [
	{
		step: "01",
		title: "Discipline is the Top Priority",
		desc: "Zero-distraction classroom protocols, punctual biometric tracking, and structured attendance keep every aspirant focused throughout the session."
	},
	{
		step: "02",
		title: "16 Hours Guided Study Routine",
		desc: "Balanced classroom lectures, supervised practice slots, and structured self-study time eliminate wasted hours and late-night cramming."
	},
	{
		step: "03",
		title: "Performance-Customised Study Material",
		desc: "Targeted DPPs, error logs, and concept sheets adapt continuously to each student’s test score trajectory."
	},
	{
		step: "04",
		title: "Close Monitoring & Individual Care",
		desc: "Dedicated faculty mentors review test analytics student-by-student and coordinate regularly with parents."
	},
	{
		step: "05",
		title: "Stress-Free Classrooms & Mental Ability",
		desc: "Concept-first clarity paired with aptitude workshops strengthens confidence, speed, and exam temperament under pressure."
	},
	{
		step: "06",
		title: "NEET AIR-1 Team & Highest Ratio",
		desc: "Taught by the exact Sikar academic leadership behind NEET AIR 1 (720/720), 1:5 NEET ratio, and 1:3 JEE selection outcomes."
	}
];
var SIKAR_LEGACY_PROOF = [
	{
		name: "Devesh Joshi",
		rank: "AIR 1 (720/720)",
		exam: "NEET-UG 2024",
		note: "All India Rank 1 Perfect Score • AIIMS New Delhi",
		image: "/uploads/pcp/NEET2024.jpg",
		href: "/results/neet"
	},
	{
		name: "Vivek Gupta",
		rank: "AIR 225",
		exam: "JEE Advanced 2026",
		note: "Sikar Coaching Topper • IIT Bombay CS Track",
		image: "/uploads/pcp/JeeAdv-2026.jpg",
		href: "/results/jee-advanced"
	},
	{
		name: "Navdeep Mann",
		rank: "99.9768 %tile",
		exam: "JEE Main 2026",
		note: "Sikar Topper Alongside Class XII Boards",
		image: "/uploads/pcp/JeeMain2026.png",
		href: "/results/jee-mains/2026"
	},
	{
		name: "Saurabh Agarwal",
		rank: "AIR 87",
		exam: "RE-NEET 2026",
		note: "Top-100 All-India Rank • AIIMS New Delhi",
		image: "/uploads/pcp/Neet-2026.jpg",
		href: "/results/neet"
	}
];
var JAIPUR_TESTIMONIALS = [
	{
		name: "Devesh Joshi • AIR-1 (720/720), NEET 2024",
		tag: "National Topper",
		quote: "PCP Sikar played an important role in my success. The experienced teachers and precise guidance here helped me get AIR-1 in NEET. Now PCP Jaipur will also become an excellent option for JEE and NEET."
	},
	{
		name: "Rohan Sharma • 710/720, NEET 2024",
		tag: "AIIMS Scholar",
		quote: "The course and test series of PCP Sikar helped me score 710/720. The personal guidance of the teachers here helped me succeed. PCP Jaipur brings this exact excellence to aspirants right in Jaipur."
	},
	{
		name: "Sajid Khan • 710/720, NEET 2024",
		tag: "Medical Ranker",
		quote: "PCP Sikar gave me the right guidance, structured DPPs, and continuous doubt support to score 710/720 in NEET. PCP Jaipur gives students the exact same classroom quality and discipline as Sikar."
	},
	{
		name: "Rajesh Sharma • Parent (Mansarovar, Jaipur)",
		tag: "Gopalpura Parent",
		quote: "Now our children can get Sikar’s strict routine, daily 8 AM to 8 PM doubt counters, and regular parent test progress updates right at Gopalpura Bypass without relocating away from home."
	}
];
var JAIPUR_FAQ_CATEGORIES = [
	{
		id: "all",
		label: "All Questions"
	},
	{
		id: "batches",
		label: "Batches & Courses"
	},
	{
		id: "campus",
		label: "Gopalpura Center"
	},
	{
		id: "admissions",
		label: "Fees & Scholarships"
	}
];
var JAIPUR_FAQS = [
	{
		category: "campus",
		q: "Where is PCP Sikar’s Jaipur branch located and what are the office timings?",
		a: "PCP Jaipur Campus is located at Balaji Tower, Near Ridhi Sidhi Circle, Gopalpura Bypass, Jaipur, Rajasthan (302018). The admissions and counseling desk is open all 7 days from 8:30 AM to 7:30 PM. You can call 9610-57-2222 or 9610-83-2222."
	},
	{
		category: "batches",
		q: "Which courses are offered at PCP Jaipur Gopalpura Bypass Center?",
		a: "PCP Jaipur offers flagship classroom programs for NEET-UG (Classes 11th, 12th & Dropper/XIII Target), IIT-JEE Main + Advanced (Classes 11th, 12th & Dropper Target), and the Pre-Foundation Career Care Programme for Classes 7th, 8th, 9th, and 10th."
	},
	{
		category: "batches",
		q: "Does PCP Jaipur follow the exact same academic system and test series as PCP Sikar?",
		a: "Yes. PCP Jaipur brings Sikar’s AIR-1 proven curriculum, customised study material, 16-hour guided study discipline, All-India P-AITS test series, and dedicated 12-hour faculty doubt counters directly to Gopalpura Bypass."
	},
	{
		category: "admissions",
		q: "What is the fee structure and can Jaipur students avail P-SAT merit scholarships?",
		a: "Annual tuition, SMTS, installment schedule, and P-SAT / Board merit scholarships (up to 90%–100% fee waiver) follow PCP Sikar’s transparent unified fee policy. View full details on our Fee Structure page or present board marks at Balaji Tower."
	},
	{
		category: "campus",
		q: "Does PCP Jaipur assist outstation students with verified hostels near Gopalpura?",
		a: "Yes, our Gopalpura Bypass admissions counselors guide outstation families on verified residential hostels and dining options near Balaji Tower while keeping strict academic attendance monitoring."
	}
];
function Jaipur({ meta }) {
	const basePath = typeof window !== "undefined" && window.BASE_PATH ? window.BASE_PATH : "";
	const [submittedLocally, setSubmittedLocally] = useState(false);
	const { data, setData, post, processing, errors, reset } = useForm({
		name: "",
		phone: "",
		email: "jaipur-inquiry@pcpsikar.local",
		subject: "PCP Jaipur Center Admission Inquiry (Gopalpura Bypass)",
		message: "Program: NEET-UG (Medical) | Class: Class 11th | Requested callback from PCP Jaipur Desk."
	});
	const [courseChoice, setCourseChoice] = useState("NEET-UG (Medical)");
	const [classChoice, setClassChoice] = useState("Class 11th");
	const handleSubmit = (e) => {
		e.preventDefault();
		const combinedMessage = `PCP Jaipur Inquiry — Course: ${courseChoice}, Class: ${classChoice}, Student: ${data.name}, Phone: ${data.phone}`;
		post(`${basePath}/contact`, {
			data: {
				...data,
				message: combinedMessage
			},
			preserveScroll: true,
			onSuccess: () => {
				setSubmittedLocally(true);
				reset("name", "phone");
			}
		});
	};
	return /* @__PURE__ */ jsxs("div", {
		className: "bg-white min-h-screen text-[#0f172a] font-sans flex flex-col selection:bg-[#FFCC00]/40 selection:text-[#280063]",
		children: [
			/* @__PURE__ */ jsx(SeoMeta, { meta }),
			/* @__PURE__ */ jsx(GlobalNavbar, {}),
			/* @__PURE__ */ jsxs("main", {
				className: "flex-grow",
				children: [
					/* @__PURE__ */ jsx("section", {
						id: "jaipur-hero",
						style: {
							backgroundColor: "#ffffff",
							backgroundImage: "radial-gradient(ellipse 68% 72% at 84% 25%, rgba(216, 204, 252, 0.55) 0%, rgba(224, 220, 255, 0.25) 48%, rgba(255, 255, 255, 0) 80%)"
						},
						className: "lcp-section relative pt-8 pb-12 lg:pt-12 lg:pb-16 border-b border-[#D8CCFC] overflow-hidden",
						children: /* @__PURE__ */ jsxs("div", {
							className: "max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-10",
							children: [/* @__PURE__ */ jsxs("div", {
								className: "grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center",
								children: [/* @__PURE__ */ jsxs("div", {
									className: "lg:col-span-6 space-y-5",
									children: [
										/* @__PURE__ */ jsxs("div", {
											className: "inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#E0DCFF] border border-[#D8CCFC] text-[#280063] text-[13px] sm:text-sm font-medium",
											children: [/* @__PURE__ */ jsx(MapPin, { className: "w-4 h-4 text-[#990100]" }), /* @__PURE__ */ jsx("span", { children: "PCP Sikar • Gopalpura Bypass Center, Jaipur" })]
										}),
										/* @__PURE__ */ jsxs("h1", {
											className: "text-3xl sm:text-4xl lg:text-[46px] font-extrabold text-[#0f172a] leading-[1.14] m-0",
											children: [
												"Best JEE & NEET Coaching in",
												" ",
												/* @__PURE__ */ jsx("span", {
													className: "text-[#280063] underline decoration-[#FFCC00] decoration-4 underline-offset-8",
													children: "Jaipur"
												}),
												" ",
												"— PCP Jaipur"
											]
										}),
										/* @__PURE__ */ jsxs("p", {
											className: "text-[#334155] leading-relaxed max-w-xl m-0",
											children: [
												"Backed by ",
												/* @__PURE__ */ jsx("strong", { children: "AIR-1 in NEET-UG" }),
												" and the highest selection ratio (",
												/* @__PURE__ */ jsx("strong", { children: "1:5 in NEET, 1:3 in JEE" }),
												"), PCP Sikar brings its proven classroom system, permanent resident faculty, and 12-hour doubt resolution directly to ",
												/* @__PURE__ */ jsx("strong", { children: "Balaji Tower, Gopalpura Bypass, Jaipur" }),
												"."
											]
										}),
										/* @__PURE__ */ jsxs("div", {
											className: "flex flex-wrap items-center gap-3 pt-1",
											children: [/* @__PURE__ */ jsxs("a", {
												href: "#jaipur-visit",
												className: "inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#280063] text-white font-semibold text-sm transition-colors no-underline shadow-sm",
												children: [/* @__PURE__ */ jsx("span", { children: "Book Jaipur Campus Visit" }), /* @__PURE__ */ jsx(ArrowRight, { className: "w-4 h-4" })]
											}), /* @__PURE__ */ jsxs("a", {
												href: "tel:+919610572222",
												className: "inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#FFCC00] text-[#280063] font-bold text-sm transition-colors no-underline shadow-sm",
												children: [/* @__PURE__ */ jsx(PhoneCall, { className: "w-4 h-4" }), /* @__PURE__ */ jsx("span", {
													className: "tabular-nums",
													children: "Helpline: 9610-57-2222"
												})]
											})]
										}),
										/* @__PURE__ */ jsxs("div", {
											className: "grid grid-cols-3 gap-3 pt-2",
											children: [
												/* @__PURE__ */ jsxs("div", {
													className: "rounded-2xl bg-white border border-[#D8CCFC] p-3.5 shadow-2xs",
													children: [/* @__PURE__ */ jsx("div", {
														className: "text-base sm:text-xl font-extrabold text-[#280063]",
														children: "25+ Years"
													}), /* @__PURE__ */ jsx("div", {
														className: "text-[13px] font-medium text-[#334155] mt-0.5",
														children: "Prince Eduhub Legacy"
													})]
												}),
												/* @__PURE__ */ jsxs("div", {
													className: "rounded-2xl bg-white border border-[#D8CCFC] p-3.5 shadow-2xs",
													children: [/* @__PURE__ */ jsx("div", {
														className: "text-base sm:text-xl font-extrabold text-[#280063]",
														children: "8 AM – 8 PM"
													}), /* @__PURE__ */ jsx("div", {
														className: "text-[13px] font-medium text-[#334155] mt-0.5",
														children: "12-Hr Doubt Desks"
													})]
												}),
												/* @__PURE__ */ jsxs("div", {
													className: "rounded-2xl bg-[#E0DCFF] border border-[#D8CCFC] p-3.5 shadow-2xs",
													children: [/* @__PURE__ */ jsx("div", {
														className: "text-base sm:text-xl font-extrabold text-[#990100]",
														children: "2026–27"
													}), /* @__PURE__ */ jsx("div", {
														className: "text-[13px] font-medium text-[#280063] mt-0.5",
														children: "Batches Open Now"
													})]
												})
											]
										})
									]
								}), /* @__PURE__ */ jsx("div", {
									className: "lg:col-span-6",
									children: /* @__PURE__ */ jsxs("div", {
										className: "relative rounded-3xl bg-[#E0DCFF]/60 border border-[#D8CCFC] p-4 sm:p-5 shadow-md",
										children: [/* @__PURE__ */ jsx("div", {
											className: "rounded-2xl overflow-hidden bg-white border border-[#D8CCFC] aspect-[16/10]",
											children: /* @__PURE__ */ jsx("img", {
												src: "/uploads/pcp/PCPjaipur.webp",
												alt: "PCP Sikar Jaipur Center at Balaji Tower Gopalpura Bypass",
												className: "w-full h-full object-cover",
												onError: (e) => {
													e.currentTarget.src = "/uploads/pcp/PCPjaipur.jpg";
												}
											})
										}), /* @__PURE__ */ jsxs("div", {
											className: "mt-4 flex flex-wrap items-center justify-between gap-2 px-1",
											children: [/* @__PURE__ */ jsxs("div", {
												className: "flex items-center gap-2 text-[13px] font-medium text-[#280063]",
												children: [/* @__PURE__ */ jsx(Building2, { className: "w-4 h-4 text-[#990100]" }), /* @__PURE__ */ jsx("span", { children: "Balaji Tower, Near Ridhi Sidhi Circle, Gopalpura Bypass" })]
											}), /* @__PURE__ */ jsxs("span", {
												className: "inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#280063] text-[#FFCC00] text-[13px] font-medium",
												children: [/* @__PURE__ */ jsx(Sparkles, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ jsx("span", { children: "Open All 7 Days" })]
											})]
										})]
									})
								})]
							}), /* @__PURE__ */ jsx("div", {
								className: "grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2.5 pt-2",
								children: JAIPUR_KEY_HIGHLIGHTS.map((highlight) => /* @__PURE__ */ jsxs("div", {
									className: "rounded-xl bg-[#E0DCFF]/55 border border-[#D8CCFC] px-3 py-2.5 flex items-center gap-2 text-[13px] font-medium text-[#280063]",
									children: [/* @__PURE__ */ jsx(CheckCircle2, { className: "w-4 h-4 text-[#990100] shrink-0" }), /* @__PURE__ */ jsx("span", {
										className: "leading-snug",
										children: highlight
									})]
								}, highlight))
							})]
						})
					}),
					/* @__PURE__ */ jsx("section", {
						id: "jaipur-impact",
						className: "py-10 bg-white",
						children: /* @__PURE__ */ jsx("div", {
							className: "max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8",
							children: /* @__PURE__ */ jsxs("div", {
								className: "rounded-3xl bg-[#280063] text-white p-7 sm:p-10 shadow-xl",
								children: [/* @__PURE__ */ jsxs("div", {
									className: "grid grid-cols-1 lg:grid-cols-12 gap-6 items-center pb-7 border-b border-white/15",
									children: [/* @__PURE__ */ jsx("div", {
										className: "lg:col-span-5",
										children: /* @__PURE__ */ jsxs("h2", {
											className: "text-2xl sm:text-3xl font-extrabold m-0",
											children: ["Sikar’s Legacy ", /* @__PURE__ */ jsx("span", {
												className: "text-[#FFCC00]",
												children: "Now in Jaipur"
											})]
										})
									}), /* @__PURE__ */ jsx("div", {
										className: "lg:col-span-7",
										children: /* @__PURE__ */ jsx("p", {
											className: "text-[#E0DCFF] m-0",
											children: "Bringing PCP-Prince’s classroom discipline, permanent faculty depth, and tested JEE & NEET frameworks directly to Jaipur families."
										})
									})]
								}), /* @__PURE__ */ jsxs("div", {
									className: "grid grid-cols-2 lg:grid-cols-4 gap-6 pt-7",
									children: [
										/* @__PURE__ */ jsxs("div", { children: [
											/* @__PURE__ */ jsx("div", {
												className: "text-3xl sm:text-4xl font-extrabold text-[#FFCC00] tabular-nums",
												children: "10,000+"
											}),
											/* @__PURE__ */ jsx("div", {
												className: "text-sm font-semibold text-white mt-1",
												children: "Selections in NEET"
											}),
											/* @__PURE__ */ jsx("div", {
												className: "text-[13px] text-[#D8CCFC] mt-0.5",
												children: "Doctors produced nationwide"
											})
										] }),
										/* @__PURE__ */ jsxs("div", { children: [
											/* @__PURE__ */ jsx("div", {
												className: "text-3xl sm:text-4xl font-extrabold text-[#FFCC00] tabular-nums",
												children: "5,000+"
											}),
											/* @__PURE__ */ jsx("div", {
												className: "text-sm font-semibold text-white mt-1",
												children: "Selections in IIT & NIT"
											}),
											/* @__PURE__ */ jsx("div", {
												className: "text-[13px] text-[#D8CCFC] mt-0.5",
												children: "Engineering qualifiers"
											})
										] }),
										/* @__PURE__ */ jsxs("div", { children: [
											/* @__PURE__ */ jsx("div", {
												className: "text-3xl sm:text-4xl font-extrabold text-[#FFCC00] tabular-nums",
												children: "1 : 3 & 1 : 5"
											}),
											/* @__PURE__ */ jsx("div", {
												className: "text-sm font-semibold text-white mt-1",
												children: "JEE & NEET Ratios"
											}),
											/* @__PURE__ */ jsx("div", {
												className: "text-[13px] text-[#D8CCFC] mt-0.5",
												children: "Focused selection efficiency"
											})
										] }),
										/* @__PURE__ */ jsxs("div", { children: [
											/* @__PURE__ */ jsx("div", {
												className: "text-3xl sm:text-4xl font-extrabold text-[#FFCC00] tabular-nums",
												children: "12 Hrs"
											}),
											/* @__PURE__ */ jsx("div", {
												className: "text-sm font-semibold text-white mt-1",
												children: "Daily Doubt Counters"
											}),
											/* @__PURE__ */ jsx("div", {
												className: "text-[13px] text-[#D8CCFC] mt-0.5",
												children: "8:00 AM – 8:00 PM faculty support"
											})
										] })
									]
								})]
							})
						})
					}),
					/* @__PURE__ */ jsx("section", {
						id: "jaipur-director",
						className: "py-12 sm:py-16 bg-white scroll-mt-16",
						children: /* @__PURE__ */ jsx("div", {
							className: "max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8",
							children: /* @__PURE__ */ jsxs("div", {
								className: "rounded-3xl bg-[#E0DCFF]/45 border border-[#D8CCFC] p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center",
								children: [/* @__PURE__ */ jsxs("div", {
									className: "lg:col-span-7 space-y-4",
									children: [
										/* @__PURE__ */ jsxs("div", {
											className: "inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#D8CCFC] text-[#280063] text-[13px] font-medium",
											children: [/* @__PURE__ */ jsx(ShieldCheck, { className: "w-4 h-4 text-[#990100]" }), /* @__PURE__ */ jsx("span", { children: "About PCP-Prince • Beyond Selections, Aim for Top Ranks" })]
										}),
										/* @__PURE__ */ jsxs("h2", {
											className: "text-2xl sm:text-3xl font-extrabold text-[#0f172a] m-0",
											children: ["Prince Eduhub’s Proven Ecosystem Directly in ", /* @__PURE__ */ jsx("span", {
												className: "text-[#280063]",
												children: "Jaipur"
											})]
										}),
										/* @__PURE__ */ jsxs("p", {
											className: "text-[#334155] leading-relaxed m-0",
											children: [
												"PCP (Prince Career Pioneer) is part of ",
												/* @__PURE__ */ jsx("strong", { children: "Prince Eduhub" }),
												"—a leading educational group in India encompassing premier CBSE schools, degree colleges, and competitive academies led by Chairman ",
												/* @__PURE__ */ jsx("strong", { children: "Dr. Piyush Sunda" }),
												". Having transformed Sikar into India’s standout education hub with AIR-1 in NEET-UG and thousands of JEE/NEET selections, PCP-Prince now serves Jaipur with the exact same academic culture."
											]
										}),
										/* @__PURE__ */ jsxs("div", {
											className: "flex flex-wrap items-center gap-3 pt-1",
											children: [
												/* @__PURE__ */ jsxs(Link, {
													href: `${basePath}/about-us`,
													className: "inline-flex items-center gap-1.5 text-sm font-semibold text-[#280063] hover:underline no-underline",
													children: [/* @__PURE__ */ jsx("span", { children: "Read About Prince Eduhub 25-Year Legacy" }), /* @__PURE__ */ jsx(ArrowUpRight, { className: "w-4 h-4" })]
												}),
												/* @__PURE__ */ jsx("span", {
													className: "text-[#D8CCFC]",
													children: "•"
												}),
												/* @__PURE__ */ jsxs(Link, {
													href: `${basePath}/fee-structure`,
													className: "inline-flex items-center gap-1.5 text-sm font-semibold text-[#990100] hover:underline no-underline",
													children: [/* @__PURE__ */ jsx("span", { children: "View Transparent Fee Structure & Scholarships" }), /* @__PURE__ */ jsx(ArrowUpRight, { className: "w-4 h-4" })]
												})
											]
										})
									]
								}), /* @__PURE__ */ jsxs("div", {
									className: "lg:col-span-5 grid grid-cols-2 gap-4",
									children: [
										/* @__PURE__ */ jsxs("div", {
											className: "rounded-2xl bg-white border border-[#D8CCFC] p-5 space-y-1.5",
											children: [/* @__PURE__ */ jsx("div", {
												className: "text-2xl font-extrabold text-[#280063]",
												children: "25+ Years"
											}), /* @__PURE__ */ jsx("div", {
												className: "text-[13px] font-medium text-[#334155]",
												children: "Prince Eduhub academic governance across Rajasthan"
											})]
										}),
										/* @__PURE__ */ jsxs("div", {
											className: "rounded-2xl bg-white border border-[#D8CCFC] p-5 space-y-1.5",
											children: [/* @__PURE__ */ jsx("div", {
												className: "text-2xl font-extrabold text-[#990100]",
												children: "1 : 5 Ratio"
											}), /* @__PURE__ */ jsx("div", {
												className: "text-[13px] font-medium text-[#334155]",
												children: "NEET-UG selection conversion discipline"
											})]
										}),
										/* @__PURE__ */ jsxs("div", {
											className: "rounded-2xl bg-white border border-[#D8CCFC] p-5 space-y-1.5",
											children: [/* @__PURE__ */ jsx("div", {
												className: "text-2xl font-extrabold text-[#280063]",
												children: "CBSE + Boards"
											}), /* @__PURE__ */ jsx("div", {
												className: "text-[13px] font-medium text-[#334155]",
												children: "Integrated school + competitive synergy"
											})]
										}),
										/* @__PURE__ */ jsxs("div", {
											className: "rounded-2xl bg-[#280063] text-white p-5 space-y-1.5",
											children: [/* @__PURE__ */ jsx("div", {
												className: "text-2xl font-extrabold text-[#FFCC00]",
												children: "Balaji Tower"
											}), /* @__PURE__ */ jsx("div", {
												className: "text-[13px] font-medium text-[#E0DCFF]",
												children: "Prime Gopalpura Bypass coaching landmark"
											})]
										})
									]
								})]
							})
						})
					}),
					/* @__PURE__ */ jsx("section", {
						id: "jaipur-courses",
						className: "py-14 sm:py-16 bg-[#E0DCFF]/45 border-y border-[#D8CCFC] scroll-mt-16",
						children: /* @__PURE__ */ jsxs("div", {
							className: "max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10",
							children: [/* @__PURE__ */ jsxs("div", {
								className: "flex flex-col md:flex-row md:items-end justify-between gap-4",
								children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsxs("div", {
									className: "inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#D8CCFC] text-[#280063] text-[13px] font-medium mb-2.5",
									children: [/* @__PURE__ */ jsx(BookOpen, { className: "w-4 h-4 text-[#990100]" }), /* @__PURE__ */ jsx("span", { children: "Courses at Gopalpura Bypass" })]
								}), /* @__PURE__ */ jsxs("h2", {
									className: "text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0f172a] m-0",
									children: ["Classroom Programs at ", /* @__PURE__ */ jsx("span", {
										className: "text-[#280063]",
										children: "PCP Jaipur"
									})]
								})] }), /* @__PURE__ */ jsxs(Link, {
									href: `${basePath}/fee-structure`,
									className: "inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white border border-[#D8CCFC] text-[#280063] font-semibold text-sm no-underline hover:bg-[#E0DCFF] transition-colors shrink-0",
									children: [/* @__PURE__ */ jsx("span", { children: "Inspect Session 2026–27 Fee Structure" }), /* @__PURE__ */ jsx(ArrowRight, { className: "w-4 h-4" })]
								})]
							}), /* @__PURE__ */ jsx("div", {
								className: "grid grid-cols-1 lg:grid-cols-3 gap-6",
								children: JAIPUR_COURSES.map((course) => {
									const Icon = course.icon;
									return /* @__PURE__ */ jsxs("article", {
										className: "rounded-3xl bg-white border border-[#D8CCFC] hover:border-[#280063] p-6 sm:p-7 shadow-sm flex flex-col justify-between gap-6 transition-all",
										children: [/* @__PURE__ */ jsxs("div", {
											className: "space-y-4",
											children: [
												/* @__PURE__ */ jsxs("div", {
													className: "flex flex-wrap items-center justify-between gap-2",
													children: [/* @__PURE__ */ jsxs("span", {
														className: "inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E0DCFF] text-[#280063] text-[13px] font-medium",
														children: [/* @__PURE__ */ jsx(Icon, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ jsx("span", { children: course.wing })]
													}), /* @__PURE__ */ jsx("span", {
														className: `px-3 py-1 rounded-full text-[13px] font-medium ${course.badgeStyle}`,
														children: course.badge
													})]
												}),
												/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("h3", {
													className: "text-xl sm:text-2xl font-bold text-[#0f172a] m-0",
													children: course.title
												}), /* @__PURE__ */ jsx("div", {
													className: "text-sm font-medium text-[#280063] mt-1",
													children: course.classes
												})] }),
												/* @__PURE__ */ jsx("p", {
													className: "text-[#334155] leading-relaxed m-0",
													children: course.summary
												}),
												/* @__PURE__ */ jsx("ul", {
													className: "space-y-2.5 text-[#1e293b] list-none p-0 m-0 pt-2 border-t border-[#E0DCFF]",
													children: course.highlights.map((hl, i) => /* @__PURE__ */ jsxs("li", {
														className: "flex items-start gap-2",
														children: [/* @__PURE__ */ jsx(CheckCircle2, { className: "w-4 h-4 text-[#280063] shrink-0 mt-1" }), /* @__PURE__ */ jsx("span", { children: hl })]
													}, i))
												})
											]
										}), /* @__PURE__ */ jsx("div", {
											className: "flex items-center gap-3 pt-2",
											children: /* @__PURE__ */ jsxs(Link, {
												href: `${basePath}${course.href}`,
												className: "inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#280063] text-white font-semibold text-sm transition-colors no-underline",
												children: [/* @__PURE__ */ jsx("span", { children: course.ctaLabel }), /* @__PURE__ */ jsx(ArrowRight, { className: "w-4 h-4" })]
											})
										})]
									}, course.id);
								})
							})]
						})
					}),
					/* @__PURE__ */ jsx(QuorumStickySection, {
						id: "jaipur-facilities",
						eyebrow: "Gopalpura Infrastructure & Support",
						heading: "Facilities at PCP Jaipur Center",
						subtitle: "PCP leaves no stone unturned for student focus—combining AC smart rooms, digital libraries, 16-hour guided study discipline, 12-hour doubt counters, and priority safety.",
						ctaLabel: "Schedule campus visit",
						ctaHref: "#jaipur-visit",
						items: JAIPUR_FACILITIES_ITEMS,
						bgClass: "bg-white"
					}),
					/* @__PURE__ */ jsx("section", {
						className: "pb-12 bg-white",
						children: /* @__PURE__ */ jsx("div", {
							className: "max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8",
							children: /* @__PURE__ */ jsxs("div", {
								className: "rounded-3xl bg-[#E0DCFF]/45 border border-[#D8CCFC] p-6 sm:p-8",
								children: [/* @__PURE__ */ jsx("h3", {
									className: "text-lg sm:text-xl font-bold text-[#0f172a] mb-4 m-0",
									children: "Complete PCP Jaipur Student Ecosystem Highlights"
								}), /* @__PURE__ */ jsx("div", {
									className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5",
									children: JAIPUR_EIGHT_FACILITIES.map((facility, idx) => /* @__PURE__ */ jsxs("div", {
										className: "rounded-2xl bg-white border border-[#D8CCFC] p-4 flex items-start gap-2.5",
										children: [/* @__PURE__ */ jsx("span", {
											className: "w-6 h-6 rounded-full bg-[#280063] text-[#FFCC00] text-[13px] font-medium flex items-center justify-center shrink-0",
											children: idx + 1
										}), /* @__PURE__ */ jsx("span", {
											className: "text-sm font-medium text-[#0f172a] leading-snug",
											children: facility
										})]
									}, facility))
								})]
							})
						})
					}),
					/* @__PURE__ */ jsx("section", {
						id: "jaipur-why-choose",
						className: "py-14 sm:py-16 bg-[#E0DCFF]/40 border-y border-[#D8CCFC] scroll-mt-16",
						children: /* @__PURE__ */ jsxs("div", {
							className: "max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10",
							children: [/* @__PURE__ */ jsxs("div", {
								className: "max-w-3xl space-y-3",
								children: [
									/* @__PURE__ */ jsxs("div", {
										className: "inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#D8CCFC] text-[#280063] text-[13px] font-medium",
										children: [/* @__PURE__ */ jsx(ShieldCheck, { className: "w-4 h-4 text-[#990100]" }), /* @__PURE__ */ jsx("span", { children: "PCP-Prince Jaipur Advantage" })]
									}),
									/* @__PURE__ */ jsxs("h2", {
										className: "text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0f172a] m-0",
										children: [
											"Reasons to Choose ",
											/* @__PURE__ */ jsx("span", {
												className: "text-[#280063]",
												children: "PCP Jaipur"
											}),
											" Over Other Coachings"
										]
									}),
									/* @__PURE__ */ jsx("p", {
										className: "text-[#334155] m-0",
										children: "PCP-Prince Jaipur stands apart from crowded coaching factories by delivering high-accountability teaching, individual mentorship, and a stress-free daily study structure."
									})
								]
							}), /* @__PURE__ */ jsx("div", {
								className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6",
								children: WHY_CHOOSE_PCP_JAIPUR.map((reason) => /* @__PURE__ */ jsxs("div", {
									className: "rounded-3xl bg-white border border-[#D8CCFC] hover:border-[#280063] p-6 space-y-3 transition-all shadow-2xs",
									children: [
										/* @__PURE__ */ jsxs("span", {
											className: "inline-flex items-center px-3 py-1 rounded-full bg-[#E0DCFF] text-[#280063] text-[13px] font-medium",
											children: ["Pillar ", reason.step]
										}),
										/* @__PURE__ */ jsx("h3", {
											className: "text-lg sm:text-xl font-bold text-[#0f172a] m-0",
											children: reason.title
										}),
										/* @__PURE__ */ jsx("p", {
											className: "text-[#334155] leading-relaxed m-0",
											children: reason.desc
										})
									]
								}, reason.step))
							})]
						})
					}),
					/* @__PURE__ */ jsx("section", {
						id: "jaipur-scholarships",
						className: "py-12 bg-white scroll-mt-16",
						children: /* @__PURE__ */ jsx("div", {
							className: "max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8",
							children: /* @__PURE__ */ jsxs("div", {
								className: "rounded-3xl bg-[#280063] text-white p-7 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8",
								children: [/* @__PURE__ */ jsxs("div", {
									className: "space-y-3 max-w-2xl",
									children: [
										/* @__PURE__ */ jsxs("span", {
											className: "inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FFCC00] text-[#280063] text-[13px] sm:text-sm font-medium",
											children: [/* @__PURE__ */ jsx(Award, { className: "w-4 h-4" }), /* @__PURE__ */ jsx("span", { children: "P-SAT & Prince Olympiad Merit Concessions" })]
										}),
										/* @__PURE__ */ jsx("h2", {
											className: "text-2xl sm:text-3xl font-extrabold text-white m-0",
											children: "Up to 90%–100% Tuition Waiver for Meritorious Jaipur Students"
										}),
										/* @__PURE__ */ jsx("p", {
											className: "text-[#E0DCFF] m-0",
											children: "Appear in the P-SAT Scholarship Test at our Gopalpura Bypass Center or apply directly with your Class 10th / 12th Board marks & JEE/NEET scores to unlock instant fee concessions."
										})
									]
								}), /* @__PURE__ */ jsx("div", {
									className: "flex flex-wrap items-center gap-3 shrink-0",
									children: /* @__PURE__ */ jsxs(Link, {
										href: `${basePath}/fee-structure#scholarship-calculator`,
										className: "inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#FFCC00] text-[#280063] font-bold text-sm no-underline",
										children: [/* @__PURE__ */ jsx("span", { children: "Open Scholarship Calculator" }), /* @__PURE__ */ jsx(ArrowRight, { className: "w-4 h-4" })]
									})
								})]
							})
						})
					}),
					/* @__PURE__ */ jsx("section", {
						id: "jaipur-results",
						className: "py-14 sm:py-16 bg-[#E0DCFF]/45 border-y border-[#D8CCFC] scroll-mt-16",
						children: /* @__PURE__ */ jsxs("div", {
							className: "max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8",
							children: [/* @__PURE__ */ jsxs("div", {
								className: "flex flex-col sm:flex-row sm:items-end justify-between gap-4",
								children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsxs("div", {
									className: "inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#D8CCFC] text-[#280063] text-[13px] font-medium mb-2.5",
									children: [/* @__PURE__ */ jsx(Trophy, { className: "w-4 h-4 text-[#990100]" }), /* @__PURE__ */ jsx("span", { children: "Result of PCP Sikar (NEET • JEE • Olympiad)" })]
								}), /* @__PURE__ */ jsxs("h2", {
									className: "text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0f172a] m-0",
									children: ["National Toppers ", /* @__PURE__ */ jsx("span", {
										className: "text-[#280063]",
										children: "From PCP Classrooms"
									})]
								})] }), /* @__PURE__ */ jsxs(Link, {
									href: `${basePath}/results`,
									className: "inline-flex items-center gap-1.5 text-sm font-semibold text-[#280063] hover:underline no-underline",
									children: [/* @__PURE__ */ jsx("span", { children: "Explore Complete Results Archive" }), /* @__PURE__ */ jsx(ArrowUpRight, { className: "w-4 h-4" })]
								})]
							}), /* @__PURE__ */ jsx("div", {
								className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5",
								children: SIKAR_LEGACY_PROOF.map((topper) => /* @__PURE__ */ jsxs(Link, {
									href: `${basePath}${topper.href}`,
									className: "group rounded-3xl bg-white border border-[#D8CCFC] hover:border-[#280063] p-5 shadow-2xs hover:shadow-lg transition-all no-underline flex flex-col justify-between gap-4",
									children: [/* @__PURE__ */ jsxs("div", {
										className: "flex items-center gap-3.5",
										children: [/* @__PURE__ */ jsx("img", {
											src: topper.image,
											alt: topper.name,
											className: "w-16 h-16 rounded-2xl object-cover object-top border-2 border-[#D8CCFC] shrink-0",
											loading: "lazy"
										}), /* @__PURE__ */ jsxs("div", { children: [
											/* @__PURE__ */ jsx("span", {
												className: "inline-block px-3 py-0.5 rounded-full bg-[#280063] text-[#FFCC00] text-[13px] font-medium",
												children: topper.rank
											}),
											/* @__PURE__ */ jsx("div", {
												className: "text-base font-bold text-[#0f172a] mt-1",
												children: topper.name
											}),
											/* @__PURE__ */ jsx("div", {
												className: "text-[13px] font-medium text-[#990100]",
												children: topper.exam
											})
										] })]
									}), /* @__PURE__ */ jsxs("div", {
										className: "pt-3 border-t border-[#E0DCFF] flex items-center justify-between text-[13px] font-medium text-[#334155]",
										children: [/* @__PURE__ */ jsx("span", {
											className: "truncate",
											children: topper.note
										}), /* @__PURE__ */ jsx(ArrowUpRight, { className: "w-4 h-4 text-[#280063] shrink-0" })]
									})]
								}, topper.name))
							})]
						})
					}),
					/* @__PURE__ */ jsx("section", {
						id: "jaipur-testimonials",
						className: "py-14 sm:py-16 bg-white scroll-mt-16",
						children: /* @__PURE__ */ jsxs("div", {
							className: "max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8",
							children: [/* @__PURE__ */ jsxs("div", {
								className: "max-w-2xl space-y-2",
								children: [/* @__PURE__ */ jsxs("div", {
									className: "inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E0DCFF] text-[#280063] text-[13px] font-medium",
									children: [/* @__PURE__ */ jsx(Users, { className: "w-4 h-4 text-[#990100]" }), /* @__PURE__ */ jsx("span", { children: "Hear from Toppers, Parents & Students" })]
								}), /* @__PURE__ */ jsxs("h2", {
									className: "text-2xl sm:text-3xl font-extrabold text-[#0f172a] m-0",
									children: ["Voices of Trust for ", /* @__PURE__ */ jsx("span", {
										className: "text-[#280063]",
										children: "PCP Jaipur"
									})]
								})]
							}), /* @__PURE__ */ jsx("div", {
								className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5",
								children: JAIPUR_TESTIMONIALS.map((item) => /* @__PURE__ */ jsxs("div", {
									className: "rounded-3xl bg-white border border-[#D8CCFC] p-6 shadow-2xs flex flex-col justify-between gap-5",
									children: [/* @__PURE__ */ jsxs("div", {
										className: "space-y-3",
										children: [
											/* @__PURE__ */ jsxs("div", {
												className: "flex items-center justify-between gap-2",
												children: [/* @__PURE__ */ jsx("span", {
													className: "px-3 py-1 rounded-full bg-[#E0DCFF] text-[#280063] text-[13px] font-medium",
													children: item.tag
												}), /* @__PURE__ */ jsx("div", {
													className: "flex gap-0.5 text-[#FFCC00] shrink-0",
													children: [...Array(5)].map((_, sIdx) => /* @__PURE__ */ jsx(Star, { className: "w-3.5 h-3.5 fill-[#FFCC00]" }, sIdx))
												})]
											}),
											/* @__PURE__ */ jsx(Quote, { className: "w-5 h-5 text-[#280063]" }),
											/* @__PURE__ */ jsxs("p", {
												className: "text-[#334155] leading-relaxed m-0",
												children: [
													"“",
													item.quote,
													"”"
												]
											})
										]
									}), /* @__PURE__ */ jsx("div", {
										className: "pt-3 border-t border-[#E0DCFF] text-sm font-semibold text-[#0f172a]",
										children: item.name
									})]
								}, item.name))
							})]
						})
					}),
					/* @__PURE__ */ jsx("section", {
						id: "jaipur-visit",
						className: "py-14 sm:py-20 bg-white border-t border-[#D8CCFC] scroll-mt-16",
						children: /* @__PURE__ */ jsx("div", {
							className: "max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8",
							children: /* @__PURE__ */ jsxs("div", {
								className: "grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch",
								children: [/* @__PURE__ */ jsxs("div", {
									className: "lg:col-span-6 rounded-3xl bg-[#E0DCFF]/55 border border-[#D8CCFC] p-6 sm:p-8 flex flex-col justify-between gap-6",
									children: [/* @__PURE__ */ jsxs("div", {
										className: "space-y-4",
										children: [
											/* @__PURE__ */ jsxs("span", {
												className: "inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#280063] text-[#FFCC00] text-[13px] sm:text-sm font-medium",
												children: [/* @__PURE__ */ jsx(MapPin, { className: "w-4 h-4" }), /* @__PURE__ */ jsx("span", { children: "Contact Dials & Gopalpura Bypass Address" })]
											}),
											/* @__PURE__ */ jsxs("h2", {
												className: "text-2xl sm:text-3xl font-extrabold text-[#0f172a] m-0",
												children: ["PCP Jaipur ", /* @__PURE__ */ jsx("span", {
													className: "text-[#280063]",
													children: "Admissions & Counseling Desk"
												})]
											}),
											/* @__PURE__ */ jsxs("div", {
												className: "space-y-3 text-sm text-[#1e293b]",
												children: [
													/* @__PURE__ */ jsxs("div", {
														className: "flex items-start gap-2.5",
														children: [/* @__PURE__ */ jsx(Building2, { className: "w-4 h-4 text-[#990100] shrink-0 mt-1" }), /* @__PURE__ */ jsxs("span", { children: [/* @__PURE__ */ jsx("strong", { children: "Address:" }), " PCP-Prince, Balaji Tower, Near Ridhi Sidhi Circle, Gopalpura Bypass, Jaipur, Rajasthan — 302018"] })]
													}),
													/* @__PURE__ */ jsxs("div", {
														className: "flex items-start gap-2.5",
														children: [/* @__PURE__ */ jsx(Phone, { className: "w-4 h-4 text-[#280063] shrink-0 mt-1" }), /* @__PURE__ */ jsxs("span", { children: [
															/* @__PURE__ */ jsx("strong", { children: "Helplines:" }),
															" ",
															/* @__PURE__ */ jsx("a", {
																href: "tel:+919610572222",
																className: "font-semibold text-[#280063] hover:underline",
																children: "9610-57-2222"
															}),
															" / ",
															/* @__PURE__ */ jsx("a", {
																href: "tel:+919610832222",
																className: "font-semibold text-[#280063] hover:underline",
																children: "9610-83-2222"
															})
														] })]
													}),
													/* @__PURE__ */ jsxs("div", {
														className: "flex items-start gap-2.5",
														children: [/* @__PURE__ */ jsx(Mail, { className: "w-4 h-4 text-[#280063] shrink-0 mt-1" }), /* @__PURE__ */ jsxs("span", { children: [
															/* @__PURE__ */ jsx("strong", { children: "Email:" }),
															" ",
															/* @__PURE__ */ jsx("a", {
																href: "mailto:pcpjaipur1@gmail.com",
																className: "font-semibold text-[#280063] hover:underline",
																children: "pcpjaipur1@gmail.com"
															})
														] })]
													}),
													/* @__PURE__ */ jsxs("div", {
														className: "flex items-start gap-2.5",
														children: [/* @__PURE__ */ jsx(Clock, { className: "w-4 h-4 text-[#280063] shrink-0 mt-1" }), /* @__PURE__ */ jsxs("span", { children: [/* @__PURE__ */ jsx("strong", { children: "Hours:" }), " 8:30 AM – 7:30 PM (Monday to Sunday)"] })]
													})
												]
											})
										]
									}), /* @__PURE__ */ jsxs("div", {
										className: "space-y-3",
										children: [/* @__PURE__ */ jsx("div", {
											className: "rounded-2xl overflow-hidden border border-[#D8CCFC] bg-white h-56",
											children: /* @__PURE__ */ jsx("iframe", {
												title: "PCP Jaipur Gopalpura Bypass Map",
												src: "https://maps.google.com/maps?q=Balaji%20Tower%20Gopalpura%20Bypass%20Jaipur&t=&z=14&ie=UTF8&iwloc=&output=embed",
												className: "w-full h-full border-0"
											})
										}), /* @__PURE__ */ jsxs("a", {
											href: "https://www.google.com/maps/search/?api=1&query=Balaji+Tower+Gopalpura+Bypass+Jaipur",
											target: "_blank",
											rel: "noopener noreferrer",
											className: "inline-flex items-center gap-2 text-sm font-medium text-[#280063] hover:underline no-underline",
											children: [/* @__PURE__ */ jsx("span", { children: "Open Exact Directions in Google Maps" }), /* @__PURE__ */ jsx(ArrowUpRight, { className: "w-4 h-4" })]
										})]
									})]
								}), /* @__PURE__ */ jsxs("div", {
									className: "lg:col-span-6 rounded-3xl bg-white border-2 border-[#280063] p-6 sm:p-8 shadow-sm flex flex-col justify-center",
									children: [/* @__PURE__ */ jsxs("div", {
										className: "space-y-2.5 mb-6",
										children: [
											/* @__PURE__ */ jsxs("span", {
												className: "inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FFCC00] text-[#280063] text-[13px] sm:text-sm font-medium",
												children: [/* @__PURE__ */ jsx(Award, { className: "w-4 h-4" }), /* @__PURE__ */ jsx("span", { children: "Session 2026–27 • Jaipur Admissions" })]
											}),
											/* @__PURE__ */ jsx("h3", {
												className: "text-2xl sm:text-3xl font-bold text-[#0f172a] m-0",
												children: "Request Free Academic Counseling"
											}),
											/* @__PURE__ */ jsx("p", {
												className: "text-[#334155] m-0",
												children: "Speak directly with senior PCP Jaipur academic counselors regarding NEET/JEE/Foundation batch timings, fees, and P-SAT scholarship discounts."
											})
										]
									}), submittedLocally ? /* @__PURE__ */ jsxs("div", {
										className: "rounded-2xl bg-[#E0DCFF]/60 border border-[#D8CCFC] p-6 text-center space-y-3",
										children: [
											/* @__PURE__ */ jsx("div", {
												className: "w-12 h-12 rounded-full bg-[#280063] text-[#FFCC00] flex items-center justify-center mx-auto",
												children: /* @__PURE__ */ jsx(CheckCircle2, { className: "w-6 h-6" })
											}),
											/* @__PURE__ */ jsx("h4", {
												className: "text-lg font-bold text-[#0f172a] m-0",
												children: "Jaipur Inquiry Received!"
											}),
											/* @__PURE__ */ jsx("p", {
												className: "text-[#334155] m-0",
												children: "Thank you! Our Gopalpura Bypass admissions counselor will call you within 15–30 minutes."
											}),
											/* @__PURE__ */ jsx("button", {
												type: "button",
												onClick: () => setSubmittedLocally(false),
												className: "px-5 py-2.5 rounded-xl bg-[#280063] text-white text-sm font-semibold cursor-pointer",
												children: "Submit Another Inquiry"
											})
										]
									}) : /* @__PURE__ */ jsxs("form", {
										onSubmit: handleSubmit,
										className: "space-y-4",
										children: [
											/* @__PURE__ */ jsxs("div", { children: [
												/* @__PURE__ */ jsx("label", {
													className: "block text-sm font-semibold text-[#0f172a] mb-1.5",
													children: "Student Full Name *"
												}),
												/* @__PURE__ */ jsx("input", {
													type: "text",
													required: true,
													placeholder: "Enter student name",
													value: data.name,
													onChange: (e) => setData("name", e.target.value),
													className: "w-full px-4 py-3 rounded-xl bg-white border border-[#D8CCFC] text-sm text-[#0f172a] focus:border-[#280063]"
												}),
												errors.name && /* @__PURE__ */ jsx("div", {
													className: "text-[13px] text-[#990100] mt-1",
													children: errors.name
												})
											] }),
											/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("label", {
												className: "block text-sm font-semibold text-[#0f172a] mb-1.5",
												children: "Mobile Number (Parent / Student) *"
											}), /* @__PURE__ */ jsx("input", {
												type: "tel",
												required: true,
												placeholder: "10-digit mobile number",
												value: data.phone,
												onChange: (e) => setData("phone", e.target.value),
												className: "w-full px-4 py-3 rounded-xl bg-white border border-[#D8CCFC] text-sm text-[#0f172a] focus:border-[#280063]"
											})] }),
											/* @__PURE__ */ jsxs("div", {
												className: "grid grid-cols-1 sm:grid-cols-2 gap-4",
												children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("label", {
													className: "block text-sm font-semibold text-[#0f172a] mb-1.5",
													children: "Course Stream"
												}), /* @__PURE__ */ jsxs("select", {
													value: courseChoice,
													onChange: (e) => setCourseChoice(e.target.value),
													className: "w-full px-4 py-3 rounded-xl bg-white border border-[#D8CCFC] text-sm text-[#0f172a]",
													children: [
														/* @__PURE__ */ jsx("option", {
															value: "NEET-UG (Medical)",
															children: "NEET-UG (Medical)"
														}),
														/* @__PURE__ */ jsx("option", {
															value: "IIT-JEE (Main + Adv)",
															children: "IIT-JEE (Main + Adv)"
														}),
														/* @__PURE__ */ jsx("option", {
															value: "Pre-Foundation (7th–10th)",
															children: "Pre-Foundation (7th–10th)"
														})
													]
												})] }), /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("label", {
													className: "block text-sm font-semibold text-[#0f172a] mb-1.5",
													children: "Target Class"
												}), /* @__PURE__ */ jsxs("select", {
													value: classChoice,
													onChange: (e) => setClassChoice(e.target.value),
													className: "w-full px-4 py-3 rounded-xl bg-white border border-[#D8CCFC] text-sm text-[#0f172a]",
													children: [
														/* @__PURE__ */ jsx("option", {
															value: "Class 11th",
															children: "Class 11th"
														}),
														/* @__PURE__ */ jsx("option", {
															value: "Class 12th",
															children: "Class 12th"
														}),
														/* @__PURE__ */ jsx("option", {
															value: "Dropper / Target Batch",
															children: "Dropper / Target Batch"
														}),
														/* @__PURE__ */ jsx("option", {
															value: "Class 7th–10th",
															children: "Class 7th–10th"
														})
													]
												})] })]
											}),
											/* @__PURE__ */ jsxs("button", {
												type: "submit",
												disabled: processing,
												className: "w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#280063] text-white font-semibold text-sm cursor-pointer shadow-sm",
												children: [/* @__PURE__ */ jsx(Send, { className: "w-4 h-4 text-[#FFCC00]" }), /* @__PURE__ */ jsx("span", { children: processing ? "Submitting..." : "Confirm Jaipur Center Callback" })]
											})
										]
									})]
								})]
							})
						})
					}),
					/* @__PURE__ */ jsx(PcpFaqSection, {
						items: JAIPUR_FAQS,
						categories: JAIPUR_FAQ_CATEGORIES,
						bgClass: "bg-[#E0DCFF]/45",
						showTrustHighlights: true,
						title: /* @__PURE__ */ jsxs(Fragment, { children: [
							"PCP Jaipur Center —",
							" ",
							/* @__PURE__ */ jsx("span", {
								className: "text-[#280063] underline decoration-[#FFCC00] decoration-4 underline-offset-4",
								children: "Frequently Asked Questions"
							})
						] }),
						subtitle: "Quick answers regarding Gopalpura Bypass classroom batches, timings, Sikar faculty continuity, and P-SAT scholarships."
					})
				]
			}),
			/* @__PURE__ */ jsx(BlogFooter, {})
		]
	});
}
//#endregion
export { Jaipur as default };
