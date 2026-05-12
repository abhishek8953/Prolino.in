import { FEATURES } from "../constants/data";

export default function FeaturesSection({ rr }) {
	return (
		<section
			style={{ backgroundColor: "#f5f0e8" }}
			className="w-full px-4 py-24"
		>
			<div className="max-w-7xl mx-auto">
				<div ref={rr(5)} className="text-center mb-16">
					<p
						style={{ color: "#2d6a40" }}
						className="text-sm font-bold tracking-widest uppercase mb-4"
					>
						Why Choose PROLINO
					</p>
					<h2
						style={{ color: "#1b3d2a" }}
						className="text-4xl md:text-5xl lg:text-6xl font-black"
					>
						What Makes Us Different
					</h2>
				</div>

				<div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
					{FEATURES.map((feature, idx) => (
						<div
							key={idx}
							ref={rr(20 + idx)}
							className="pl-feature-card rounded-2xl p-8"
							style={{
								backgroundColor: "#fff",
								border: "2px solid rgba(45,106,64,0.1)",
								transitionDelay: `${idx * 0.08}s`,
							}}
						>
							<p className="text-4xl mb-4">{feature.icon}</p>
							<h3
								style={{ color: "#1b3d2a" }}
								className="text-lg font-black mb-3"
							>
								{feature.title}
							</h3>
							<p
								style={{ color: "#4a5c4a" }}
								className="text-sm leading-relaxed"
							>
								{feature.desc}
							</p>
						</div>
					))}
				</div>
			</div>
		</section>
	);
}
