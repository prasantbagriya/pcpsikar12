import { Link } from "@inertiajs/react";
import { jsx, jsxs } from "react/jsx-runtime";
import { useState } from "react";
import { ArrowRight, CheckCircle2, MapPin, Phone, Sparkles, Trophy, X } from "lucide-react";
//#region resources/js/Pages/HomeComponents/PcpJaipurLaunchSection.jsx
function PcpJaipurLaunchSection() {
	const [isModalOpen, setIsModalOpen] = useState(false);
	const [formSubmitted, setFormSubmitted] = useState(false);
	const [formData, setFormData] = useState({
		studentName: "",
		phone: "",
		course: "NEET-UG (Medical)",
		studentClass: "Class 12th / Dropper"
	});
	const handleFormSubmit = (e) => {
		e.preventDefault();
		setFormSubmitted(true);
	};
	return /* @__PURE__ */ jsxs("section", {
		id: "pcp-jaipur-launch",
		className: "w-full py-10 sm:py-14 lg:py-16 bg-white text-slate-900 font-sans relative select-none overflow-hidden",
		children: [
			/* @__PURE__ */ jsx("div", { className: "absolute top-1/2 -left-20 -translate-y-1/2 w-80 sm:w-96 h-80 sm:h-96 bg-purple-200/35 rounded-full blur-[100px] pointer-events-none" }),
			/* @__PURE__ */ jsx("div", { className: "absolute top-1/2 -right-20 -translate-y-1/2 w-80 sm:w-96 h-80 sm:h-96 bg-amber-200/25 rounded-full blur-[100px] pointer-events-none" }),
			/* @__PURE__ */ jsx("div", {
				className: "max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10",
				children: /* @__PURE__ */ jsxs("div", {
					className: "relative rounded-[32px] sm:rounded-[40px] bg-gradient-to-r from-white via-[#E0DCFF] to-[#E0DCFF] border border-purple-200/80 shadow-[0_16px_45px_-15px_rgba(46,8,84,0.08)] p-6 sm:p-8 lg:p-10 pt-10 sm:pt-12",
					children: [/* @__PURE__ */ jsxs("div", {
						className: "absolute -top-5 sm:-top-7 right-6 sm:right-12 z-20 hidden sm:flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#280063] text-white shadow-xl border-2 border-white transform rotate-2 hover:rotate-0 transition-transform",
						children: [/* @__PURE__ */ jsx(Trophy, { className: "w-4 h-4 text-[#FFCC00]" }), /* @__PURE__ */ jsx("span", {
							className: "text-xs font-black tracking-wider uppercase",
							children: "AIR 1 Proven Sikar Team"
						})]
					}), /* @__PURE__ */ jsxs("div", {
						className: "grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center",
						children: [/* @__PURE__ */ jsxs("div", {
							className: "lg:col-span-5 xl:col-span-5 relative flex items-center justify-center order-2 lg:order-1 py-4 sm:py-6",
							children: [
								/* @__PURE__ */ jsx("div", { className: "absolute w-72 h-72 sm:w-88 sm:h-88 rounded-full bg-gradient-to-tr from-purple-200/70 via-purple-100/80 to-amber-100/70 blur-xl pointer-events-none -translate-x-3 -translate-y-2" }),
								/* @__PURE__ */ jsx("div", { className: "absolute w-64 h-64 sm:w-80 sm:h-80 rounded-full bg-gradient-to-br from-purple-100/90 to-amber-50/80 border-2 border-purple-200/80 pointer-events-none -translate-x-4 -translate-y-3" }),
								/* @__PURE__ */ jsx("div", { className: "absolute w-76 h-76 sm:w-92 sm:h-92 rounded-full border-2 border-dashed border-purple-300/60 pointer-events-none animate-[spin_45s_linear_infinite]" }),
								/* @__PURE__ */ jsxs("div", {
									className: "relative z-10 w-full max-w-[420px] sm:max-w-[460px] group",
									children: [
										/* @__PURE__ */ jsx("div", {
											className: "relative w-full aspect-[16/10] rounded-[26px] sm:rounded-[32px] overflow-hidden shadow-[0_20px_50px_-10px_rgba(46,8,84,0.3)] border-4 border-white/95 bg-slate-900",
											children: /* @__PURE__ */ jsx("img", {
												src: "/uploads/pcp/PCPjaipur.webp",
												alt: "PCP Sikar Jaipur Gopalpura Bypass Campus",
												className: "w-full h-full object-cover transform transition-transform duration-700 group-hover:scale-105",
												loading: "lazy",
												decoding: "async",
												onError: (e) => {
													e.currentTarget.src = "/uploads/pcp_campus_building.webp";
												}
											})
										}),
										/* @__PURE__ */ jsx("div", {
											className: "absolute -top-3 -right-2 z-20 pointer-events-none",
											children: /* @__PURE__ */ jsxs("span", {
												className: "inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white text-[#280063] text-xs font-bold shadow-md border border-purple-100",
												children: [/* @__PURE__ */ jsx(MapPin, { className: "w-3.5 h-3.5 text-[#280063]" }), /* @__PURE__ */ jsx("span", { children: "Gopalpura Bypass" })]
											})
										}),
										/* @__PURE__ */ jsx("div", {
											className: "absolute -bottom-3 -left-2 z-20 pointer-events-none",
											children: /* @__PURE__ */ jsxs("span", {
												className: "inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#280063] text-white text-xs font-bold shadow-md border-2 border-white",
												children: [/* @__PURE__ */ jsx(Sparkles, { className: "w-3 h-3 text-amber-300" }), /* @__PURE__ */ jsx("span", { children: "Admissions Open 2026-27" })]
											})
										})
									]
								})
							]
						}), /* @__PURE__ */ jsxs("div", {
							className: "lg:col-span-7 xl:col-span-7 space-y-4 text-left order-1 lg:order-2 lg:pl-4",
							children: [
								/* @__PURE__ */ jsxs("h3", {
									className: "text-2xl sm:text-3xl lg:text-4xl font-black text-slate-900 tracking-tight leading-[1.18]",
									children: [
										"PCP Sikar Now in",
										" ",
										/* @__PURE__ */ jsx("span", {
											className: "text-[#280063]",
											children: "Jaipur!"
										})
									]
								}),
								/* @__PURE__ */ jsx("p", {
									className: "text-xs sm:text-sm text-slate-600 font-normal leading-relaxed max-w-xl",
									children: "Join Sikar’s proven AIR-1 classroom system directly at Gopalpura Bypass. Experience top IITian & Doctor faculties, 12-hour continuous doubt desks, and rigorous Kota-beating discipline without leaving Jaipur."
								}),
								/* @__PURE__ */ jsxs("div", {
									className: "flex flex-wrap items-center gap-2 pt-1",
									children: [
										/* @__PURE__ */ jsxs("span", {
											className: "inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white border border-purple-200 text-[#280063] text-xs font-bold shadow-2xs",
											children: [/* @__PURE__ */ jsx(CheckCircle2, { className: "w-3.5 h-3.5 text-emerald-600" }), /* @__PURE__ */ jsx("span", { children: "Metro Connected" })]
										}),
										/* @__PURE__ */ jsxs("span", {
											className: "inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white border border-purple-200 text-[#280063] text-xs font-bold shadow-2xs",
											children: [/* @__PURE__ */ jsx(CheckCircle2, { className: "w-3.5 h-3.5 text-emerald-600" }), /* @__PURE__ */ jsx("span", { children: "12-Hour Doubt Desks" })]
										}),
										/* @__PURE__ */ jsxs("span", {
											className: "inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white border border-purple-200 text-[#280063] text-xs font-bold shadow-2xs",
											children: [/* @__PURE__ */ jsx(CheckCircle2, { className: "w-3.5 h-3.5 text-emerald-600" }), /* @__PURE__ */ jsx("span", { children: "Target Dropper Batches" })]
										})
									]
								}),
								/* @__PURE__ */ jsxs("div", {
									className: "pt-2 flex flex-wrap items-center gap-3",
									children: [/* @__PURE__ */ jsxs("div", {
										className: "flex items-center -space-x-2.5",
										children: [
											/* @__PURE__ */ jsx("img", {
												src: "/uploads/pcp/NEET2024.jpg",
												alt: "AIR 1 NEET",
												className: "w-10 h-10 rounded-full border-2 border-white object-cover shadow-sm",
												title: "Devesh Joshi • AIR 1"
											}),
											/* @__PURE__ */ jsx("img", {
												src: "/uploads/pcp/Neet-2026.jpg",
												alt: "AIR 87 NEET",
												className: "w-10 h-10 rounded-full border-2 border-white object-cover shadow-sm",
												title: "Saurabh Agarwal • AIR 87"
											}),
											/* @__PURE__ */ jsx("img", {
												src: "/uploads/pcp/JeeAdv-2026.jpg",
												alt: "AIR 225 JEE",
												className: "w-10 h-10 rounded-full border-2 border-white object-cover shadow-sm",
												title: "Vivek Gupta • AIR 225"
											}),
											/* @__PURE__ */ jsx("img", {
												src: "/uploads/pcp/JeeMain2026.png",
												alt: "99.97%tile JEE",
												className: "w-10 h-10 rounded-full border-2 border-white object-cover shadow-sm",
												title: "Navdeep Mann • 99.97%tile"
											}),
											/* @__PURE__ */ jsx("button", {
												type: "button",
												onClick: () => setIsModalOpen(true),
												className: "w-10 h-10 rounded-full bg-[#280063] text-white flex items-center justify-center border-2 border-white shadow-md hover:bg-[#280063] transition-all hover:scale-105 cursor-pointer",
												title: "Register for Jaipur Batches",
												children: /* @__PURE__ */ jsx(ArrowRight, { className: "w-4 h-4" })
											})
										]
									}), /* @__PURE__ */ jsxs("div", {
										className: "text-xs font-bold text-slate-700 leading-tight",
										children: [/* @__PURE__ */ jsx("span", { children: "10,000+ Doctors & 5,000+ IITians" }), /* @__PURE__ */ jsx("span", {
											className: "block text-xs font-medium text-slate-500",
											children: "Produced by PCP Sikar System"
										})]
									})]
								}),
								/* @__PURE__ */ jsxs("div", {
									className: "pt-2 flex flex-wrap items-center gap-3",
									children: [
										/* @__PURE__ */ jsxs("button", {
											type: "button",
											onClick: () => setIsModalOpen(true),
											className: "inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#280063] hover:bg-[#280063] text-white font-semibold text-sm shadow-md hover:shadow-lg transition-all active:scale-95 cursor-pointer",
											children: [/* @__PURE__ */ jsx("span", { children: "Register for Jaipur Center" }), /* @__PURE__ */ jsx(ArrowRight, { className: "w-4 h-4" })]
										}),
										/* @__PURE__ */ jsxs(Link, {
											href: "/jaipur",
											className: "inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#FFCC00] text-[#280063] font-bold text-sm transition-colors no-underline shadow-2xs",
											children: [/* @__PURE__ */ jsx("span", { children: "Explore Jaipur Campus" }), /* @__PURE__ */ jsx(ArrowRight, { className: "w-4 h-4" })]
										}),
										/* @__PURE__ */ jsxs("a", {
											href: "tel:+919610572222",
											className: "inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-white hover:bg-purple-50 text-[#280063] font-bold text-xs border border-purple-200 transition-colors shadow-2xs whitespace-nowrap",
											children: [/* @__PURE__ */ jsx(Phone, { className: "w-3.5 h-3.5 text-[#280063]" }), /* @__PURE__ */ jsx("span", {
												className: "tabular-nums",
												children: "9610-57-2222"
											})]
										})
									]
								})
							]
						})]
					})]
				})
			}),
			isModalOpen && /* @__PURE__ */ jsx("div", {
				className: "fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200",
				onClick: () => setIsModalOpen(false),
				children: /* @__PURE__ */ jsxs("div", {
					className: "bg-white rounded-3xl p-6 sm:p-8 max-w-md w-full shadow-2xl border border-slate-200 relative text-left",
					onClick: (e) => e.stopPropagation(),
					children: [
						/* @__PURE__ */ jsx("button", {
							type: "button",
							onClick: () => setIsModalOpen(false),
							className: "absolute top-4 right-4 w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-500 hover:text-slate-800 transition-colors",
							children: /* @__PURE__ */ jsx(X, { className: "w-4 h-4" })
						}),
						/* @__PURE__ */ jsxs("div", {
							className: "flex items-center gap-2 mb-2",
							children: [/* @__PURE__ */ jsx("span", { className: "w-2.5 h-2.5 rounded-full bg-emerald-500" }), /* @__PURE__ */ jsx("span", {
								className: "text-xs font-bold text-purple-700 uppercase tracking-wider",
								children: "Jaipur Campus Direct Inquiry"
							})]
						}),
						/* @__PURE__ */ jsx("h3", {
							className: "text-xl font-black text-slate-900 leading-tight mb-2",
							children: "Register for Jaipur Center"
						}),
						/* @__PURE__ */ jsx("p", {
							className: "text-xs text-slate-500 mb-5",
							children: "Balaji Tower, Near Ridhi Sidhi Circle, Gopalpura Bypass, Jaipur."
						}),
						formSubmitted ? /* @__PURE__ */ jsxs("div", {
							className: "py-6 text-center space-y-2",
							children: [
								/* @__PURE__ */ jsx("div", {
									className: "w-12 h-12 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto",
									children: /* @__PURE__ */ jsx(CheckCircle2, { className: "w-6 h-6" })
								}),
								/* @__PURE__ */ jsx("h4", {
									className: "text-base font-bold text-slate-900",
									children: "Registration Received!"
								}),
								/* @__PURE__ */ jsxs("p", {
									className: "text-xs text-slate-600",
									children: [
										"Our Jaipur counselor will call you at ",
										formData.phone,
										" shortly."
									]
								}),
								/* @__PURE__ */ jsx("button", {
									type: "button",
									onClick: () => {
										setIsModalOpen(false);
										setFormSubmitted(false);
									},
									className: "mt-4 px-4 py-2 rounded-xl bg-[#280063] text-white text-xs font-bold",
									children: "Close"
								})
							]
						}) : /* @__PURE__ */ jsxs("form", {
							onSubmit: handleFormSubmit,
							className: "space-y-3",
							children: [
								/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("label", {
									className: "block text-xs font-bold text-slate-700 mb-1",
									children: "Student Full Name"
								}), /* @__PURE__ */ jsx("input", {
									type: "text",
									required: true,
									placeholder: "e.g. Rahul Sharma",
									value: formData.studentName,
									onChange: (e) => setFormData({
										...formData,
										studentName: e.target.value
									}),
									className: "w-full px-3 py-2 rounded-xl border border-slate-300 text-xs focus:ring-2 focus:ring-purple-600 focus:outline-hidden"
								})] }),
								/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("label", {
									className: "block text-xs font-bold text-slate-700 mb-1",
									children: "Mobile Phone Number"
								}), /* @__PURE__ */ jsx("input", {
									type: "tel",
									required: true,
									placeholder: "e.g. 9876543210",
									value: formData.phone,
									onChange: (e) => setFormData({
										...formData,
										phone: e.target.value
									}),
									className: "w-full px-3 py-2 rounded-xl border border-slate-300 text-xs focus:ring-2 focus:ring-purple-600 focus:outline-hidden"
								})] }),
								/* @__PURE__ */ jsxs("div", {
									className: "grid grid-cols-2 gap-2",
									children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("label", {
										className: "block text-xs font-bold text-slate-700 mb-1",
										children: "Course Target"
									}), /* @__PURE__ */ jsxs("select", {
										value: formData.course,
										onChange: (e) => setFormData({
											...formData,
											course: e.target.value
										}),
										className: "w-full px-2.5 py-2 rounded-xl border border-slate-300 text-xs focus:ring-2 focus:ring-purple-600 focus:outline-hidden",
										children: [
											/* @__PURE__ */ jsx("option", {
												value: "NEET-UG",
												children: "NEET-UG Medical"
											}),
											/* @__PURE__ */ jsx("option", {
												value: "IIT-JEE",
												children: "IIT-JEE Engineering"
											}),
											/* @__PURE__ */ jsx("option", {
												value: "Foundation",
												children: "Pre-Foundation"
											})
										]
									})] }), /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("label", {
										className: "block text-xs font-bold text-slate-700 mb-1",
										children: "Target Class"
									}), /* @__PURE__ */ jsxs("select", {
										value: formData.studentClass,
										onChange: (e) => setFormData({
											...formData,
											studentClass: e.target.value
										}),
										className: "w-full px-2.5 py-2 rounded-xl border border-slate-300 text-xs focus:ring-2 focus:ring-purple-600 focus:outline-hidden",
										children: [
											/* @__PURE__ */ jsx("option", {
												value: "11th",
												children: "Class 11th"
											}),
											/* @__PURE__ */ jsx("option", {
												value: "12th",
												children: "Class 12th"
											}),
											/* @__PURE__ */ jsx("option", {
												value: "Dropper",
												children: "Target / Repeater"
											})
										]
									})] })]
								}),
								/* @__PURE__ */ jsx("button", {
									type: "submit",
									className: "w-full mt-3 py-2.5 rounded-xl bg-[#280063] hover:bg-[#280063] text-white font-bold text-xs shadow-md transition-colors cursor-pointer",
									children: "Confirm Jaipur Center Callback"
								})
							]
						})
					]
				})
			})
		]
	});
}
//#endregion
export { PcpJaipurLaunchSection as default };
