import { jsx, jsxs } from "react/jsx-runtime";
import { useEffect, useState } from "react";
import { ArrowUpRight, Star } from "lucide-react";
//#region resources/js/Pages/HomeComponents/PcpHeroSection.jsx
function PcpHeroSection() {
	const typingPhrases = [
		"Vision.",
		"Discipline.",
		"AIR 1 NEET.",
		"AIR 225 JEE.",
		"Excellence."
	];
	const [phraseIndex, setPhraseIndex] = useState(0);
	const [currentText, setCurrentText] = useState("");
	const [isDeleting, setIsDeleting] = useState(false);
	useEffect(() => {
		const fullText = typingPhrases[phraseIndex];
		const timer = setTimeout(() => {
			if (!isDeleting) {
				setCurrentText(fullText.substring(0, currentText.length + 1));
				if (currentText.length + 1 === fullText.length) setTimeout(() => setIsDeleting(true), 2e3);
			} else {
				setCurrentText(fullText.substring(0, currentText.length - 1));
				if (currentText.length - 1 === 0) {
					setIsDeleting(false);
					setPhraseIndex((prev) => (prev + 1) % typingPhrases.length);
				}
			}
		}, isDeleting ? 35 : 75);
		return () => clearTimeout(timer);
	}, [
		currentText,
		isDeleting,
		phraseIndex
	]);
	const bgRow1 = [
		{
			title: "Devesh Joshi",
			badge: "AIR 1 NEET (720/720)",
			image: "/uploads/pcp/theme_toppers/devesh_joshi_air1.jpg",
			isCircle: false
		},
		{
			title: "Vivek Gupta",
			badge: "AIR 225 JEE Adv",
			image: "/uploads/pcp/theme_toppers/vivek_gupta_air225.jpg",
			isCircle: true
		},
		{
			title: "PCP Campus",
			badge: "100+ Acres Hub",
			image: "/uploads/pcp/pcp_sikar_campus_square.png",
			isCircle: false
		},
		{
			title: "Saurabh Agarwal",
			badge: "AIR 87 AIIMS",
			image: "/uploads/pcp/theme_toppers/saurabh_agarwal_air87.jpg",
			isCircle: true
		},
		{
			title: "Vikas Dhakharwal",
			badge: "AIR 779 IIT Kanpur",
			image: "/uploads/pcp/theme_toppers/vikas_dhakharwal_air779.jpg",
			isCircle: false
		}
	];
	const bgRow2 = [
		{
			title: "Navdeep Mann",
			badge: "AIR 469 IIT Delhi",
			image: "/uploads/pcp/theme_toppers/navdeep_mann_air469.jpg",
			isCircle: false
		},
		{
			title: "Smart Classes",
			badge: "Digital AI Desks",
			image: "/uploads/pcp/pcp_classroom_smart_board.png",
			isCircle: true
		},
		{
			title: "Nikhil",
			badge: "99.9478 %tile JEE",
			image: "/uploads/pcp/theme_toppers/nikhil_jeemain.jpg",
			isCircle: true
		},
		{
			title: "Braj Kishor",
			badge: "AIR 677 IIT-R",
			image: "/uploads/pcp/theme_toppers/braj_kishor_air677.jpg",
			isCircle: false
		},
		{
			title: "Doubt Counters",
			badge: "12-Hr Faculty Desks",
			image: "/uploads/pcp/pcp_doubt_counter_mentoring.png",
			isCircle: false
		}
	];
	const bgRow3 = [
		{
			title: "Rahul Kumawat",
			badge: "Top Percentile JEE",
			image: "/uploads/pcp/theme_toppers/rahul_kumawat_jeemain.jpg",
			isCircle: true
		},
		{
			title: "Devesh AIIMS",
			badge: "AIIMS New Delhi",
			image: "/uploads/pcp/theme_toppers/devesh_joshi.jpg",
			isCircle: false
		},
		{
			title: "Vivek IIT-B",
			badge: "IIT Bombay Ranker",
			image: "/uploads/pcp/theme_toppers/vivek_gupta.jpg",
			isCircle: true
		},
		{
			title: "Hostel Life",
			badge: "Disciplined Routine",
			image: "/uploads/pcp/pcp_hostel_study_room.png",
			isCircle: false
		},
		{
			title: "Saurabh AIIMS",
			badge: "Classroom Ranker",
			image: "/uploads/pcp/theme_toppers/saurabh_agarwal.jpg",
			isCircle: true
		}
	];
	const [activeStep, setActiveStep] = useState(0);
	useEffect(() => {
		const interval = setInterval(() => {
			setActiveStep((prev) => (prev + 1) % 6);
		}, 1400);
		return () => clearInterval(interval);
	}, []);
	const waveMilestones = [
		{
			id: 0,
			x: 60,
			y: 275,
			isPeak: false,
			title: "Foundation Class 9-10",
			tag: "Base Setup",
			subtitle: "NCERT Groundwork & Science Foundation",
			thumb: null,
			icon: "foundation"
		},
		{
			id: 1,
			x: 200,
			y: 130,
			isPeak: true,
			title: "AIR 779 IIT Kanpur",
			tag: "JEE Advanced",
			subtitle: "Vikas Dhakharwal • PCP Classroom",
			thumb: "/uploads/pcp/theme_toppers/vikas_dhakharwal_air779.jpg",
			icon: "topper"
		},
		{
			id: 2,
			x: 345,
			y: 275,
			isPeak: false,
			title: "12-Hr Faculty Doubt Desks",
			tag: "Personal Counters",
			subtitle: "Continuous 1-on-1 Doubt Solving (8am - 8pm)",
			thumb: null,
			icon: "clock"
		},
		{
			id: 3,
			x: 490,
			y: 130,
			isPeak: true,
			title: "AIR 225 IIT Bombay",
			tag: "JEE Topper",
			subtitle: "Vivek Gupta • 99.99 Percentile",
			thumb: "/uploads/pcp/theme_toppers/vivek_gupta_air225.jpg",
			icon: "topper"
		},
		{
			id: 4,
			x: 630,
			y: 275,
			isPeak: false,
			title: "1,000+ Real Mocks",
			tag: "DPP & Test Series",
			subtitle: "Weekly All-India NCERT Standard Mocks",
			thumb: null,
			icon: "target"
		},
		{
			id: 5,
			x: 765,
			y: 95,
			isPeak: true,
			title: "AIR 1 NEET (720/720)",
			tag: "Historic AIR 1",
			subtitle: "Devesh Joshi • AIIMS New Delhi",
			thumb: "/uploads/pcp/theme_toppers/devesh_joshi_air1.jpg",
			isApex: true,
			icon: "trophy"
		}
	];
	waveMilestones[activeStep] || waveMilestones[0];
	const journeyWaveSegments = [
		"M 60 275",
		"M 60 275 C 115 275, 145 130, 200 130",
		"M 60 275 C 115 275, 145 130, 200 130 C 255 130, 290 275, 345 275",
		"M 60 275 C 115 275, 145 130, 200 130 C 255 130, 290 275, 345 275 C 400 275, 435 130, 490 130",
		"M 60 275 C 115 275, 145 130, 200 130 C 255 130, 290 275, 345 275 C 400 275, 435 130, 490 130 C 545 130, 575 275, 630 275",
		"M 60 275 C 115 275, 145 130, 200 130 C 255 130, 290 275, 345 275 C 400 275, 435 130, 490 130 C 545 130, 575 275, 630 275 C 685 275, 715 95, 765 95"
	];
	const journeyAreaSegments = [
		"M 60 275 L 60 370 L 60 370 Z",
		"M 60 275 C 115 275, 145 130, 200 130 L 200 370 L 60 370 Z",
		"M 60 275 C 115 275, 145 130, 200 130 C 255 130, 290 275, 345 275 L 345 370 L 60 370 Z",
		"M 60 275 C 115 275, 145 130, 200 130 C 255 130, 290 275, 345 275 C 400 275, 435 130, 490 130 L 490 370 L 60 370 Z",
		"M 60 275 C 115 275, 145 130, 200 130 C 255 130, 290 275, 345 275 C 400 275, 435 130, 490 130 C 545 130, 575 275, 630 275 L 630 370 L 60 370 Z",
		"M 60 275 C 115 275, 145 130, 200 130 C 255 130, 290 275, 345 275 C 400 275, 435 130, 490 130 C 545 130, 575 275, 630 275 C 685 275, 715 95, 765 95 L 765 370 L 60 370 Z"
	];
	journeyWaveSegments[5];
	journeyWaveSegments[activeStep] || journeyWaveSegments[0];
	journeyAreaSegments[activeStep] || journeyAreaSegments[0];
	return /* @__PURE__ */ jsxs("section", {
		id: "hero231",
		className: "relative pt-0 pb-2 sm:pb-3 lg:pb-4 bg-white text-slate-900 overflow-hidden font-sans select-none",
		children: [
			/* @__PURE__ */ jsx("style", { children: `
                @keyframes heroTickerGlide {
                    0% { transform: translateX(0%); }
                    100% { transform: translateX(-50%); }
                }
                .animate-hero-marquee {
                    display: flex;
                    width: max-content;
                    animation: heroTickerGlide 26s linear infinite;
                }
                .animate-hero-marquee:hover {
                    animation-play-state: paused;
                }

                /* 3 Background Rows Moving Left to Right */
                @keyframes bgMarqueeLTR {
                    0% { transform: translateX(-50%); }
                    100% { transform: translateX(0%); }
                }
                .animate-bg-row-1 {
                    display: flex;
                    width: max-content;
                    animation: bgMarqueeLTR 42s linear infinite;
                }
                .animate-bg-row-2 {
                    display: flex;
                    width: max-content;
                    animation: bgMarqueeLTR 34s linear infinite;
                }
                .animate-bg-row-3 {
                    display: flex;
                    width: max-content;
                    animation: bgMarqueeLTR 48s linear infinite;
                }

                @keyframes centerLineGlow {
                    0%, 100% { filter: drop-shadow(0 0 4px rgba(91, 64, 207, 0.45)); opacity: 0.92; }
                    50% { filter: drop-shadow(0 0 10px rgba(91, 64, 207, 0.95)); opacity: 1; }
                }
                .animate-center-glow {
                    animation: centerLineGlow 2.5s ease-in-out infinite;
                }

                @keyframes centerDashFlow {
                    0% { stroke-dashoffset: 80; }
                    100% { stroke-dashoffset: 0; }
                }
                .animate-center-dash {
                    stroke-dasharray: 8 6;
                    animation: centerDashFlow 4s linear infinite;
                }

                /* Desktop Milestone Card Transforms (Rock-Solid CSS) */
                @media (min-width: 640px) {
                    .wave-card-pos-0 { transform: translate(0%, 18%); }
                    .wave-card-pos-1 { transform: translate(-50%, -115%); }
                    .wave-card-pos-2 { transform: translate(-50%, 18%); }
                    .wave-card-pos-3 { transform: translate(-50%, -115%); }
                    .wave-card-pos-4 { transform: translate(-50%, 18%); }
                    .wave-card-pos-5 { transform: translate(-102%, -25%); }
                }
            ` }),
			/* @__PURE__ */ jsxs("div", {
				className: "absolute inset-0 overflow-hidden pointer-events-none select-none z-0 opacity-15 sm:opacity-20 flex flex-col justify-around py-4",
				children: [
					/* @__PURE__ */ jsx("div", {
						className: "w-full overflow-hidden",
						children: /* @__PURE__ */ jsx("div", {
							className: "animate-bg-row-1 flex items-center gap-4 sm:gap-6",
							children: [...bgRow1, ...bgRow1].map((item, idx) => /* @__PURE__ */ jsxs("div", {
								className: `relative w-24 h-24 sm:w-32 sm:h-32 shrink-0 overflow-hidden border-2 bg-slate-900 shadow-sm ${item.isCircle ? "rounded-full border-[#280063]/70" : "rounded-2xl border-purple-300/80"}`,
								children: [/* @__PURE__ */ jsx("img", {
									src: item.image,
									alt: item.title,
									width: "128",
									height: "128",
									loading: "lazy",
									decoding: "async",
									className: "w-full h-full object-cover grayscale contrast-110"
								}), /* @__PURE__ */ jsx("div", {
									className: "absolute bottom-1.5 inset-x-1 text-center",
									children: /* @__PURE__ */ jsx("span", {
										className: "inline-block px-1.5 py-0.2 rounded-full bg-slate-950/85 backdrop-blur-md text-white text-[8px] sm:text-xs font-extrabold uppercase tracking-tight border border-white/20 whitespace-nowrap",
										children: item.badge
									})
								})]
							}, `r1-${idx}`))
						})
					}),
					/* @__PURE__ */ jsx("div", {
						className: "w-full overflow-hidden",
						children: /* @__PURE__ */ jsx("div", {
							className: "animate-bg-row-2 flex items-center gap-4 sm:gap-6",
							children: [...bgRow2, ...bgRow2].map((item, idx) => /* @__PURE__ */ jsxs("div", {
								className: `relative w-24 h-24 sm:w-32 sm:h-32 shrink-0 overflow-hidden border-2 bg-slate-900 shadow-sm ${item.isCircle ? "rounded-full border-[#280063]/70" : "rounded-2xl border-purple-300/80"}`,
								children: [/* @__PURE__ */ jsx("img", {
									src: item.image,
									alt: item.title,
									width: "128",
									height: "128",
									loading: "lazy",
									decoding: "async",
									className: "w-full h-full object-cover grayscale contrast-110"
								}), /* @__PURE__ */ jsx("div", {
									className: "absolute bottom-1.5 inset-x-1 text-center",
									children: /* @__PURE__ */ jsx("span", {
										className: "inline-block px-1.5 py-0.2 rounded-full bg-slate-950/85 backdrop-blur-md text-white text-[8px] sm:text-xs font-extrabold uppercase tracking-tight border border-white/20 whitespace-nowrap",
										children: item.badge
									})
								})]
							}, `r2-${idx}`))
						})
					}),
					/* @__PURE__ */ jsx("div", {
						className: "w-full overflow-hidden",
						children: /* @__PURE__ */ jsx("div", {
							className: "animate-bg-row-3 flex items-center gap-4 sm:gap-6",
							children: [...bgRow3, ...bgRow3].map((item, idx) => /* @__PURE__ */ jsxs("div", {
								className: `relative w-24 h-24 sm:w-32 sm:h-32 shrink-0 overflow-hidden border-2 bg-slate-900 shadow-sm ${item.isCircle ? "rounded-full border-[#280063]/70" : "rounded-2xl border-purple-300/80"}`,
								children: [/* @__PURE__ */ jsx("img", {
									src: item.image,
									alt: item.title,
									width: "128",
									height: "128",
									loading: "lazy",
									decoding: "async",
									className: "w-full h-full object-cover grayscale contrast-110"
								}), /* @__PURE__ */ jsx("div", {
									className: "absolute bottom-1.5 inset-x-1 text-center",
									children: /* @__PURE__ */ jsx("span", {
										className: "inline-block px-1.5 py-0.2 rounded-full bg-slate-950/85 backdrop-blur-md text-white text-[8px] sm:text-xs font-extrabold uppercase tracking-tight border border-white/20 whitespace-nowrap",
										children: item.badge
									})
								})]
							}, `r3-${idx}`))
						})
					}),
					/* @__PURE__ */ jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-white via-white/80 to-white/90" }),
					/* @__PURE__ */ jsx("div", { className: "absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-white to-transparent" }),
					/* @__PURE__ */ jsx("div", { className: "absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-white to-transparent" })
				]
			}),
			/* @__PURE__ */ jsx("div", {
				className: "relative z-10 w-full max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-8 pt-2 sm:pt-3 lg:pt-4",
				children: /* @__PURE__ */ jsxs("div", {
					className: "grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center relative",
					children: [/* @__PURE__ */ jsxs("div", {
						className: "lg:col-span-12 max-w-4xl mx-auto flex flex-col items-center text-center relative z-20",
						children: [
							/* @__PURE__ */ jsxs("h1", {
								className: "text-3xl sm:text-4xl lg:text-[44px] xl:text-[48px] font-black tracking-normal text-slate-900 leading-snug sm:leading-tight mb-5",
								children: [/* @__PURE__ */ jsx("span", { children: "Rankers Built With " }), /* @__PURE__ */ jsxs("span", {
									className: "inline-block whitespace-nowrap text-[#280063] underline decoration-[#280063]/30 underline-offset-8",
									children: [currentText || "\xA0", /* @__PURE__ */ jsx("span", { className: "inline-block w-[3px] h-[0.85em] ml-1 bg-[#280063] animate-pulse align-middle" })]
								})]
							}),
							/* @__PURE__ */ jsx("p", {
								className: "text-sm sm:text-base text-slate-600 max-w-2xl leading-relaxed font-normal mb-8",
								children: "Classroom excellence powered by Prince Eduhub's 25-year academic legacy. Producing All India Rank 1 in NEET and top percentiles in JEE with continuous 12-hour faculty doubt desks and residential mentorship."
							}),
							/* @__PURE__ */ jsxs("div", {
								className: "flex flex-row items-center justify-center gap-2.5 sm:gap-3.5 w-full sm:w-auto mb-6 sm:mb-8",
								children: [/* @__PURE__ */ jsxs("a", {
									href: "/category/jee-coachings",
									className: "flex-1 sm:flex-initial relative inline-flex items-center justify-center gap-1.5 sm:gap-2 px-5 sm:px-8 py-2.5 sm:py-3.5 rounded-xl overflow-hidden bg-[#280063] border border-[#280063] text-white font-bold text-xs sm:text-sm shadow-none transition-all group cursor-pointer text-center",
									children: [/* @__PURE__ */ jsx("span", { className: "absolute inset-0 w-full h-full bg-[#280063] -translate-x-full group-hover:translate-x-0 transition-transform duration-500 ease-out pointer-events-none" }), /* @__PURE__ */ jsxs("span", {
										className: "relative z-10 flex items-center justify-center gap-1 sm:gap-2",
										children: [
											/* @__PURE__ */ jsx("span", {
												className: "sm:hidden",
												children: "Apply Admission"
											}),
											/* @__PURE__ */ jsx("span", {
												className: "hidden sm:inline",
												children: "Apply for Admission"
											}),
											/* @__PURE__ */ jsx(ArrowUpRight, { className: "w-3.5 h-3.5 sm:w-4 sm:h-4 text-purple-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform shrink-0" })
										]
									})]
								}), /* @__PURE__ */ jsxs("a", {
									href: "#services",
									className: "flex-1 sm:flex-initial relative inline-flex items-center justify-center gap-1.5 sm:gap-2 px-4 sm:px-7 py-2.5 sm:py-3.5 rounded-xl bg-slate-100 hover:bg-purple-50 text-slate-900 hover:text-[#280063] font-bold text-xs sm:text-sm transition-all border border-slate-300/80 hover:border-purple-300 shadow-none cursor-pointer text-center",
									children: [
										/* @__PURE__ */ jsx("span", {
											className: "sm:hidden",
											children: "All Programs"
										}),
										/* @__PURE__ */ jsx("span", {
											className: "hidden sm:inline",
											children: "Explore All Programs"
										}),
										/* @__PURE__ */ jsx(ArrowUpRight, { className: "w-3.5 h-3.5 sm:w-4 sm:h-4 text-slate-700 shrink-0" })
									]
								})]
							}),
							/* @__PURE__ */ jsxs("div", {
								className: "flex items-center justify-center gap-3.5 w-full max-w-xl mx-auto mb-1",
								children: [/* @__PURE__ */ jsxs("div", {
									className: "flex -space-x-2.5 overflow-hidden",
									children: [
										/* @__PURE__ */ jsx("img", {
											src: "/uploads/pcp/theme_toppers/devesh_joshi.jpg",
											alt: "Devesh Joshi AIR 1",
											width: "40",
											height: "40",
											loading: "lazy",
											decoding: "async",
											className: "w-10 h-10 rounded-full border-2 border-white object-cover shadow-2xs"
										}),
										/* @__PURE__ */ jsx("img", {
											src: "/uploads/pcp/theme_toppers/vivek_gupta.jpg",
											alt: "Vivek Gupta AIR 225",
											width: "40",
											height: "40",
											loading: "lazy",
											decoding: "async",
											className: "w-10 h-10 rounded-full border-2 border-white object-cover shadow-2xs"
										}),
										/* @__PURE__ */ jsx("img", {
											src: "/uploads/pcp/theme_toppers/saurabh_agarwal.jpg",
											alt: "Saurabh Agarwal AIR 87",
											width: "40",
											height: "40",
											loading: "lazy",
											decoding: "async",
											className: "w-10 h-10 rounded-full border-2 border-white object-cover shadow-2xs"
										}),
										/* @__PURE__ */ jsx("div", {
											className: "w-10 h-10 rounded-full bg-gradient-to-br bg-[#280063] border-2 border-white flex items-center justify-center text-white text-xs font-black shadow-2xs",
											children: "AIR 1"
										})
									]
								}), /* @__PURE__ */ jsxs("div", {
									className: "text-left",
									children: [/* @__PURE__ */ jsx("p", {
										className: "font-extrabold text-slate-900 text-xs sm:text-sm leading-tight whitespace-nowrap",
										children: "1,000+ MBBS & IIT Selections"
									}), /* @__PURE__ */ jsxs("p", {
										className: "text-slate-500 text-xs mt-0.5 font-medium flex items-center gap-1.5 whitespace-nowrap",
										children: [/* @__PURE__ */ jsx("span", {
											className: "flex text-amber-400 gap-0.5",
											children: [...Array(5)].map((_, i) => /* @__PURE__ */ jsx(Star, { className: "w-3 h-3 fill-amber-400 text-amber-400" }, i))
										}), /* @__PURE__ */ jsx("span", { children: "4.6/5 Overall Rating (1,315+ Reviews)" })]
									})]
								})]
							})
						]
					}), false]
				})
			})
		]
	});
}
//#endregion
export { PcpHeroSection as default };
