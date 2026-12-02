import { n as GlobalNavbar } from "./GlobalNavbar-_XrXg-g1.js";
import { t as HomeFooter } from "./HomeFooter-cuKNxVPl.js";
import "./HomeNavbar-Dpm9rHze.js";
import PcpAirAppSection from "./PcpAirAppSection-C9gzHjJz.js";
import PcpBriefSection from "./PcpBriefSection-Ci16EYDe.js";
import PcpCampusesSection from "./PcpCampusesSection-Cd-R6HQB.js";
import PcpCoursesSection from "./PcpCoursesSection-Bwx388t2.js";
import PcpFacilitiesSection from "./PcpFacilitiesSection-DEMyESE5.js";
import { t as PcpFaqSection } from "./PcpFaqSection-CeF1Z8WQ.js";
import PcpHeroSection from "./PcpHeroSection-B-u13mit.js";
import PcpHomeSlider from "./PcpHomeSlider-0WywOVUp.js";
import PcpInfoHubSection from "./PcpInfoHubSection-CoLx4c6r.js";
import PcpJaipurLaunchSection from "./PcpJaipurLaunchSection-DNoDZ8P0.js";
import PcpPsatTestSection from "./PcpPsatTestSection-xnhfCM7w.js";
import PcpResultsOrbitSection from "./PcpResultsOrbitSection-OgxbI0xJ.js";
import PcpReviewsSection from "./PcpReviewsSection-B5yihBbX.js";
import PcpServicesSection from "./PcpServicesSection-C5kLS67j.js";
import PcpStatsBanner from "./PcpStatsBanner-C8jNr9XA.js";
import PcpThreeYearResultsSection from "./PcpThreeYearResultsSection-CB0rnPec.js";
import PcpVideoReviewsSection from "./PcpVideoReviewsSection-DqsRDMwu.js";
import { jsx, jsxs } from "react/jsx-runtime";
import { useEffect } from "react";
//#region resources/js/Pages/Welcome.jsx
function Welcome(props) {
	const { reviewsData = null, global_nav = [], sliders = [], featuredPosts = [], morePosts = [] } = props;
	useEffect(() => {
		const observer = new IntersectionObserver((entries) => {
			entries.forEach((entry) => {
				if (entry.isIntersecting) entry.target.classList.add("is-revealed");
			});
		}, {
			threshold: .05,
			rootMargin: "0px 0px -20px 0px"
		});
		document.querySelectorAll(".reveal-scroll").forEach((el) => observer.observe(el));
		return () => observer.disconnect();
	}, []);
	return /* @__PURE__ */ jsx("div", {
		className: "relative bg-white text-slate-900 min-h-screen font-sans selection:bg-purple-800 selection:text-white overflow-x-clip",
		children: /* @__PURE__ */ jsxs("div", {
			className: "relative z-10 flex flex-col min-h-screen",
			children: [
				/* @__PURE__ */ jsx(GlobalNavbar, {
					global_nav,
					isStandalone: true
				}),
				/* @__PURE__ */ jsxs("main", {
					className: "flex-1",
					children: [
						/* @__PURE__ */ jsx(PcpHeroSection, {}),
						/* @__PURE__ */ jsx(PcpHomeSlider, { sliders }),
						/* @__PURE__ */ jsx(PcpStatsBanner, {}),
						/* @__PURE__ */ jsx("div", {
							className: "cv-auto",
							children: /* @__PURE__ */ jsx(PcpCoursesSection, {})
						}),
						/* @__PURE__ */ jsx("div", {
							className: "cv-auto",
							children: /* @__PURE__ */ jsx(PcpBriefSection, {})
						}),
						/* @__PURE__ */ jsx("div", {
							className: "cv-auto",
							children: /* @__PURE__ */ jsx(PcpThreeYearResultsSection, {})
						}),
						/* @__PURE__ */ jsx("div", {
							className: "cv-auto",
							children: /* @__PURE__ */ jsx(PcpResultsOrbitSection, {})
						}),
						/* @__PURE__ */ jsx("div", {
							className: "cv-auto",
							children: /* @__PURE__ */ jsx(PcpServicesSection, {})
						}),
						/* @__PURE__ */ jsx("div", {
							className: "cv-auto",
							children: /* @__PURE__ */ jsx(PcpFacilitiesSection, {})
						}),
						/* @__PURE__ */ jsx("div", {
							className: "cv-auto",
							children: /* @__PURE__ */ jsx(PcpAirAppSection, {})
						}),
						/* @__PURE__ */ jsx("div", {
							className: "cv-auto",
							children: /* @__PURE__ */ jsx(PcpCampusesSection, {})
						}),
						/* @__PURE__ */ jsx("div", {
							className: "cv-auto",
							children: /* @__PURE__ */ jsx(PcpJaipurLaunchSection, {})
						}),
						/* @__PURE__ */ jsx("div", {
							className: "cv-auto",
							children: /* @__PURE__ */ jsx(PcpInfoHubSection, {})
						}),
						/* @__PURE__ */ jsx("div", {
							className: "cv-auto",
							children: /* @__PURE__ */ jsx(PcpPsatTestSection, {})
						}),
						/* @__PURE__ */ jsx("div", {
							className: "cv-auto",
							children: /* @__PURE__ */ jsx(PcpVideoReviewsSection, {})
						}),
						/* @__PURE__ */ jsx("div", {
							className: "cv-auto",
							children: /* @__PURE__ */ jsx(PcpReviewsSection, { initialData: reviewsData })
						}),
						/* @__PURE__ */ jsx("div", {
							className: "cv-auto",
							children: /* @__PURE__ */ jsx(PcpFaqSection, {})
						})
					]
				}),
				/* @__PURE__ */ jsx("div", {
					className: "cv-auto",
					children: /* @__PURE__ */ jsx(HomeFooter, { global_nav })
				})
			]
		})
	});
}
//#endregion
export { Welcome as default };
