import { COMPETITIVE_EDGES } from "../constants/data";

export default function CompetitiveEdgeSection({ rr }) {
	return (
		<section
			style={{ backgroundColor: "#f5f0e8" }}
			className="w-full px-4 py-24"
		>
			<div className="max-w-7xl mx-auto">
				<div ref={rr(7)} className="text-center mb-16">
					<p
						style={{ color: "#2d6a40" }}
						className="text-sm font-bold tracking-widest uppercase mb-4"
					>
						Our Edge
					</p>
					<h2
						style={{ color: "#1b3d2a" }}
						className="text-4xl md:text-5xl lg:text-6xl font-black"
					>
						Discipline Infrastructure
					</h2>
				</div>

				<div className="grid md:grid-cols-2 gap-8">
					{COMPETITIVE_EDGES.map((edge, idx) => (
						<div
							key={idx}
							ref={rr(30 + idx)}
							className="pl-edge-card flex gap-6 p-8 rounded-2xl"
							style={{
								backgroundColor: "#fff",
								border: "2px solid rgba(45,106,64,0.1)",
								transitionDelay: `${idx * 0.08}s`,
							}}
						>
							<div
								style={{
									backgroundColor: "#2d6a40",
									color: "#f5f0e8",
								}}
								className="flex-shrink-0 w-16 h-16 rounded-full flex items-center justify-center font-black text-2xl"
							>
								{edge.num}
							</div>
							<div>
								<h3
									style={{ color: "#1b3d2a" }}
									className="text-xl font-black mb-2"
								>
									{edge.title}
								</h3>
								<p
									style={{ color: "#4a5c4a" }}
									className="text-sm leading-relaxed"
								>
									{edge.desc}
								</p>
							</div>
						</div>
					))}
				</div>
			</div>
		</section>
	);
}
