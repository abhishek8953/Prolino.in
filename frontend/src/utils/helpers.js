import { useEffect, useRef, useCallback } from "react";

export const scrollToSection = (id) => {
	const element = document.getElementById(id);
	if (element) element.scrollIntoView({ behavior: "smooth" });
};

// Hook for scroll reveal functionality
export const useScrollReveal = () => {
	const revealRefs = useRef([]);

	useEffect(() => {
		const els = revealRefs.current.filter(Boolean);

		// Step 1: mark them ready (opacity:0 starts here, not at paint)
		els.forEach((el) => el.classList.add("pl-reveal-ready"));

		// Step 2: observe — add pl-visible when they enter viewport
		const observer = new IntersectionObserver(
			(entries) =>
				entries.forEach((e) => {
					if (e.isIntersecting) {
						e.target.classList.add("pl-visible");
						observer.unobserve(e.target); // fire once only
					}
				}),
			{ threshold: 0.1 },
		);

		els.forEach((el) => observer.observe(el));
		return () => observer.disconnect();
	}, []);

	// Helper — push ref into array at a stable index
	const rr = useCallback((i) => {
		return (el) => {
			if (el) revealRefs.current[i] = el;
		};
	}, []);

	return { rr };
};
