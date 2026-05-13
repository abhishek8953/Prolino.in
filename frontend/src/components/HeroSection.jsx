import { useState, useEffect, useRef, useCallback } from "react";
import banner from "../assets/banner.png";
import banner2 from "../assets/2banner.png";
import banner3 from "../assets/3banner.png";
import bannerPhtot from "../assets/photobanner.png";

import { scrollToSection } from "../utils/helpers";

import rightSide from "../assets/switch_white_t.png";
import rightSide2 from "../assets/switch_choko_t.png";

const BANNERS = [
	{ id: 1, src: banner, alt: "Banner 1" },
	{ id: 2, src: banner2, alt: "Banner 2" },
	{ id: 3, src: banner3, alt: "Banner 3" },
	{ id: 4, src: bannerPhtot, alt: "Banner 4" },
];

const CAROUSEL_INTERVAL = 6000;
const SWIPE_THRESHOLD = 40;

const animationStyles = `
  @keyframes progressFill {
    from { transform: scaleX(0); }
    to   { transform: scaleX(1); }
  }
  .progress-bar-fill {
    transform-origin: left;
    animation: progressFill var(--duration, 6000ms) linear forwards;
  }
  @keyframes dotPulse {
    0%, 100% { box-shadow: 0 0 0 0 rgba(45,106,64,0.5); }
    50%       { box-shadow: 0 0 0 5px rgba(45,106,64,0); }
  }
  .dot-active { animation: dotPulse 1.5s ease-in-out infinite; }
`;

