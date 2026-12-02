import { t as SeoMeta } from "./SeoMeta-DZtUMvKs.js";
import { n as GlobalNavbar } from "./GlobalNavbar-_XrXg-g1.js";
import { t as BlogFooter } from "./BlogFooter-Dl-hSht2.js";
import { Link } from "@inertiajs/react";
import { jsx, jsxs } from "react/jsx-runtime";
import "react";
import { ArrowRight, CheckCircle2, Info, ShieldCheck, Trophy } from "lucide-react";
//#region resources/js/Pages/Results/LegacyNoIndex.jsx
function LegacyNoIndex({ archive, yearData, examTitle, meta }) {
	const basePath = typeof window !== "undefined" && window.BASE_PATH ? window.BASE_PATH : "";
	return /* @__PURE__ */ jsxs("div", {
		className: "bg-slate-50 min-h-screen text-slate-900 font-sans flex flex-col",
		children: [
			/* @__PURE__ */ jsx(SeoMeta, { meta }),
			/* @__PURE__ */ jsx(GlobalNavbar, {}),
			/* @__PURE__ */ jsx("main", {
				className: "flex-grow py-12 sm:py-16",
				children: /* @__PURE__ */ jsxs("div", {
					className: "max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6",
					children: [/* @__PURE__ */ jsxs("div", {
						className: "rounded-2xl bg-purple-50 border border-purple-200 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4",
						children: [/* @__PURE__ */ jsxs("div", {
							className: "flex items-start gap-3",
							children: [/* @__PURE__ */ jsx(Info, { className: "w-5 h-5 text-[#280063] shrink-0 mt-0.5" }), /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("div", {
								className: "text-xs font-extrabold uppercase tracking-wider text-[#280063]",
								children: "Archived Annual Result Page"
							}), /* @__PURE__ */ jsxs("p", {
								className: "text-xs sm:text-sm text-slate-700 mt-0.5",
								children: [
									"This annual URL is maintained for direct reference. View the updated consolidated yearwise showcase at",
									" ",
									/* @__PURE__ */ jsx(Link, {
										href: `${basePath}${archive.target_url}`,
										className: "font-bold text-[#280063] underline",
										children: archive.target_label
									}),
									"."
								]
							})] })]
						}), /* @__PURE__ */ jsxs(Link, {
							href: `${basePath}${archive.target_url}`,
							className: "inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#280063] hover:bg-[#280063] text-white text-xs font-bold shrink-0 no-underline transition-colors",
							children: [/* @__PURE__ */ jsx("span", { children: "View Yearwise Hub" }), /* @__PURE__ */ jsx(ArrowRight, { className: "w-3.5 h-3.5" })]
						})]
					}), /* @__PURE__ */ jsxs("div", {
						className: "rounded-3xl bg-white border border-slate-200 shadow-sm p-6 sm:p-8",
						children: [
							/* @__PURE__ */ jsxs("div", {
								className: "inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#280063] text-white text-xs font-black uppercase tracking-wider mb-3",
								children: [/* @__PURE__ */ jsx(Trophy, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ jsxs("span", { children: [archive.year, " • PCP Sikar"] })]
							}),
							/* @__PURE__ */ jsx("h1", {
								className: "text-2xl sm:text-3xl font-black text-slate-900 tracking-tight mb-3",
								children: archive.title
							}),
							yearData ? /* @__PURE__ */ jsxs("div", {
								className: "space-y-5",
								children: [
									/* @__PURE__ */ jsx("p", {
										className: "text-sm text-slate-600 leading-relaxed",
										children: yearData.summary
									}),
									/* @__PURE__ */ jsx("div", {
										className: "grid grid-cols-1 sm:grid-cols-3 gap-3",
										children: yearData.stats?.map((st, idx) => /* @__PURE__ */ jsxs("div", {
											className: "rounded-2xl bg-[#E0DCFF] border border-purple-100 p-4",
											children: [/* @__PURE__ */ jsx("div", {
												className: "text-base font-black text-[#280063]",
												children: st.value
											}), /* @__PURE__ */ jsx("div", {
												className: "text-xs text-slate-500 mt-0.5",
												children: st.label
											})]
										}, idx))
									}),
									/* @__PURE__ */ jsx("ul", {
										className: "space-y-2 text-sm text-slate-700 list-none p-0 m-0",
										children: yearData.highlights?.map((hl, idx) => /* @__PURE__ */ jsxs("li", {
											className: "flex items-start gap-2",
											children: [/* @__PURE__ */ jsx(CheckCircle2, { className: "w-4 h-4 text-emerald-600 shrink-0 mt-0.5" }), /* @__PURE__ */ jsx("span", { children: hl })]
										}, idx))
									})
								]
							}) : null,
							/* @__PURE__ */ jsxs("div", {
								className: "mt-6 pt-5 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3",
								children: [/* @__PURE__ */ jsxs("span", {
									className: "inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500",
									children: [/* @__PURE__ */ jsx(ShieldCheck, { className: "w-4 h-4 text-[#280063]" }), /* @__PURE__ */ jsxs("span", { children: ["Consolidated Under ", examTitle] })]
								}), /* @__PURE__ */ jsxs("div", {
									className: "flex flex-wrap gap-2",
									children: [/* @__PURE__ */ jsx(Link, {
										href: `${basePath}${archive.target_url}`,
										className: "px-4 py-2 rounded-xl bg-[#280063] hover:bg-[#280063] text-white font-extrabold text-xs no-underline transition-colors",
										children: archive.target_label
									}), /* @__PURE__ */ jsx(Link, {
										href: `${basePath}/results`,
										className: "px-4 py-2 rounded-xl bg-slate-100 hover:bg-purple-50 text-[#280063] font-bold text-xs no-underline transition-colors",
										children: "All PCP Sikar Results"
									})]
								})]
							})
						]
					})]
				})
			}),
			/* @__PURE__ */ jsx(BlogFooter, {})
		]
	});
}
//#endregion
export { LegacyNoIndex as default };
