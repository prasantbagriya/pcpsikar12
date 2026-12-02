import { jsx, jsxs } from "react/jsx-runtime";
import { useEffect, useRef, useState } from "react";
//#region resources/js/Components/AnimatedBorderCard.jsx
/**
* AnimatedBorderCard
* -------------------
* A lightweight card with a rotating conic-gradient border glow.
*
* Performance optimisations:
*  • No inline <style> injection — keyframe defined once in app.css
*  • animation runs on GPU via `will-change: transform` (see app.css)
*  • IntersectionObserver pauses the spin when card is off-screen
*    (saves CPU/GPU on long pages with many cards)
*  • `contain: strict` on the spinning layer prevents reflow/repaint
*
* Props
* -----
* gradientColor       — conic highlight colour  (default: '#2e0854')
* alwaysShowBorder    — force border visible even on mobile (default: false)
* containerClassName  — classes on the outer wrapper
* className           — classes on the inner content wrapper
*/
function AnimatedBorderCard({ children, className = "", containerClassName = "", gradientColor = "#2e0854", alwaysShowBorder = false, ...props }) {
	const cardRef = useRef(null);
	const [inView, setInView] = useState(false);
	const [isHovered, setIsHovered] = useState(false);
	useEffect(() => {
		if (!cardRef.current) return;
		const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), {
			rootMargin: "-10% 0px -10% 0px",
			threshold: 0
		});
		observer.observe(cardRef.current);
		return () => observer.disconnect();
	}, []);
	const showGlow = alwaysShowBorder || isHovered || inView;
	return /* @__PURE__ */ jsxs("div", {
		ref: cardRef,
		className: `group relative overflow-hidden rounded-3xl transition-transform duration-300 ${!inView ? "animated-border-paused" : ""} ${containerClassName}`,
		onMouseEnter: () => setIsHovered(true),
		onMouseLeave: () => setIsHovered(false),
		...props,
		children: [
			/* @__PURE__ */ jsx("div", {
				className: `animated-border-spin absolute inset-[-50%] pointer-events-none z-0 transition-opacity duration-500 ease-in-out ${showGlow ? "opacity-100" : "opacity-0"}`,
				"aria-hidden": "true",
				style: { background: `conic-gradient(from 0deg, transparent 0 340deg, ${gradientColor} 360deg)` }
			}),
			/* @__PURE__ */ jsx("div", {
				className: `absolute inset-0 border border-slate-200/60 dark:border-zinc-700/50 rounded-3xl pointer-events-none z-10 transition-opacity duration-300 ${showGlow ? "opacity-0" : "opacity-100"}`,
				"aria-hidden": "true"
			}),
			/* @__PURE__ */ jsx("div", {
				className: `relative z-10 m-[2px] h-[calc(100%-4px)] w-[calc(100%-4px)] rounded-[calc(1.5rem-2px)] overflow-hidden bg-white dark:bg-zinc-900 ${className}`,
				children
			})
		]
	});
}
//#endregion
export { AnimatedBorderCard as t };
