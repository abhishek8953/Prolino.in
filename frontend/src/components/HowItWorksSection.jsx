import { HOW_IT_WORKS } from "../constants/data";

export default function HowItWorksSection({ rr }) {
	return (
		<section
			style={{ backgroundColor: "#fff" }}
			className="w-full px-4 py-28 overflow-hidden"
		>
			<div className="max-w-7xl mx-auto">
				{/* Heading */}
				<div ref={rr(8)} className="text-center mb-24">
					<p
						style={{ color: "#2d6a40" }}
						className="text-sm font-bold tracking-[0.25em] uppercase mb-4"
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
						className="text-lg max-w-2xl mx-auto mt-5 leading-relaxed"
					>
						From zero to fuel in under 5 minutes. No cooking.
						No mess.
					</p>
				</div>

				{/* STEPS */}
				<div className="relative flex flex-col md:flex-row items-center justify-between gap-28 md:gap-6">
					{HOW_IT_WORKS.map((item, idx) => (
						<div
							key={idx}
							ref={rr(40 + idx)}
							className="group relative z-10 flex flex-col items-center"
							style={{
								transitionDelay: `${idx * 0.1}s`,
							}}
						>
							{/* MOBILE THREAD */}
							{idx < HOW_IT_WORKS.length - 1 && (
								<div className="md:hidden absolute top-full left-1/2 -translate-x-1/2 h-24 w-24 z-0">
									<svg
										viewBox="0 0 120 120"
										className="w-full h-full"
										fill="none"
									>
										<path
											d="M60 0 C20 40, 100 80, 60 120"
											stroke={
												idx === 0
													? "url(#mobileThread1)"
													: "url(#mobileThread2)"
											}
											strokeWidth="5"
											strokeLinecap="round"
											strokeDasharray="10 12"
										/>

										<defs>
											<linearGradient
												id="mobileThread1"
												x1="0"
												y1="0"
												x2="1"
												y2="1"
											>
												<stop
													offset="0%"
													stopColor="#facc15"
												/>
												<stop
													offset="100%"
													stopColor="#fb7185"
												/>
											</linearGradient>

											<linearGradient
												id="mobileThread2"
												x1="0"
												y1="0"
												x2="1"
												y2="1"
											>
												<stop
													offset="0%"
													stopColor="#38bdf8"
												/>
												<stop
													offset="100%"
													stopColor="#f97316"
												/>
											</linearGradient>
										</defs>
									</svg>
								</div>
							)}

							{/* DESKTOP THREAD */}
							{idx < HOW_IT_WORKS.length - 1 && (
								<div className="hidden md:block absolute left-full top-1/2 -translate-y-1/2 w-44 lg:w-56 z-0">
									<svg
										viewBox="0 0 220 120"
										className="w-full h-[120px]"
										fill="none"
									>
										<path
											d={
												idx % 2 === 0
													? "M10 60 C70 0, 150 120, 210 60"
													: "M10 60 C70 120, 150 0, 210 60"
											}
											stroke={
												idx === 0
													? "url(#thread1)"
													: "url(#thread2)"
											}
											strokeWidth="6"
											strokeLinecap="round"
											strokeDasharray="10 12"
										/>

										<defs>
											{/* Yellow → Pink */}
											<linearGradient
												id="thread1"
												x1="0"
												y1="0"
												x2="1"
												y2="0"
											>
												<stop
													offset="0%"
													stopColor="#facc15"
												/>
												<stop
													offset="100%"
													stopColor="#fb7185"
												/>
											</linearGradient>

											{/* Blue → Orange */}
											<linearGradient
												id="thread2"
												x1="0"
												y1="0"
												x2="1"
												y2="0"
											>
												<stop
													offset="0%"
													stopColor="#38bdf8"
												/>
												<stop
													offset="100%"
													stopColor="#f97316"
												/>
											</linearGradient>
										</defs>
									</svg>
								</div>
							)}

							{/* Glow */}
							<div
								className="absolute w-[320px] h-[320px] rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700"
								style={{
									background:
										"radial-gradient(circle, rgba(249,115,22,0.12), transparent 70%)",
								}}
							/>

							{/* Main Circle */}
							<div
								className="relative w-[260px] h-[260px] md:w-[280px] md:h-[280px] rounded-full p-[2px] transition-all duration-500 group-hover:scale-105 group-hover:-translate-y-2"
								style={{
									background:
										idx === 0
											? "linear-gradient(135deg, #facc15, #fb7185)"
											: idx === 1
											? "linear-gradient(135deg, #38bdf8, #f97316)"
											: "linear-gradient(135deg, #f97316, #facc15)",
									boxShadow:
										"0 25px 60px rgba(0,0,0,0.12)",
								}}
							>
								{/* Inner Circle */}
								<div
									className="w-full h-full rounded-full flex flex-col items-center justify-center text-center px-8 relative overflow-hidden"
									style={{
										backgroundColor: "#fafaf7",
									}}
								>
									{/* Rings */}
									<div className="absolute inset-4 rounded-full border border-black/5" />
									<div className="absolute inset-8 rounded-full border border-black/5" />

									{/* Step */}
									<div
										className="w-16 h-16 rounded-full flex items-center justify-center text-2xl font-black mb-6 transition-all duration-500 group-hover:rotate-6"
										style={{
											background:
												idx === 0
													? "linear-gradient(135deg, #facc15, #fb7185)"
													: idx === 1
													? "linear-gradient(135deg, #38bdf8, #f97316)"
													: "linear-gradient(135deg, #f97316, #facc15)",
											color: "#fff",
										}}
									>
										{item.step}
									</div>

									{/* Title */}
									<h3
										style={{ color: "#1b3d2a" }}
										className="text-2xl font-black mb-4 leading-tight"
									>
										{item.title}
									</h3>

									{/* Desc */}
									<p
										style={{ color: "#4a5c4a" }}
										className="text-sm leading-relaxed max-w-[200px]"
									>
										{item.desc}
									</p>

									{/* Shine */}
									<div
										className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
										style={{
											background:
												"linear-gradient(135deg, rgba(255,255,255,0.25), transparent)",
										}}
									/>
								</div>
							</div>
						</div>
					))}
				</div>
			</div>
		</section>
	);
}