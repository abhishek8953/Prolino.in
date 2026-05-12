export default function VisionSection({ rr }) {
	return (
		<section
			id="vision"
			style={{ backgroundColor: "#fafaf7" }}
			className="w-full px-4 py-24"
		>
			<div className="max-w-7xl mx-auto">
				<div ref={rr(2)} className="text-center mb-16">
					<p
						style={{ color: "#2d6a40" }}
						className="text-sm font-bold tracking-widest uppercase mb-4"
					>
						Our Story
					</p>
					<h2
						style={{ color: "#1b3d2a" }}
						className="text-4xl md:text-5xl lg:text-6xl font-black mb-8"
					>
						The Problem & Our Solution
					</h2>
				</div>

				<div className="grid md:grid-cols-2 gap-12">
					<div
						ref={rr(3)}
						className="pl-card-3d rounded-2xl p-10"
						style={{
							backgroundColor: "#fff",
							border: "2px solid rgba(201,169,110,0.3)",
						}}
					>
						<h3
							style={{ color: "#1b3d2a" }}
							className="text-2xl md:text-3xl font-black mb-4"
						>
							The Problem
						</h3>
						<p
							style={{ color: "#4a5c4a" }}
							className="leading-relaxed"
						>
							Most nutritional supplements today are filled
							with synthetic ingredients, hidden chemicals,
							and fillers that cause bloating and digestive
							issues. This slows you down when you need to be
							at your peak.
						</p>
					</div>

					<div
						ref={rr(4)}
						className="pl-card-3d rounded-2xl p-10"
						style={{
							backgroundColor: "#fff",
							border: "2px solid rgba(45,106,64,0.3)",
						}}
					>
						<h3
							style={{ color: "#1b3d2a" }}
							className="text-2xl md:text-3xl font-black mb-4"
						>
							Our Solution
						</h3>
						<p
							style={{ color: "#4a5c4a" }}
							className="leading-relaxed"
						>
							PROLINO offers a clean, gut-friendly alternative
							that works with your body, not against it. High
							protein, high energy, zero bloat—everything you
							need to stay focused and perform at your best.
						</p>
					</div>
				</div>
			</div>
		</section>
	);
}
