import { jsx, jsxs } from "react/jsx-runtime";
import "react";
//#region resources/js/NextComponents/UI.tsx
var PageHero = ({ badge, badgeIcon: BadgeIcon, title, description, children, className = "" }) => {
	const isCentered = className.includes("text-center");
	return /* @__PURE__ */ jsxs("section", {
		className: `relative pt-12 md:pt-16 pb-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#280063] via-[#280063] to-[#280063] text-white overflow-hidden ${className}`,
		children: [
			/* @__PURE__ */ jsx("div", { className: "absolute -top-24 -right-24 w-96 h-96 bg-[#280063]/25 rounded-full blur-3xl pointer-events-none" }),
			/* @__PURE__ */ jsx("div", { className: "absolute top-28 -left-20 w-80 h-80 bg-purple-500/15 rounded-full blur-3xl pointer-events-none" }),
			/* @__PURE__ */ jsx("div", { className: "absolute bottom-0 inset-x-0 h-12 bg-gradient-to-t from-white dark:from-[#09090b] to-transparent pointer-events-none" }),
			/* @__PURE__ */ jsxs("div", {
				className: `max-w-[1600px] w-full mx-auto px-2 sm:px-4 md:px-6 lg:px-8 relative z-10 ${isCentered ? "flex flex-col items-center" : ""}`,
				children: [
					badge && /* @__PURE__ */ jsxs("div", {
						className: "inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md text-amber-300 border border-white/15 text-[13px] font-medium mb-5 shadow-sm",
						children: [BadgeIcon && /* @__PURE__ */ jsx(BadgeIcon, { className: "w-3.5 h-3.5 text-amber-400" }), /* @__PURE__ */ jsx("span", { children: badge })]
					}),
					/* @__PURE__ */ jsx("h1", {
						className: "text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-normal leading-snug sm:leading-tight mb-4",
						children: title
					}),
					description && /* @__PURE__ */ jsx("p", {
						className: `text-purple-100/90 text-sm sm:text-base md:text-lg max-w-2xl leading-relaxed ${isCentered ? "text-center mx-auto" : ""}`,
						children: description
					}),
					children
				]
			})
		]
	});
};
var SectionHeader = ({ badge, badgeIcon: BadgeIcon, badgeColor = "bg-[#E0DCFF] text-[#280063] border-[#D8CCFC]", title, description, action, className = "", center = false }) => {
	return /* @__PURE__ */ jsxs("div", {
		className: `flex flex-col ${center ? "items-center text-center" : "sm:flex-row sm:items-end"} justify-between gap-4 mb-10 ${className}`,
		children: [/* @__PURE__ */ jsxs("div", {
			className: center ? "flex flex-col items-center" : "",
			children: [
				badge && /* @__PURE__ */ jsxs("div", {
					className: `inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-[13px] font-medium border mb-3 ${badgeColor}`,
					children: [BadgeIcon && /* @__PURE__ */ jsx(BadgeIcon, { className: "w-3.5 h-3.5 text-[#280063]" }), /* @__PURE__ */ jsx("span", { children: badge })]
				}),
				/* @__PURE__ */ jsx("h2", {
					className: "text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-normal leading-snug",
					children: title
				}),
				description && /* @__PURE__ */ jsx("p", {
					className: "text-slate-600 dark:text-zinc-300 mt-2 text-sm sm:text-base max-w-lg",
					children: description
				})
			]
		}), action && /* @__PURE__ */ jsx("div", {
			className: "shrink-0",
			children: action
		})]
	});
};
var AmberPillButton = ({ as: Tag = "button", href, onClick, disabled, className = "", children, type = "button", variant = "purple" }) => {
	return /* @__PURE__ */ jsx(Tag, {
		href,
		onClick,
		disabled,
		type: Tag === "button" ? type : void 0,
		className: `inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-white font-bold text-sm transition-all shadow-md active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed ${variant === "amber" ? "bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 shadow-amber-500/25" : "bg-gradient-to-r from-[#280063] to-[#280063] hover:from-[#280063] hover:to-[#280063] shadow-purple-950/25"} ${className}`,
		children
	});
};
var colorMap = {
	purple: "bg-purple-100 text-[#280063] border-purple-200 dark:bg-purple-950/40 dark:text-purple-300 dark:border-purple-800",
	amber: "bg-amber-50 text-amber-800 border-amber-200 dark:bg-amber-950/40 dark:text-amber-300 dark:border-amber-800",
	blue: "bg-purple-50 text-[#280063] border-purple-200 dark:bg-purple-950/40 dark:text-purple-300 dark:border-purple-800",
	green: "bg-emerald-500/10 text-emerald-700 border-emerald-500/20 dark:text-emerald-400",
	rose: "bg-rose-500/10 text-rose-700 border-rose-500/20 dark:text-rose-400",
	violet: "bg-purple-100 text-[#280063] border-purple-200",
	slate: "bg-slate-100 text-slate-700 border-slate-200 dark:bg-zinc-800 dark:text-zinc-300 dark:border-zinc-700"
};
var PillBadge = ({ icon: Icon, color = "purple", children, className = "" }) => {
	return /* @__PURE__ */ jsxs("span", {
		className: `inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[13px] font-medium border ${colorMap[color]} ${className}`,
		children: [Icon && /* @__PURE__ */ jsx(Icon, { className: "w-3 h-3 text-[#280063]" }), children]
	});
};
//#endregion
export { SectionHeader as i, PageHero as n, PillBadge as r, AmberPillButton as t };
