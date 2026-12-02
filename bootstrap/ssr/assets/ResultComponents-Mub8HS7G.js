import { Link } from "@inertiajs/react";
import { jsx, jsxs } from "react/jsx-runtime";
import { useEffect } from "react";
import { ArrowRight, CheckCircle2, ChevronRight, Quote, ShieldCheck, Trophy, X } from "lucide-react";
//#region resources/js/Pages/Results/ResultComponents.jsx
function ResultFolderTabs({ folders = [], activeKey = "all", dark = false }) {
	const basePath = typeof window !== "undefined" && window.BASE_PATH ? window.BASE_PATH : "";
	return /* @__PURE__ */ jsxs("div", {
		className: "flex flex-wrap items-center gap-1.5",
		children: [/* @__PURE__ */ jsxs(Link, {
			href: `${basePath}/results`,
			className: `inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-bold transition-all no-underline ${activeKey === "all" ? "bg-[#280063] text-white" : dark ? "bg-white/10 text-white hover:bg-white/20" : "bg-[#E0DCFF] text-slate-700 hover:bg-[#ebe4f7] hover:text-[#280063]"}`,
			children: [/* @__PURE__ */ jsx(Trophy, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ jsx("span", { children: "Overview Hub" })]
		}), folders.map((folder) => {
			const isActive = activeKey === folder.id;
			return /* @__PURE__ */ jsxs(Link, {
				href: `${basePath}${folder.url}`,
				className: `inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-bold transition-all no-underline ${isActive ? "bg-[#280063] text-white" : dark ? "bg-white/10 text-white hover:bg-white/20" : "bg-[#E0DCFF] text-slate-700 hover:bg-[#ebe4f7] hover:text-[#280063]"}`,
				children: [/* @__PURE__ */ jsx("span", { children: folder.shortTitle }), /* @__PURE__ */ jsx(ChevronRight, { className: "w-3.5 h-3.5 opacity-75" })]
			}, folder.id);
		})]
	});
}
function TopperSpotlightCard({ ranker, onSelect }) {
	return /* @__PURE__ */ jsxs("button", {
		type: "button",
		onClick: () => onSelect && onSelect(ranker),
		className: "w-full text-left bg-white rounded-2xl p-5 border border-purple-200/55 hover:border-[#280063]/45 hover:bg-[#fdfcff] transition-all duration-300 flex items-start gap-4 group cursor-pointer",
		children: [ranker.image ? /* @__PURE__ */ jsxs("div", {
			className: "relative w-16 h-16 sm:w-[74px] sm:h-[74px] rounded-full bg-gradient-to-b from-[#3d1172] via-[#2b0750] to-[#280063] ring-2 ring-purple-100 group-hover:ring-[#280063]/40 overflow-hidden shrink-0 flex items-end justify-center transition-all",
			children: [/* @__PURE__ */ jsx("div", { className: "absolute inset-1 rounded-full border border-dashed border-white/20 pointer-events-none" }), /* @__PURE__ */ jsx("img", {
				src: ranker.image,
				alt: `${ranker.name} — ${ranker.rank}`,
				className: "relative z-10 w-full h-full object-cover object-top",
				loading: "lazy",
				decoding: "async"
			})]
		}) : /* @__PURE__ */ jsx("div", {
			className: "w-16 h-16 sm:w-[74px] sm:h-[74px] rounded-full bg-[#280063] text-white font-black text-xl flex items-center justify-center shrink-0",
			children: ranker.name?.charAt(0) || "P"
		}), /* @__PURE__ */ jsxs("div", {
			className: "min-w-0 flex-1",
			children: [
				/* @__PURE__ */ jsxs("div", {
					className: "flex flex-wrap items-center gap-1.5 mb-1.5",
					children: [/* @__PURE__ */ jsx("span", {
						className: "inline-flex items-center px-2.5 py-0.5 rounded-full bg-[#280063] text-white text-xs font-black tracking-wide",
						children: ranker.rank
					}), /* @__PURE__ */ jsxs("span", {
						className: "inline-flex items-center px-2.5 py-0.5 rounded-full bg-[#E0DCFF] text-[#280063] text-xs font-bold",
						children: [ranker.examLabel || ranker.tag, ranker.year ? ` • ${ranker.year}` : ""]
					})]
				}),
				/* @__PURE__ */ jsx("h3", {
					className: "text-sm sm:text-base font-extrabold text-slate-900 group-hover:text-[#280063] transition-colors truncate m-0",
					children: ranker.name
				}),
				/* @__PURE__ */ jsx("p", {
					className: "text-xs font-bold text-[#280063] truncate mt-0.5 mb-0",
					children: ranker.score || ranker.tag
				}),
				/* @__PURE__ */ jsxs("div", {
					className: "flex items-center justify-between gap-2 mt-2.5 pt-2.5 border-t border-purple-100/80",
					children: [/* @__PURE__ */ jsxs("span", {
						className: "flex items-center gap-1.5 text-xs font-medium text-slate-600 truncate",
						children: [/* @__PURE__ */ jsx(CheckCircle2, { className: "w-3.5 h-3.5 text-emerald-600 shrink-0" }), /* @__PURE__ */ jsx("span", {
							className: "truncate",
							children: ranker.college
						})]
					}), onSelect && /* @__PURE__ */ jsxs("span", {
						className: "text-xs font-bold text-[#280063] group-hover:translate-x-0.5 transition-transform shrink-0 flex items-center gap-0.5",
						children: ["Story ", /* @__PURE__ */ jsx(ArrowRight, { className: "w-3 h-3" })]
					})]
				})
			]
		})]
	});
}
function TopperStoryModal({ ranker, onClose }) {
	const basePath = typeof window !== "undefined" && window.BASE_PATH ? window.BASE_PATH : "";
	useEffect(() => {
		if (!ranker) return;
		const onKey = (e) => {
			if (e.key === "Escape") onClose();
		};
		window.addEventListener("keydown", onKey);
		return () => window.removeEventListener("keydown", onKey);
	}, [ranker, onClose]);
	if (!ranker) return null;
	return /* @__PURE__ */ jsx("div", {
		className: "fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs",
		onClick: onClose,
		role: "dialog",
		"aria-modal": "true",
		children: /* @__PURE__ */ jsxs("div", {
			className: "bg-white rounded-3xl max-w-lg w-full shadow-2xl border border-purple-200 overflow-hidden relative",
			onClick: (e) => e.stopPropagation(),
			children: [/* @__PURE__ */ jsxs("div", {
				className: "bg-gradient-to-r from-[#280063] via-[#280063] to-[#280063] p-5 sm:p-6 text-white relative",
				children: [/* @__PURE__ */ jsx("button", {
					type: "button",
					onClick: onClose,
					"aria-label": "Close modal",
					className: "absolute top-4 right-4 w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center transition-colors cursor-pointer",
					children: /* @__PURE__ */ jsx(X, { className: "w-4 h-4" })
				}), /* @__PURE__ */ jsxs("div", {
					className: "flex items-center gap-4",
					children: [ranker.image ? /* @__PURE__ */ jsx("div", {
						className: "relative w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-gradient-to-b from-[#280063] via-[#280063] to-[#280063] border-2 border-white/60 ring-2 ring-purple-300/30 shadow-lg overflow-hidden shrink-0 flex items-end justify-center",
						children: /* @__PURE__ */ jsx("img", {
							src: ranker.image,
							alt: ranker.name,
							className: "w-full h-full object-cover object-top"
						})
					}) : /* @__PURE__ */ jsx("div", {
						className: "w-20 h-20 rounded-2xl bg-white/15 text-white font-black text-2xl flex items-center justify-center shrink-0",
						children: ranker.name?.charAt(0) || "P"
					}), /* @__PURE__ */ jsxs("div", {
						className: "min-w-0 pr-6",
						children: [
							/* @__PURE__ */ jsxs("span", {
								className: "inline-flex items-center px-2.5 py-0.5 rounded-full bg-white text-[#280063] text-xs font-black uppercase tracking-wider mb-1.5",
								children: [
									ranker.rank,
									" • ",
									ranker.examLabel || "PCP Ranker",
									" ",
									ranker.year || ""
								]
							}),
							/* @__PURE__ */ jsx("h3", {
								className: "text-xl font-black text-white leading-tight truncate",
								children: ranker.name
							}),
							/* @__PURE__ */ jsx("p", {
								className: "text-xs text-purple-200 font-medium mt-0.5 truncate",
								children: ranker.college
							})
						]
					})]
				})]
			}), /* @__PURE__ */ jsxs("div", {
				className: "p-5 sm:p-6 space-y-4",
				children: [
					/* @__PURE__ */ jsxs("div", {
						className: "grid grid-cols-2 gap-3",
						children: [/* @__PURE__ */ jsxs("div", {
							className: "rounded-xl bg-[#E0DCFF] border border-purple-100 p-3",
							children: [/* @__PURE__ */ jsx("div", {
								className: "text-xs font-bold text-slate-500 uppercase tracking-wider",
								children: "Score / Milestone"
							}), /* @__PURE__ */ jsx("div", {
								className: "text-xs sm:text-sm font-black text-[#280063] mt-0.5",
								children: ranker.score || ranker.rank
							})]
						}), /* @__PURE__ */ jsxs("div", {
							className: "rounded-xl bg-[#E0DCFF] border border-purple-100 p-3",
							children: [/* @__PURE__ */ jsx("div", {
								className: "text-xs font-bold text-slate-500 uppercase tracking-wider",
								children: "Enrollment Mode"
							}), /* @__PURE__ */ jsx("div", {
								className: "text-xs sm:text-sm font-black text-[#280063] mt-0.5",
								children: ranker.classroomMode || ranker.batch || "Classroom Student"
							})]
						})]
					}),
					ranker.quote && /* @__PURE__ */ jsxs("div", {
						className: "rounded-2xl bg-slate-50 border border-slate-200 p-4 relative",
						children: [/* @__PURE__ */ jsx(Quote, { className: "w-5 h-5 text-purple-300 mb-1.5" }), /* @__PURE__ */ jsxs("p", {
							className: "text-xs sm:text-sm text-slate-700 leading-relaxed font-medium",
							children: [
								"\"",
								ranker.quote,
								"\""
							]
						})]
					}),
					/* @__PURE__ */ jsxs("div", {
						className: "flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100",
						children: [/* @__PURE__ */ jsxs("span", {
							className: "inline-flex items-center gap-1.5 text-xs font-bold text-slate-600",
							children: [/* @__PURE__ */ jsx(ShieldCheck, { className: "w-4 h-4 text-emerald-600" }), /* @__PURE__ */ jsx("span", { children: "Verified Regular Classroom Selection" })]
						}), /* @__PURE__ */ jsxs(Link, {
							href: `${basePath}/courses`,
							className: "inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#280063] hover:bg-[#280063] text-white text-xs font-bold no-underline transition-colors",
							children: [/* @__PURE__ */ jsx("span", { children: "Explore Batch" }), /* @__PURE__ */ jsx(ArrowRight, { className: "w-3.5 h-3.5" })]
						})]
					})
				]
			})]
		})
	});
}
function ImageLightboxModal({ banner, onClose }) {
	useEffect(() => {
		if (!banner) return;
		const onKey = (e) => {
			if (e.key === "Escape") onClose();
		};
		window.addEventListener("keydown", onKey);
		return () => window.removeEventListener("keydown", onKey);
	}, [banner, onClose]);
	if (!banner) return null;
	return /* @__PURE__ */ jsx("div", {
		className: "fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-sm",
		onClick: onClose,
		role: "dialog",
		"aria-modal": "true",
		children: /* @__PURE__ */ jsxs("div", {
			className: "relative max-w-5xl w-full",
			onClick: (e) => e.stopPropagation(),
			children: [/* @__PURE__ */ jsxs("button", {
				type: "button",
				onClick: onClose,
				"aria-label": "Close preview",
				className: "absolute -top-11 right-0 px-3 py-1.5 rounded-full bg-white/15 hover:bg-white/25 text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer",
				children: [/* @__PURE__ */ jsx(X, { className: "w-4 h-4" }), /* @__PURE__ */ jsx("span", { children: "Close" })]
			}), /* @__PURE__ */ jsxs("div", {
				className: "rounded-2xl overflow-hidden bg-slate-900 border border-white/15 shadow-2xl",
				children: [/* @__PURE__ */ jsx("img", {
					src: banner.src,
					alt: banner.title,
					className: "w-full max-h-[82vh] object-contain mx-auto"
				}), banner.title && /* @__PURE__ */ jsx("div", {
					className: "px-5 py-3 bg-[#280063] text-white text-xs sm:text-sm font-bold border-t border-white/10",
					children: banner.title
				})]
			})]
		})
	});
}
function AuthenticitySection({ pillars = [], variant = "light", bgClass = "bg-white", bgStyle = void 0 }) {
	if (!pillars || pillars.length === 0) return null;
	const isDark = variant === "dark";
	return /* @__PURE__ */ jsx("section", {
		id: "authenticity-section",
		style: isDark ? bgStyle || {
			backgroundColor: "#0b132b",
			backgroundImage: "radial-gradient(ellipse 60% 55% at 15% 25%, rgba(16, 185, 129, 0.16) 0%, transparent 65%), radial-gradient(ellipse 55% 55% at 85% 80%, rgba(56, 189, 248, 0.14) 0%, transparent 70%), linear-gradient(135deg, #0b132b 0%, #16224a 52%, #0f172a 100%)"
		} : bgStyle,
		className: `py-14 sm:py-20 relative overflow-hidden ${isDark ? "text-white" : bgClass}`,
		children: /* @__PURE__ */ jsxs("div", {
			className: "max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10",
			children: [/* @__PURE__ */ jsxs("div", {
				className: "flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-10",
				children: [/* @__PURE__ */ jsx("div", { children: /* @__PURE__ */ jsxs("h2", {
					className: `text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight m-0 ${isDark ? "text-white" : "text-slate-900"}`,
					children: [
						"Why parents trust",
						" ",
						/* @__PURE__ */ jsx("span", {
							className: isDark ? "text-emerald-300" : "text-[#280063]",
							children: "PCP Sikar verification"
						})
					]
				}) }), /* @__PURE__ */ jsx("p", {
					className: `text-xs sm:text-sm max-w-md leading-relaxed m-0 ${isDark ? "text-slate-200/90" : "text-slate-600"}`,
					children: "Every AIR and percentile card published here tracks directly to physical classroom enrollment at PCP Sikar campuses."
				})]
			}), /* @__PURE__ */ jsx("div", {
				className: "grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6",
				children: pillars.map((pillar, idx) => /* @__PURE__ */ jsxs("div", {
					className: `rounded-2xl p-6 sm:p-7 transition-all ${isDark ? "bg-white/10 backdrop-blur-sm border border-sky-300/20" : "bg-[#faf8ff] border border-purple-200/70"}`,
					children: [
						/* @__PURE__ */ jsxs("div", {
							className: `text-xs font-black tracking-wider mb-3 ${isDark ? "text-emerald-300" : "text-[#280063]"}`,
							children: ["0", idx + 1]
						}),
						/* @__PURE__ */ jsx("h3", {
							className: `text-lg font-bold mb-2 ${isDark ? "text-white" : "text-slate-900"}`,
							children: pillar.title
						}),
						/* @__PURE__ */ jsx("p", {
							className: `text-xs sm:text-sm leading-relaxed m-0 font-normal ${isDark ? "text-slate-200/90" : "text-slate-600"}`,
							children: pillar.desc
						})
					]
				}, idx))
			})]
		})
	});
}
function ResultsAdmissionCta() {
	return null;
}
//#endregion
export { AuthenticitySection, ImageLightboxModal, ResultFolderTabs, ResultsAdmissionCta, TopperSpotlightCard, TopperStoryModal };