export default function HeroSection() {
	const [current, setCurrent] = useState(0);
	const [isPlaying, setIsPlaying] = useState(true);
	const [progressKey, setProgressKey] = useState(0);

	const dragStartX = useRef(null);
	const dragOffset = useRef(0);
	const isDragging = useRef(false);
	const isAnimating = useRef(false);
	const stripRef = useRef(null);
	const autoTimer = useRef(null);
	// Keep a ref of current so callbacks always see latest value
	const currentRef = useRef(current);
	useEffect(() => {
		currentRef.current = current;
	}, [current]);

	const getStrip = (idx) => {
		const prev = (idx - 1 + BANNERS.length) % BANNERS.length;
		const next = (idx + 1) % BANNERS.length;
		return [BANNERS[prev], BANNERS[idx], BANNERS[next]];
	};

	const strip = getStrip(current);

	const resetStripSilently = () => {
		if (stripRef.current) {
			stripRef.current.style.transition = "none";
			stripRef.current.style.transform = "translateX(-33.333%)";
		}
	};

	const animateTo = useCallback((targetX, duration, onDone) => {
		if (!stripRef.current) return;
		stripRef.current.style.transition = `transform ${duration}ms cubic-bezier(0.4,0,0.2,1)`;
		stripRef.current.style.transform = `translateX(${targetX}%)`;
		setTimeout(() => {
			onDone?.();
			// Reset strip position silently after state update renders
			setTimeout(resetStripSilently, 0);
		}, duration + 10);
	}, []);

	const goNext = useCallback(() => {
		if (isAnimating.current) return;
		isAnimating.current = true;
		animateTo(-66.666, 480, () => {
			setCurrent((c) => (c + 1) % BANNERS.length);
			setProgressKey((k) => k + 1);
			isAnimating.current = false;
		});
	}, [animateTo]);

	const goPrev = useCallback(() => {
		if (isAnimating.current) return;
		isAnimating.current = true;
		animateTo(0, 480, () => {
			setCurrent((c) => (c - 1 + BANNERS.length) % BANNERS.length);
			setProgressKey((k) => k + 1);
			isAnimating.current = false;
		});
	}, [animateTo]);

	// ── Fixed goTo: steps one at a time per click, chaining if needed ──
	const goTo = useCallback(
		(targetIndex) => {
			const c = currentRef.current;
			if (targetIndex === c || isAnimating.current) return;

			// Calculate shortest direction
			const total = BANNERS.length;
			const fwdSteps = (targetIndex - c + total) % total;
			const bwdSteps = (c - targetIndex + total) % total;

			if (fwdSteps <= bwdSteps) goNext();
			else goPrev();
		},
		[goNext, goPrev],
	);

	useEffect(() => {
		resetStripSilently();
	}, [current]);

	// Auto-play
	const resetAutoTimer = useCallback(() => {
		clearInterval(autoTimer.current);
		if (!isPlaying) return;
		autoTimer.current = setInterval(goNext, CAROUSEL_INTERVAL);
	}, [isPlaying, goNext]);

	useEffect(() => {
		resetAutoTimer();
		return () => clearInterval(autoTimer.current);
	}, [resetAutoTimer]);

	// ── Drag handlers ──
	const onDragStart = (clientX) => {
		if (isAnimating.current) return;
		dragStartX.current = clientX;
		dragOffset.current = 0;
		isDragging.current = false;
		if (stripRef.current) stripRef.current.style.transition = "none";
	};

	const onDragMove = (clientX) => {
		if (dragStartX.current === null) return;
		const delta = clientX - dragStartX.current;
		if (Math.abs(delta) > 6) isDragging.current = true;
		if (!isDragging.current) return;
		const containerWidth =
			stripRef.current?.parentElement?.offsetWidth || 1;
		const pct = (delta / containerWidth) * 100;
		dragOffset.current = pct;
		const liveX = -33.333 + pct / 3;
		if (stripRef.current)
			stripRef.current.style.transform = `translateX(${liveX}%)`;
	};

	const onDragEnd = (clientX) => {
		if (dragStartX.current === null) return;
		const delta = clientX - dragStartX.current;
		dragStartX.current = null;
		if (!isDragging.current || Math.abs(delta) < SWIPE_THRESHOLD) {
			if (stripRef.current) {
				stripRef.current.style.transition =
					"transform 300ms cubic-bezier(0.4,0,0.2,1)";
				stripRef.current.style.transform = "translateX(-33.333%)";
			}
			isDragging.current = false;
			return;
		}
		isDragging.current = false;
		if (delta < 0) {
			goNext();
			resetAutoTimer();
		} else {
			goPrev();
			resetAutoTimer();
		}
	};

	const onMouseDown = (e) => {
		if (e.button !== 0) return;
		onDragStart(e.clientX);
	};
	const onMouseMove = (e) => {
		onDragMove(e.clientX);
	};
	const onMouseUp = (e) => {
		onDragEnd(e.clientX);
	};
	const onMouseLeave = (e) => {
		if (dragStartX.current !== null) onDragEnd(e.clientX);
	};
	const onTouchStart = (e) => {
		onDragStart(e.touches[0].clientX);
	};
	const onTouchMove = (e) => {
		e.preventDefault();
		onDragMove(e.touches[0].clientX);
	};
	const onTouchEnd = (e) => {
		onDragEnd(e.changedTouches[0].clientX);
	};

	return (
		<>
			<style>{animationStyles}</style>

			<div className="w-full select-none">
				{/* Viewport */}
				<div
					className="relative w-full overflow-hidden bg-gray-100 cursor-grab active:cursor-grabbing"
					onMouseDown={onMouseDown}
					onMouseMove={onMouseMove}
					onMouseUp={onMouseUp}
					onMouseLeave={onMouseLeave}
					onTouchStart={onTouchStart}
					onTouchMove={onTouchMove}
					onTouchEnd={onTouchEnd}
					style={{ touchAction: "pan-y", WebkitUserSelect: "none" }}
				>
					{/* Strip */}
					<div
						ref={stripRef}
						style={{
							display: "flex",
							width: "300%",
							transform: "translateX(-33.333%)",
							willChange: "transform",
						}}
					>
						{strip.map((b, i) => (
							<div
								key={`${b.id}-${i}`}
								style={{ width: "33.333%", flexShrink: 0 }}
							>
								<img
									src={b.src}
									alt={b.alt}
									draggable="false"
									className="w-full h-auto object-contain md:object-cover pointer-events-none"
									style={{ display: "block" }}
								/>
							</div>
						))}
					</div>

					{/* Arrow buttons */}
					{/* <button
            onClick={() => { goPrev(); resetAutoTimer(); }}
            className="absolute left-3 top-1/2 -translate-y-1/2 z-10 w-9 h-9 flex items-center justify-center rounded-full bg-white/60 backdrop-blur-sm hover:bg-white/90 transition-all shadow-md"
            aria-label="Previous slide"
          >
            <svg viewBox="0 0 24 24" className="w-4 h-4 text-gray-800" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="15 18 9 12 15 6"/>
            </svg>
          </button> */}
					{/* <button
            onClick={() => { goNext(); resetAutoTimer(); }}
            className="absolute right-3 top-1/2 -translate-y-1/2 z-10 w-9 h-9 flex items-center justify-center rounded-full bg-white/60 backdrop-blur-sm hover:bg-white/90 transition-all shadow-md"
            aria-label="Next slide"
          >
            <svg viewBox="0 0 24 24" className="w-4 h-4 text-gray-800" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="9 18 15 12 9 6"/>
            </svg>
          </button> */}
				</div>

				{/* ── Control bar positioned below image (not floating) ── */}
				<div
					style={{
						backgroundImage:
							"radial-gradient(circle at 15% 25%, rgba(45,106,64,0.05) 0%, transparent 55%), radial-gradient(circle at 85% 75%, rgba(201,169,110,0.08) 0%, transparent 55%)",
						padding: "16px",
					}}
				>
					<div className="flex items-center justify-center gap-3">
						{/* Dots */}
						<div className="flex items-center gap-2">
							{BANNERS.map((_, i) => (
								<button
									key={i}
									onClick={() => {
										goTo(i);
										resetAutoTimer();
									}}
									aria-label={`Go to slide ${i + 1}`}
									aria-current={
										i === current ? "true" : "false"
									}
									className={
										i === current ? "dot-active" : ""
									}
									style={{
										width: i === current ? "22px" : "7px",
										height: "7px",
										borderRadius: "99px",
										background:
											i === current
												? "#2d6a40"
												: "rgba(45,106,64,0.3)",
										border:
											i === current
												? "none"
												: "1px solid rgba(45,106,64,0.2)",
										padding: 0,
										cursor: "pointer",
										transition:
											"all 350ms cubic-bezier(0.4,0,0.2,1)",
										flexShrink: 0,
									}}
								/>
							))}
						</div>

						<div
							style={{
								width: "1px",
								height: "14px",
								background: "rgba(45,106,64,0.2)",
							}}
						/>

						{/* Play / Pause */}
						<button
							onClick={() => setIsPlaying((p) => !p)}
							aria-label={
								isPlaying ? "Pause slideshow" : "Play slideshow"
							}
							style={{
								width: "26px",
								height: "26px",
								display: "flex",
								alignItems: "center",
								justifyContent: "center",
								borderRadius: "50%",
								background: "#F1EEE5",
								border: "none",
								cursor: "pointer",
								color: "white",
								transition: "background 200ms",
							}}
							onMouseEnter={(e) =>
								(e.currentTarget.style.background = "#1b3d2a")
							}
							onMouseLeave={(e) =>
								(e.currentTarget.style.background = "#2d6a40")
							}
						>
							{isPlaying ? (
								<svg
									className="w-3 h-3"
									viewBox="0 0 10 12"
									fill="currentColor"
								>
									<rect
										x="0"
										y="0"
										width="3.5"
										height="12"
										rx="1"
									/>
									<rect
										x="6.5"
										y="0"
										width="3.5"
										height="12"
										rx="1"
									/>
								</svg>
							) : (
								<svg
									className="w-3 h-3"
									viewBox="0 0 10 12"
									fill="currentColor"
								>
									<path d="M0 1.5C0 0.67 0.9 0.18 1.6 0.62l8 5.5a1 1 0 010 1.76l-8 5.5C0.9 13.82 0 13.33 0 12.5V1.5z" />
								</svg>
							)}
						</button>
					</div>

					{/* Progress bar */}
					{/* <div style={{ marginTop: "10px", height: "2px", background: "rgba(255,255,255,0.2)", borderRadius: "99px", overflow: "hidden" }}>
            {isPlaying && (
              <div
                key={progressKey}
                className="progress-bar-fill"
                style={{
                  height: "100%",
                  background: "rgba(255,255,255,0.85)",
                  borderRadius: "99px",
                  "--duration": `${CAROUSEL_INTERVAL}ms`,
                }}
              />
            )}
          </div> */}
				</div>
			</div>

			{/* ── Hero Section unchanged ── */}
			<section className="relative w-full min-h-screen flex items-center justify-center px-4 py-16 overflow-hidden">
				<div
					className="absolute inset-0 pointer-events-none"
					style={{
						backgroundImage:
							"radial-gradient(circle at 15% 25%, rgba(45,106,64,0.05) 0%, transparent 55%), radial-gradient(circle at 85% 75%, rgba(201,169,110,0.08) 0%, transparent 55%)",
					}}
				/>
				<div
					className="absolute top-20 right-0 w-96 h-96 rounded-full opacity-5 pointer-events-none"
					style={{ backgroundColor: "#2d6a40" }}
				/>
				<div
					className="absolute bottom-0 left-0 w-80 h-80 rounded-full opacity-5 pointer-events-none"
					style={{ backgroundColor: "#1b3d2a" }}
				/>

				<div className="relative z-10 max-w-7xl mx-auto w-full grid md:grid-cols-2 gap-12 items-center">
					<div className="flex flex-col justify-center">
						<p
							style={{ color: "#2d6a40" }}
							className="pl-h1 text-sm font-bold tracking-widest uppercase mb-4"
						>
							Welcome to PROLINO
						</p>
						<h1
							style={{ color: "#1b3d2a" }}
							className="pl-h2 text-5xl md:text-6xl lg:text-7xl font-black leading-tight mb-6"
						>
							Fuel Your{" "}
							<span style={{ color: "#2d6a40" }}>Strength</span>
						</h1>
						<p
							style={{
								color: "#2d6a40",
								fontSize: "1.25rem",
								fontStyle: "italic",
							}}
							className="pl-h3 font-semibold mb-4"
						>
							"Aap apna dimaag lagao, body ka dhyan hum rakhenge."
						</p>
						<p
							style={{ color: "#4a5c4a" }}
							className="pl-h4 text-base mb-8 leading-relaxed max-w-md"
						>
							Premium plant-based nutrition for the modern
							high-performer. Clean ingredients. Zero bloat.
							Maximum focus.
						</p>
						<div className="pl-h5 flex flex-col sm:flex-row gap-4">
							<button
								onClick={() => scrollToSection("products")}
								className="pl-btn-primary px-8 py-4 rounded-lg font-black text-sm shadow-lg border-none cursor-pointer"
							>
								Explore Products
							</button>
							<button
								onClick={() => scrollToSection("vision")}
								style={{
									border: "2px solid #1b3d2a",
									color: "#1b3d2a",
								}}
								className="px-8 py-4 rounded-lg font-black text-sm hover:opacity-70 transition-all bg-transparent cursor-pointer"
							>
								Learn More
							</button>
						</div>
					</div>

					<div className="relative flex justify-center items-center">
						<div
							className="absolute pointer-events-none"
							style={{
								width: "380px",
								height: "380px",
								borderRadius: "50%",
								background:
									"radial-gradient(circle, rgba(45,106,64,0.12) 0%, rgba(245,240,232,0) 70%)",
								filter: "blur(28px)",
							}}
						/>
						<div
							style={{
								position: "relative",
								width: "340px",
								height: "340px",
								display: "flex",
								alignItems: "center",
								justifyContent: "center",
							}}
						>
							<div className="pl-pulse-ring" />
							<HeroImageSwapper
								img1={rightSide}
								img2={rightSide2}
							/>
						</div>
					</div>
				</div>
			</section>
		</>
	);
}



