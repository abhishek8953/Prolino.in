export default function VisionSection({ rr }) {
	return (
		<section
			id="vision"
			style={{ backgroundColor: "#fafaf7" }}
			className="w-full px-4 py-24"
		>
			<div className="max-w-7xl mx-auto">
				{/* Section Heading */}
				<div ref={rr(2)} className="text-center mb-20">
					<p
						style={{ color: "#2d6a40" }}
						className="text-sm font-bold tracking-[0.25em] uppercase mb-4"
					>
						Our Story
					</p>

					<h2
						style={{ color: "#1b3d2a" }}
						className="text-4xl md:text-5xl lg:text-6xl font-black mb-6 leading-tight"
					>
						The Problem & Our Solution
					</h2>

					<div
						className="w-24 h-1 mx-auto rounded-full"
						style={{ backgroundColor: "#2d6a40" }}
					/>
				</div>

				{/* Cards */}
				<div className="grid md:grid-cols-2 gap-8 lg:gap-12">
					{/* Problem Card */}
					<div
						ref={rr(3)}
						className="group relative overflow-hidden rounded-3xl p-10 pl-card-3d transition-all duration-500 hover:-translate-y-2"
						style={{
							backgroundColor: "#fff",
							border: "1px solid rgba(201,169,110,0.25)",
							boxShadow: "0 10px 35px rgba(0,0,0,0.04)",
						}}
					>
						{/* Hover Border */}
						<div
							className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
							style={{
								border: "2px solid #c9a96e",
								boxShadow:
									"0 0 0 4px rgba(201,169,110,0.08)",
							}}
						/>

						{/* Top Line */}
						<div
							className="absolute top-0 left-0 h-1 w-0 group-hover:w-full transition-all duration-700"
							style={{
								background:
									"linear-gradient(to right, #c9a96e, #e8d2a6)",
							}}
						/>

						{/* Icon */}
						{/* <div
							className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl mb-6 transition-transform duration-500 group-hover:scale-110"
							style={{
								backgroundColor:
									"rgba(201,169,110,0.12)",
							}}
						>
							⚠️
						</div> */}

						<h3
							style={{ color: "#1b3d2a" }}
							className="text-2xl md:text-3xl font-black mb-6"
						>
							The Problem
						</h3>

						<ul className="space-y-4">
							{[
								"Supplements filled with synthetic ingredients",
								"Hidden chemicals and artificial fillers",
								"Causes bloating and digestion issues",
								"Reduces focus and daily performance",
							].map((point, idx) => (
								<li
									key={idx}
									className="flex items-start gap-3"
									style={{ color: "#4a5c4a" }}
								>
									<span
										className="mt-[7px] min-w-[8px] h-2 w-2 rounded-full"
										style={{
											backgroundColor: "#c9a96e",
										}}
									/>

									<span className="leading-relaxed text-sm md:text-base">
										{point}
									</span>
								</li>
							))}
						</ul>

						{/* Glow */}
						<div
							className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
							style={{
								background:
									"linear-gradient(to bottom right, rgba(201,169,110,0.04), transparent)",
							}}
						/>
					</div>

					{/* Solution Card */}
					<div
						ref={rr(4)}
						className="group relative overflow-hidden rounded-3xl p-10 pl-card-3d transition-all duration-500 hover:-translate-y-2"
						style={{
							backgroundColor: "#fff",
							border: "1px solid rgba(45,106,64,0.2)",
							boxShadow: "0 10px 35px rgba(0,0,0,0.04)",
						}}
					>
						{/* Hover Border */}
						<div
							className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
							style={{
								border: "2px solid #2d6a40",
								boxShadow:
									"0 0 0 4px rgba(45,106,64,0.08)",
							}}
						/>

						{/* Top Line */}
						<div
							className="absolute top-0 left-0 h-1 w-0 group-hover:w-full transition-all duration-700"
							style={{
								background:
									"linear-gradient(to right, #2d6a40, #7dbb91)",
							}}
						/>

						{/* Icon */}
						{/* <div
							className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl mb-6 transition-transform duration-500 group-hover:scale-110"
							style={{
								backgroundColor:
									"rgba(45,106,64,0.08)",
							}}
						>
							🌱
						</div> */}

						<h3
							style={{ color: "#1b3d2a" }}
							className="text-2xl md:text-3xl font-black mb-6"
						>
							Our Solution
						</h3>

						<ul className="space-y-4">
							{[
								"Clean and gut-friendly formulation",
								"Works naturally with your body",
								"High protein and sustained energy",
								"Zero bloat with better performance",
							].map((point, idx) => (
								<li
									key={idx}
									className="flex items-start gap-3"
									style={{ color: "#4a5c4a" }}
								>
									<span
										className="mt-[7px] min-w-[8px] h-2 w-2 rounded-full"
										style={{
											backgroundColor: "#2d6a40",
										}}
									/>

									<span className="leading-relaxed text-sm md:text-base">
										{point}
									</span>
								</li>
							))}
						</ul>

						{/* Glow */}
						<div
							className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
							style={{
								background:
									"linear-gradient(to bottom right, rgba(45,106,64,0.04), transparent)",
							}}
						/>
					</div>
				</div>
			</div>
		</section>
	);
}