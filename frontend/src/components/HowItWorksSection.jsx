import { HOW_IT_WORKS } from "../constants/data";

export default function HowItWorksSection({ rr }) {
	return (
		<section
			style={{ backgroundColor: "#fff" }}
			className="w-full px-4 py-24"
		>
			<div className="max-w-7xl mx-auto">
				{/* Section header */}
				<div ref={rr(8)} className="text-center mb-16">
					<p
						style={{ color: "#2d6a40" }}
						className="text-sm font-bold tracking-widest uppercase mb-4"
					>
						Quick & Easy
					</p>
					<h2
						style={{ color: "#1b3d2a" }}
						className="text-4xl md:text-5xl lg:text-6xl font-black"
					>
						The 3-Step Power Mix
					</h2>
					<p
						style={{ color: "#4a5c4a" }}
						className="text-lg max-w-2xl mx-auto mt-4"
					>
						From zero to fuel in under 5 minutes. No cooking. No
						mess.
					</p>
				</div>

				{/* ── 3 step cards ── */}
				<div className="grid md:grid-cols-3 gap-8">
					{HOW_IT_WORKS.map((item, idx) => (
						<div key={idx} className="relative">
							<div
								ref={rr(40 + idx)}
								className="pl-step-card rounded-2xl p-10 h-full"
								style={{
									backgroundColor: "rgba(45,106,64,0.05)",
									border: "2px solid rgba(45,106,64,0.1)",
									transitionDelay: `${idx * 0.1}s`,
								}}
							>
								<div
									style={{
										backgroundColor: "#2d6a40",
										color: "#f5f0e8",
									}}
									className="inline-flex items-center justify-center w-12 h-12 rounded-full font-black text-lg mb-6"
								>
									{item.step}
								</div>
								<h3
									style={{ color: "#1b3d2a" }}
									className="text-xl font-black mb-3"
								>
									{item.title}
								</h3>
								<p
									style={{ color: "#4a5c4a" }}
									className="text-sm leading-relaxed"
								>
									{item.desc}
								</p>
							</div>

							{/* Arrow connector between steps */}
							{idx < 2 && (
								<div className="hidden md:block absolute top-1/2 -right-4 transform -translate-y-1/2 z-10">
									<div
										className="text-3xl"
										style={{ color: "#2d6a40" }}
									>
										→
									</div>
								</div>
							)}
						</div>
					))}
				</div>
			</div>
		</section>
	);
}
