import { Link } from "@inertiajs/react";
import { jsx, jsxs } from "react/jsx-runtime";
import "react";
//#region resources/js/Layouts/GuestLayout.jsx
function GuestLayout({ children }) {
	const basePath = typeof window !== "undefined" && window.BASE_PATH ? window.BASE_PATH : "";
	return /* @__PURE__ */ jsxs("div", {
		className: "min-h-screen flex flex-col justify-center items-center bg-[#f8fafc] dark:bg-[#140424] font-sans selection:bg-[#ffc107]/30 selection:text-[#2e0854] relative overflow-hidden px-4 py-12",
		children: [
			/* @__PURE__ */ jsx("div", { className: "absolute top-0 -left-20 w-96 h-96 bg-[#2e0854]/10 dark:bg-[#2e0854]/30 rounded-full blur-3xl pointer-events-none" }),
			/* @__PURE__ */ jsx("div", { className: "absolute bottom-0 -right-20 w-96 h-96 bg-[#ffc107]/15 dark:bg-[#ffc107]/15 rounded-full blur-3xl pointer-events-none" }),
			/* @__PURE__ */ jsxs("div", {
				className: "w-full max-w-md relative z-10",
				children: [
					/* @__PURE__ */ jsx("div", {
						className: "flex flex-col items-center mb-8 text-center",
						children: /* @__PURE__ */ jsxs(Link, {
							href: `${basePath}/`,
							className: "group flex items-center gap-3 no-underline",
							children: [/* @__PURE__ */ jsx("div", {
								className: "h-12 px-3 bg-white dark:bg-slate-900 rounded-2xl flex items-center justify-center shadow-lg shadow-slate-200/50 dark:shadow-none border border-slate-200/80 dark:border-slate-800 group-hover:scale-105 transition-all",
								children: /* @__PURE__ */ jsx("img", {
									src: `${basePath}/uploads/2026/07/Logo_sikareducationhub.png`,
									alt: "PCP Sikar Logo",
									className: "h-8 w-auto object-contain"
								})
							}), /* @__PURE__ */ jsxs("div", {
								className: "text-left",
								children: [/* @__PURE__ */ jsx("span", {
									className: "block text-xl font-extrabold text-[#2e0854] dark:text-white tracking-tight",
									children: "PCP Sikar"
								}), /* @__PURE__ */ jsx("span", {
									className: "block text-xs font-semibold text-amber-600 dark:text-[#ffc107] uppercase tracking-wider",
									children: "Prince Career Pioneer"
								})]
							})]
						})
					}),
					/* @__PURE__ */ jsx("div", {
						className: "bg-white dark:bg-[#1c0333] rounded-3xl p-8 sm:p-10 shadow-2xl shadow-purple-950/10 dark:shadow-black/40 border border-slate-200/80 dark:border-purple-900/50 backdrop-blur-xl",
						children
					}),
					/* @__PURE__ */ jsxs("div", {
						className: "mt-8 text-center text-xs text-slate-500 dark:text-slate-400",
						children: [
							"© ",
							(/* @__PURE__ */ new Date()).getFullYear(),
							" PCP Sikar. All rights reserved."
						]
					})
				]
			})
		]
	});
}
//#endregion
export { GuestLayout as t };
