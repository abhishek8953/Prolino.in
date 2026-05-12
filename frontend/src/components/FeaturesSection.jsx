import { FEATURES } from "../constants/data";

export default function FeaturesSection({ rr }) {
	return (
		<section
			style={{ backgroundColor: "#f5f0e8" }}
			className="w-full px-4 py-24"
		>
			<div className="max-w-7xl mx-auto">
				{/* Heading */}
				<div ref={rr(5)} className="text-center mb-20">
					<p
						style={{ color: "#2d6a40" }}
						className="text-sm font-bold tracking-[0.25em] uppercase mb-4"
					>
						Why Choose PROLINO
					</p>

					<h2
						style={{ color: "#1b3d2a" }}
						className="text-4xl md:text-5xl lg:text-6xl font-black leading-tight"
					>
						What Makes Us Different
					</h2>

					<div
						className="w-24 h-1 mx-auto mt-6 rounded-full"
						style={{ backgroundColor: "#2d6a40" }}
					/>
				</div>

				{/* Features Grid */}
				<div className="grid md:grid-cols-2 lg:grid-cols-4 gap-7">
					{FEATURES.map((feature, idx) => (
						<div
							key={idx}
							ref={rr(20 + idx)}
							className="group relative overflow-hidden rounded-3xl p-8 pl-feature-card transition-all duration-500 hover:-translate-y-2"
							style={{
								backgroundColor: "#fff",
								border: "1px solid rgba(45,106,64,0.12)",
								boxShadow: "0 10px 30px rgba(0,0,0,0.04)",
								transitionDelay: `${idx * 0.08}s`,
							}}
						>
							{/* Animated Green Border */}
							<div
								className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
								style={{
									border: "2px solid #2d6a40",
									boxShadow: "0 0 0 4px rgba(45,106,64,0.08)",
								}}
							/>

							{/* Top Gradient Line */}
							<div
								className="absolute top-0 left-0 w-0 group-hover:w-full h-1 transition-all duration-700"
								style={{
									background:
										"linear-gradient(to right, #2d6a40, #7dbb91)",
								}}
							/>

							{/* Icon */}
							{/* <div
								className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6 text-3xl transition-all duration-500 group-hover:scale-110 group-hover:rotate-3"
								style={{
									backgroundColor: "rgba(45,106,64,0.08)",
								}}
							>
								{feature.icon}
							</div> */}

							{/* Title */}
							<h3
								style={{ color: "#1b3d2a" }}
								className="text-xl font-black mb-5 transition-colors duration-300 group-hover:text-[#2d6a40]"
							>
								{feature.title}
							</h3>

							{/* Points */}
							<ul className="space-y-3">
								{feature.points?.map((point, i) => (
									<li
										key={i}
										className="flex items-start gap-3 text-sm leading-relaxed"
										style={{ color: "#4a5c4a" }}
									>
										<span
											className="mt-[7px] min-w-[8px] h-2 w-2 rounded-full transition-all duration-300 group-hover:scale-125"
											style={{
												backgroundColor: "#2d6a40",
											}}
										/>

										<span>{point}</span>
									</li>
								))}
							</ul>

							{/* Soft Hover Glow */}
							<div
								className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
								style={{
									background:
										"linear-gradient(to bottom right, rgba(45,106,64,0.04), transparent)",
								}}
							/>
						</div>
					))}
				</div>
			</div>
		</section>
	);
}
