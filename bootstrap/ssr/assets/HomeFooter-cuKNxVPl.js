import { t as __exportAll } from "./rolldown-runtime-D7D4PA-g.js";
import { a as Twitter, n as Instagram, o as Youtube, t as Facebook } from "./BrandIcons-EKrvry51.js";
import { t as ElasticMesh } from "./ElasticMesh-CpuXJNaH.js";
import { jsx, jsxs } from "react/jsx-runtime";
import { useState } from "react";
import { Award, CheckCircle2, Send, Star } from "lucide-react";
//#region resources/js/Pages/HomeComponents/HomeFooter.tsx
var HomeFooter_exports = /* @__PURE__ */ __exportAll({ default: () => HomeFooter });
function HomeFooter({ global_nav: passedNav }) {
	const pathname = typeof window !== "undefined" ? window.location.pathname : "";
	const [email, setEmail] = useState("");
	const [subscribed, setSubscribed] = useState(false);
	if (pathname?.startsWith("/blog/admin")) return null;
	const getLinkHref = (page) => {
		if (!page) return "#";
		if (page.startsWith("http://") || page.startsWith("https://")) return page;
		if (page.startsWith("/")) return page;
		const basePath = typeof window !== "undefined" && window.BASE_PATH ? window.BASE_PATH : "";
		if (page === "landing" || page === "/") return (basePath || "") + "/";
		return (basePath || "") + "/" + page;
	};
	const handleSubscribe = async (e) => {
		e.preventDefault();
		if (!email) return;
		setSubscribed(true);
		setTimeout(() => {
			setEmail("");
		}, 2500);
	};
	return /* @__PURE__ */ jsxs("footer", {
		className: "relative bg-gradient-to-b from-[#E0DCFF] via-white to-[#E0DCFF] text-slate-800 pt-14 pb-2 sm:pb-3 overflow-hidden w-full border-t border-purple-200/90 font-sans selection:bg-[#280063] selection:text-white select-none",
		children: [
			/* @__PURE__ */ jsx("div", {
				className: "absolute top-1/4 -left-20 w-[550px] h-[550px] bg-purple-200/40 rounded-full blur-[140px] pointer-events-none",
				"aria-hidden": "true"
			}),
			/* @__PURE__ */ jsx("div", {
				className: "absolute bottom-6 -left-10 w-[420px] h-[420px] bg-purple-100/50 rounded-full blur-[120px] pointer-events-none",
				"aria-hidden": "true"
			}),
			/* @__PURE__ */ jsx("div", {
				className: "absolute top-1/3 -right-20 w-[550px] h-[550px] bg-[#280063]/15 rounded-full blur-[140px] pointer-events-none",
				"aria-hidden": "true"
			}),
			/* @__PURE__ */ jsx("div", {
				className: "absolute bottom-10 -right-10 w-[450px] h-[450px] bg-purple-200/35 rounded-full blur-[130px] pointer-events-none",
				"aria-hidden": "true"
			}),
			/* @__PURE__ */ jsx("div", { className: "absolute top-0 inset-x-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#280063]/60 via-[#280063]/60 to-transparent" }),
			/* @__PURE__ */ jsxs("div", {
				className: "w-full max-w-[1520px] mx-auto relative z-10 px-4 sm:px-6 lg:px-8 pt-8",
				children: [/* @__PURE__ */ jsxs("div", {
					className: "grid grid-cols-2 lg:grid-cols-4 gap-x-5 sm:gap-x-8 lg:gap-x-6 xl:gap-x-8 gap-y-10 lg:gap-y-0 mb-14 items-start",
					children: [
						/* @__PURE__ */ jsxs("div", {
							className: "col-span-2 lg:col-span-1 space-y-4",
							children: [
								/* @__PURE__ */ jsxs("div", {
									className: "flex flex-col items-start gap-1",
									children: [
										/* @__PURE__ */ jsx("span", {
											className: "text-xs sm:text-[13px] font-bold text-[#280063] tracking-wide",
											children: "Your Search will End Here..."
										}),
										/* @__PURE__ */ jsxs("div", {
											className: "flex items-center gap-2 mt-0.5",
											children: [/* @__PURE__ */ jsxs("h2", {
												className: "text-3xl sm:text-4xl font-black text-[#280063] tracking-tight leading-none",
												children: ["PCP ", /* @__PURE__ */ jsx("span", {
													className: "text-[#990100]",
													children: "SIKAR"
												})]
											}), /* @__PURE__ */ jsx("div", {
												className: "px-2.5 py-1 rounded-md bg-[#FFCC00] text-slate-950 text-xs font-black uppercase tracking-wider shadow-sm",
												children: "IIT-JEE • NEET"
											})]
										}),
										/* @__PURE__ */ jsx("p", {
											className: "text-xs text-[#280063] font-bold tracking-wider uppercase mt-1",
											children: "Premier Division of Prince Eduhub • Sikar & Jaipur"
										})
									]
								}),
								/* @__PURE__ */ jsxs("p", {
									className: "text-xs sm:text-sm text-slate-700 leading-relaxed font-normal pt-1 max-w-xl lg:max-w-none",
									children: [
										/* @__PURE__ */ jsx("strong", { children: "PCP Sikar (Prince Career Pioneer)" }),
										" is North India's premier classroom coaching institute for NEET-UG and IIT-JEE, operational since 2009. Running under the visionary aegis of ",
										/* @__PURE__ */ jsx("strong", { children: "Prince Eduhub" }),
										" (25+ years of academic excellence in Sikar, Rajasthan)."
									]
								}),
								/* @__PURE__ */ jsx("div", {
									className: "flex items-center gap-2 pt-1",
									children: [
										{
											Icon: Facebook,
											url: "https://www.facebook.com/pcpsikar",
											name: "Facebook"
										},
										{
											Icon: Youtube,
											url: "https://www.youtube.com/@pcpsikar",
											name: "YouTube"
										},
										{
											Icon: Instagram,
											url: "https://www.instagram.com/pcp_sikar",
											name: "Instagram"
										},
										{
											Icon: Twitter,
											url: "https://x.com/pcp_sikar",
											name: "X"
										}
									].map(({ Icon, url, name }, i) => /* @__PURE__ */ jsx("a", {
										href: url,
										target: "_blank",
										rel: "noopener noreferrer",
										"aria-label": `PCP Sikar on ${name}`,
										className: "w-9 h-9 rounded-full bg-white border border-purple-200/90 flex items-center justify-center text-[#280063] hover:text-white hover:bg-[#280063] hover:border-[#280063] transition-all duration-200 shadow-2xs hover:scale-105",
										children: /* @__PURE__ */ jsx(Icon, { className: "w-4 h-4" })
									}, i))
								})
							]
						}),
						/* @__PURE__ */ jsxs("div", {
							className: "col-span-1 space-y-3",
							children: [/* @__PURE__ */ jsxs("h4", {
								className: "text-xs font-black text-slate-900 uppercase tracking-wider flex items-center gap-2 whitespace-nowrap",
								children: [/* @__PURE__ */ jsx("span", { className: "w-2 h-2 rounded-full bg-amber-500 shrink-0" }), /* @__PURE__ */ jsx("span", { children: "Courses & Batches" })]
							}), /* @__PURE__ */ jsxs("ul", {
								className: "space-y-2 text-xs sm:text-xs text-slate-700 list-none p-0 m-0 font-semibold",
								children: [
									/* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx("a", {
										href: getLinkHref("courses/neet-ug"),
										className: "hover:text-[#280063] hover:translate-x-1 inline-block transition-transform",
										children: "NEET-UG Target (Pre-Medical)"
									}) }),
									/* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx("a", {
										href: getLinkHref("courses/neet-ug"),
										className: "hover:text-[#280063] hover:translate-x-1 inline-block transition-transform",
										children: "NEET Droppers & Repeaters Batch"
									}) }),
									/* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx("a", {
										href: getLinkHref("courses/iit-jee"),
										className: "hover:text-[#280063] hover:translate-x-1 inline-block transition-transform",
										children: "IIT-JEE (Main + Advanced)"
									}) }),
									/* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx("a", {
										href: getLinkHref("courses/iit-jee"),
										className: "hover:text-[#280063] hover:translate-x-1 inline-block transition-transform",
										children: "JEE Repeater / Drop Batch"
									}) }),
									/* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx("a", {
										href: getLinkHref("courses/pre-foundation"),
										className: "hover:text-[#280063] hover:translate-x-1 inline-block transition-transform",
										children: "Pre-Foundation (Class 5th to 10th)"
									}) }),
									/* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx("a", {
										href: getLinkHref("courses/nda-defence"),
										className: "hover:text-[#280063] hover:translate-x-1 inline-block transition-transform",
										children: "Prince Defence Academy (NDA)"
									}) }),
									/* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx("a", {
										href: getLinkHref("fee-structure"),
										className: "hover:text-[#280063] hover:translate-x-1 inline-block transition-transform",
										children: "Fee Structure & Scholarships"
									}) }),
									/* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx("a", {
										href: getLinkHref("courses"),
										className: "hover:text-[#280063] hover:translate-x-1 inline-block transition-transform font-bold text-[#280063]",
										children: "Explore All Programs →"
									}) })
								]
							})]
						}),
						/* @__PURE__ */ jsxs("div", {
							className: "col-span-1 space-y-3",
							children: [/* @__PURE__ */ jsxs("h4", {
								className: "text-xs font-black text-slate-900 uppercase tracking-wider flex items-center gap-2 whitespace-nowrap",
								children: [/* @__PURE__ */ jsx("span", { className: "w-2 h-2 rounded-full bg-[#280063] shrink-0" }), /* @__PURE__ */ jsx("span", { children: "Quick Links" })]
							}), /* @__PURE__ */ jsxs("ul", {
								className: "space-y-2 text-xs sm:text-xs text-slate-700 list-none p-0 m-0 font-semibold",
								children: [
									/* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx("a", {
										href: getLinkHref("results"),
										className: "hover:text-[#280063] hover:translate-x-1 inline-block transition-transform font-bold text-[#280063]",
										children: "PCP Sikar Results (All Streams)"
									}) }),
									/* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx("a", {
										href: getLinkHref("results/jee-main"),
										className: "hover:text-[#280063] hover:translate-x-1 inline-block transition-transform",
										children: "JEE Main Results: Yearwise"
									}) }),
									/* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx("a", {
										href: getLinkHref("results/jee-advanced"),
										className: "hover:text-[#280063] hover:translate-x-1 inline-block transition-transform",
										children: "JEE Advanced Results: Yearwise"
									}) }),
									/* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx("a", {
										href: getLinkHref("results/neet"),
										className: "hover:text-[#280063] hover:translate-x-1 inline-block transition-transform",
										children: "NEET-UG Results: Yearwise"
									}) }),
									/* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx("a", {
										href: "#results-orbit",
										className: "hover:text-[#280063] hover:translate-x-1 inline-block transition-transform",
										children: "PCP Hall of Fame"
									}) }),
									/* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx("a", {
										href: "#journey",
										className: "hover:text-[#280063] hover:translate-x-1 inline-block transition-transform",
										children: "Our Campus Journey"
									}) }),
									/* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsxs("a", {
										href: "#reviews",
										className: "hover:text-[#280063] hover:translate-x-1 inline-flex items-center gap-1 transition-transform",
										children: [
											/* @__PURE__ */ jsx("span", { children: "Google Reviews (4.6" }),
											/* @__PURE__ */ jsx(Star, { className: "w-3 h-3 fill-amber-400 text-amber-400 inline" }),
											/* @__PURE__ */ jsx("span", { children: ")" })
										]
									}) }),
									/* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx("a", {
										href: "#faq-section",
										className: "hover:text-[#280063] hover:translate-x-1 inline-block transition-transform",
										children: "Frequently Asked Questions"
									}) }),
									/* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx("a", {
										href: getLinkHref("about-us"),
										className: "hover:text-[#280063] hover:translate-x-1 inline-block transition-transform",
										children: "About Prince Eduhub"
									}) }),
									/* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx("a", {
										href: getLinkHref("jaipur"),
										className: "hover:text-[#280063] hover:translate-x-1 inline-block transition-transform",
										children: "PCP Jaipur (Gopalpura)"
									}) }),
									/* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx("a", {
										href: getLinkHref("fee-structure#scholarship-calculator"),
										className: "hover:text-[#280063] hover:translate-x-1 inline-block transition-transform",
										children: "Scholarship Calculator"
									}) }),
									/* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx("a", {
										href: getLinkHref("contact"),
										className: "hover:text-[#280063] hover:translate-x-1 inline-block transition-transform",
										children: "Contact Counseling Desks"
									}) }),
									/* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx("a", {
										href: "https://pcpsikar.com/",
										target: "_blank",
										rel: "noreferrer",
										className: "hover:text-[#280063] hover:translate-x-1 inline-block transition-transform",
										children: "Official Portal"
									}) })
								]
							})]
						}),
						/* @__PURE__ */ jsxs("div", {
							className: "col-span-2 lg:col-span-1 space-y-3",
							children: [
								/* @__PURE__ */ jsxs("h4", {
									className: "text-xs font-black text-slate-900 uppercase tracking-wider flex items-center gap-2 whitespace-nowrap",
									children: [/* @__PURE__ */ jsx("span", { className: "w-2 h-2 rounded-full bg-emerald-500 shrink-0" }), /* @__PURE__ */ jsx("span", { children: "Admissions Updates" })]
								}),
								/* @__PURE__ */ jsx("p", {
									className: "text-xs text-slate-700 leading-relaxed font-normal max-w-lg lg:max-w-none",
									children: "Receive updates on NEET/JEE exam alerts, answer keys, and P-SAT scholarship dates."
								}),
								subscribed ? /* @__PURE__ */ jsxs("div", {
									className: "p-3 rounded-xl bg-purple-50 border border-purple-200 text-xs text-[#280063] font-bold flex items-center gap-2 shadow-2xs",
									children: [/* @__PURE__ */ jsx(CheckCircle2, { className: "w-4 h-4 text-emerald-600" }), /* @__PURE__ */ jsx("span", { children: "Thank you for subscribing!" })]
								}) : /* @__PURE__ */ jsxs("form", {
									onSubmit: handleSubscribe,
									className: "space-y-2 max-w-md lg:max-w-none",
									children: [/* @__PURE__ */ jsxs("div", {
										className: "relative",
										children: [/* @__PURE__ */ jsx("input", {
											type: "email",
											required: true,
											value: email,
											onChange: (e) => setEmail(e.target.value),
											placeholder: "Enter parent/student email",
											className: "w-full px-3.5 py-2.5 rounded-xl bg-white border border-purple-200/90 text-slate-900 placeholder:text-slate-500 text-xs focus:border-[#280063] focus:ring-2 focus:ring-purple-100 outline-none shadow-2xs"
										}), /* @__PURE__ */ jsxs("button", {
											type: "submit",
											className: "absolute right-1.5 top-1.5 bottom-1.5 px-3 rounded-lg bg-gradient-to-r from-[#280063] to-[#280063] hover:from-[#280063] hover:to-[#4931b0] text-white font-bold text-xs flex items-center gap-1 transition-all",
											children: [/* @__PURE__ */ jsx("span", { children: "Join" }), /* @__PURE__ */ jsx(Send, { className: "w-3 h-3" })]
										})]
									}), /* @__PURE__ */ jsx("span", {
										className: "text-xs text-slate-600 font-medium block",
										children: "Official alerts only. No spam. Unsubscribe anytime."
									})]
								}),
								/* @__PURE__ */ jsx("div", {
									className: "pt-2",
									children: /* @__PURE__ */ jsxs("div", {
										className: "p-3 rounded-xl bg-purple-50/70 border border-purple-100 flex items-center gap-2.5 shadow-2xs max-w-md lg:max-w-none",
										children: [/* @__PURE__ */ jsx(Award, { className: "w-4 h-4 text-amber-500 shrink-0" }), /* @__PURE__ */ jsx("span", {
											className: "text-xs text-slate-800 font-semibold",
											children: "Rajasthan's Highest Selection Ratio in NEET & JEE"
										})]
									})
								})
							]
						})
					]
				}), /* @__PURE__ */ jsxs("div", {
					className: "pt-8 border-t border-purple-100 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-700 font-medium",
					children: [/* @__PURE__ */ jsxs("div", { children: [
						"© ",
						(/* @__PURE__ */ new Date()).getFullYear(),
						" ",
						/* @__PURE__ */ jsx("strong", { children: "PCP Sikar (Prince Career Pioneer)" }),
						". A constituent unit of ",
						/* @__PURE__ */ jsx("strong", { children: "Prince Eduhub" }),
						". All rights reserved."
					] }), /* @__PURE__ */ jsxs("div", {
						className: "flex items-center gap-4 flex-wrap",
						children: [
							/* @__PURE__ */ jsx("a", {
								href: "/terms",
								className: "hover:text-[#280063] transition-colors",
								children: "Terms of Service"
							}),
							/* @__PURE__ */ jsx("span", {
								className: "text-purple-200",
								children: "•"
							}),
							/* @__PURE__ */ jsx("a", {
								href: "/privacy",
								className: "hover:text-[#280063] transition-colors",
								children: "Privacy Policy"
							}),
							/* @__PURE__ */ jsx("span", {
								className: "text-purple-200",
								children: "•"
							}),
							/* @__PURE__ */ jsx("a", {
								href: "/sitemap.xml",
								className: "hover:text-[#280063] transition-colors",
								children: "Sitemap"
							}),
							/* @__PURE__ */ jsx("span", {
								className: "text-purple-200",
								children: "•"
							}),
							/* @__PURE__ */ jsx("span", {
								className: "text-[#280063] font-semibold",
								children: "Sikar • Jaipur"
							})
						]
					})]
				})]
			}),
			/* @__PURE__ */ jsx("div", {
				className: "relative w-full max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-8 pt-2 pb-0 overflow-hidden",
				children: /* @__PURE__ */ jsx(ElasticMesh, {
					text: "PRINCE",
					material: "balloon",
					color: "#280063",
					accentColor: "#280063",
					inflate: 1,
					shadow: .5
				})
			})
		]
	});
}
//#endregion
export { HomeFooter_exports as n, HomeFooter as t };