const heroSwapStyles = `
  @keyframes slideInRight {
    from { 
      opacity: 0; 
      transform: translateX(40px) scale(0.97); 
    }
    to {   
      opacity: 1; 
      transform: translateX(0px) scale(1); 
    }
  }

  @keyframes slideOutLeft {
    from { 
      opacity: 1; 
      transform: translateX(0px) scale(1); 
    }
    to {   
      opacity: 0; 
      transform: translateX(-40px) scale(0.97); 
    }
  }

  /* ✨ Smooth floating animation */
  @keyframes smoothFloat {
    0% {
      transform: translateY(0px) rotate(0deg);
    }
    25% {
      transform: translateY(-10px) rotate(1deg);
    }
    50% {
      transform: translateY(-18px) rotate(0deg);
    }
    75% {
      transform: translateY(-10px) rotate(-1deg);
    }
    100% {
      transform: translateY(0px) rotate(0deg);
    }
  }

  .hero-img-in {
    animation:
      slideInRight 600ms cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards,
      smoothFloat 5s ease-in-out infinite;
  }

  .hero-img-out {
    animation:
      slideOutLeft 600ms cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards;
  }

  .hero-img-wrap {
    cursor: pointer;
  }

  .hero-img-wrap:hover img {
    filter:
      drop-shadow(0 24px 44px rgba(45,106,64,0.35))
      brightness(1.04);
  }
`;

function HeroImageSwapper({ img1, img2 }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [animKey, setAnimKey] = useState(0);

  const images = [img1, img2];

  const handleClick = () => {
    setActiveIndex((prev) => (prev === 0 ? 1 : 0));
    setAnimKey((k) => k + 1);
  };

  return (
    <>
      <style>{heroSwapStyles}</style>

      <div
        className="hero-img-wrap"
        onClick={handleClick}
        style={{
          position: "relative",
          width: "300px",
          height: "300px",
        }}
        title="Click to switch image"
      >
        {images.map((src, i) => (
          <img
            key={`${i}-${animKey}`}
            src={src}
            alt={`Pro-Kit ${i + 1}`}
            draggable="false"
            className={`pl-float ${
              i === activeIndex
                ? "hero-img-in"
                : "hero-img-out"
            }`}
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              width: "300px",
              maxWidth: "100%",
              height: "auto",
              objectFit: "contain",
              mixBlendMode: "multiply",
              filter:
                "drop-shadow(0 20px 36px rgba(45,106,64,0.20))",
              transition: "filter 300ms ease",
              zIndex: i === activeIndex ? 2 : 1,
              pointerEvents: "none",
            }}
          />
        ))}
      </div>
    </>
  );
}