import { jsx, jsxs } from "react/jsx-runtime";
import "react";
//#region resources/js/Pages/HomeComponents/PcpBrandLogo.jsx
function PcpBrandLogo({ size = "default", showTagline = false, variant = "light", className = "" }) {
	const isHero = size === "hero";
	const isSm = size === "sm";
	const isLg = size === "lg";
	const isDark = variant === "dark";
	return /* @__PURE__ */ jsxs("div", {
		className: `inline-flex flex-col items-center justify-center select-none text-center ${className}`,
		children: [showTagline && /* @__PURE__ */ jsx("span", {
			className: `${isHero ? "text-xs sm:text-sm md:text-base mb-2 sm:mb-2.5 font-semibold" : "text-xs mb-0.5 font-medium"} ${isDark ? "text-purple-200/95" : "text-[#4a0e78]"} tracking-wide`,
			children: "Your Search will End Here..."
		}), /* @__PURE__ */ jsxs("div", {
			className: "flex flex-col items-center justify-center leading-none",
			children: [
				/* @__PURE__ */ jsx("span", {
					className: `font-black tracking-tight font-sans ${isDark ? "text-white" : "text-[#280063]"} ${isSm ? "text-2xl" : isHero ? "text-5xl sm:text-6xl md:text-7xl lg:text-7.5xl font-black tracking-tighter" : isLg ? "text-3xl" : "text-3xl"}`,
					children: "PCP"
				}),
				/* @__PURE__ */ jsx("div", {
					className: `inline-flex items-center justify-center font-black uppercase text-black bg-[#FFCC00] shadow-md shadow-amber-500/20 ${isSm ? "px-2 py-0.5 text-xs rounded my-0.5" : isHero ? "px-4 sm:px-6 py-1 sm:py-1.5 text-xs sm:text-sm md:text-base font-extrabold rounded-md my-1.5 sm:my-2" : "px-3 py-0.5 text-xs font-extrabold rounded my-1"}`,
					children: /* @__PURE__ */ jsx("span", { children: "IIT-JEE • NEET" })
				}),
				/* @__PURE__ */ jsx("span", {
					className: `font-bold tracking-widest uppercase ${isDark ? "text-white" : "text-[#280063]"} ${isSm ? "text-xs" : isHero ? "text-sm sm:text-base md:text-lg tracking-widest mt-0.5" : "text-xs tracking-wider"}`,
					children: "Sikar • Jaipur"
				})
			]
		})]
	});
}
//#endregion
export { PcpBrandLogo as default };
