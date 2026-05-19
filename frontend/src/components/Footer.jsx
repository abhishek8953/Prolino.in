import { LOGO_B64 } from "../assets/logo";
import { scrollToSection } from "../utils/helpers";
import { FOOTER_LINKS } from "../constants/data";

export default function Footer() {
	return (
		<footer
			style={{ backgroundColor: "#1b3d2a" }}
			className="w-full py-16 px-4 relative overflow-hidden"
		>
			{/* Background glow */}
			<div
				className="absolute top-0 left-0 w-72 h-72 rounded-full opacity-10 blur-3xl pointer-events-none"
				style={{ background: "#2d6a40" }}
			/>

			<div
				className="absolute bottom-0 right-0 w-80 h-80 rounded-full opacity-10 blur-3xl pointer-events-none"
				style={{ background: "#c9a96e" }}
			/>

			<div className="max-w-7xl mx-auto relative z-10">
				<div className="grid md:grid-cols-4 gap-12 mb-12">
					{/* Brand */}
					<div>
						<div className="flex items-center mb-4">
							<img
								src={LOGO_B64}
								alt="Prolino"
								className="h-10 w-auto transition-transform duration-500 hover:scale-105"
							/>
						</div>

						<p
							style={{
								color: "rgba(201,169,110,0.6)",
							}}
							className="text-sm leading-relaxed"
						>
							Fuel Your Strength. Integrity in every serving.
						</p>

						{/* CONTACT NUMBER */}
						<div className="mt-6">
							<p
								style={{ color: "#c9a96e" }}
								className="text-xs font-black tracking-widest uppercase mb-3"
							>
								Contact Us
							</p>

							<a
								href="tel:+91 8218825989"
								className="group inline-flex items-center gap-3 px-5 py-3 rounded-2xl transition-all duration-500 hover:-translate-y-1"
								style={{
									background: "rgba(201,169,110,0.08)",
									border: "1px solid rgba(201,169,110,0.15)",
									backdropFilter: "blur(10px)",
								}}
							>
								<div
									className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-500 group-hover:rotate-12 group-hover:scale-110"
									style={{
										background:
											"linear-gradient(135deg,#2d6a40,#3f8a59)",
									}}
								>
									<svg
										className="w-5 h-5 text-white"
										fill="none"
										stroke="currentColor"
										viewBox="0 0 24 24"
									>
										<path
											strokeLinecap="round"
											strokeLinejoin="round"
											strokeWidth={2}
											d="M3 5a2 2 0 012-2h3.28a2 2 0 011.97 1.757l.518 3.11a2 2 0 01-.547 1.748l-1.27 1.27a16.042 16.042 0 006.586 6.586l1.27-1.27a2 2 0 011.748-.547l3.11.518A2 2 0 0121 18.72V22a2 2 0 01-2 2h-1C9.716 24 0 14.284 0 2V1a2 2 0 012-2h1z"
										/>
									</svg>
								</div>

								<div>
									<p
										style={{
											color: "rgba(201,169,110,0.5)",
										}}
										className="text-[11px] uppercase tracking-widest"
									>
										Call Anytime
									</p>

									<p
										style={{ color: "#fff" }}
										className="font-bold text-sm tracking-wide transition-all duration-300 group-hover:text-[#c9a96e]"
									>
										+91 8218825989
									</p>
								</div>
							</a>
						</div>
					</div>

					{/* Quick Links */}
					<div>
						<p
							style={{ color: "#c9a96e" }}
							className="text-xs font-black tracking-widest uppercase mb-4"
						>
							Quick Links
						</p>

						<ul className="space-y-3">
							{FOOTER_LINKS.map(([label, id]) => (
								<li key={id}>
									<button
										onClick={() => scrollToSection(id)}
										style={{
											color: "rgba(201,169,110,0.7)",
										}}
										className="group text-sm transition-all duration-300 bg-transparent border-none cursor-pointer flex items-center gap-2 hover:text-white hover:translate-x-1"
									>
										<span className="w-0 h-[1px] bg-[#c9a96e] transition-all duration-300 group-hover:w-4" />
										{label}
									</button>
								</li>
							))}
						</ul>
					</div>

					{/* Company */}
					<div>
						<p
							style={{ color: "#c9a96e" }}
							className="text-xs font-black tracking-widest uppercase mb-4"
						>
							Company
						</p>

						<ul className="space-y-3">
							{["About Us", "Certifications", "Blog"].map(
								(item) => (
									<li
										key={item}
										style={{
											color: "rgba(201,169,110,0.7)",
										}}
										className="group text-sm flex items-center gap-2 transition-all duration-300 hover:text-white hover:translate-x-1 cursor-pointer"
									>
										<span className="w-0 h-[1px] bg-[#c9a96e] transition-all duration-300 group-hover:w-4" />
										{item}
									</li>
								),
							)}
						</ul>
					</div>

					{/* Social */}
					<div>
						<p
							style={{ color: "#c9a96e" }}
							className="text-xs font-black tracking-widest uppercase mb-4"
						>
							Follow Us
						</p>

						<div className="flex gap-4">
							{/* Instagram */}
							<a
								href="https://instagram.com/prolino.in"
								target="_blank"
								rel="noopener noreferrer"
								className="group relative w-14 h-14 rounded-2xl flex items-center justify-center transition-all duration-500 hover:-translate-y-2 hover:rotate-6 overflow-hidden"
								style={{
									background:
										"linear-gradient(135deg, rgba(255,119,0,0.12), rgba(225,48,108,0.12))",
									border: "1px solid rgba(255,255,255,0.08)",
									backdropFilter: "blur(12px)",
								}}
							>
								{/* Glow */}
								<div
									className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
									style={{
										background:
											"radial-gradient(circle at top, rgba(255,119,0,0.25), transparent 70%)",
									}}
								/>

								{/* Instagram SVG */}
								<svg
									xmlns="http://www.w3.org/2000/svg"
									viewBox="0 0 640 640"
									className="w-7 h-7 relative z-10 transition-all duration-500 group-hover:scale-125"
									fill="currentColor"
									style={{
										color: "#E1306C",
									}}
								>
									<path d="M320.3 205C256.8 204.8 205.2 256.2 205 319.7C204.8 383.2 256.2 434.8 319.7 435C383.2 435.2 434.8 383.8 435 320.3C435.2 256.8 383.8 205.2 320.3 205zM319.7 245.4C360.9 245.2 394.4 278.5 394.6 319.7C394.8 360.9 361.5 394.4 320.3 394.6C279.1 394.8 245.6 361.5 245.4 320.3C245.2 279.1 278.5 245.6 319.7 245.4zM413.1 200.3C413.1 185.5 425.1 173.5 439.9 173.5C454.7 173.5 466.7 185.5 466.7 200.3C466.7 215.1 454.7 227.1 439.9 227.1C425.1 227.1 413.1 215.1 413.1 200.3zM542.8 227.5C541.1 191.6 532.9 159.8 506.6 133.6C480.4 107.4 448.6 99.2 412.7 97.4C375.7 95.3 264.8 95.3 227.8 97.4C192 99.1 160.2 107.3 133.9 133.5C107.6 159.7 99.5 191.5 97.7 227.4C95.6 264.4 95.6 375.3 97.7 412.3C99.4 448.2 107.6 480 133.9 506.2C160.2 532.4 191.9 540.6 227.8 542.4C264.8 544.5 375.7 544.5 412.7 542.4C448.6 540.7 480.4 532.5 506.6 506.2C532.8 480 541 448.2 542.8 412.3C544.9 375.3 544.9 264.5 542.8 227.5zM495 452C487.2 471.6 472.1 486.7 452.4 494.6C422.9 506.3 352.9 503.6 320.3 503.6C287.7 503.6 217.6 506.2 188.2 494.6C168.6 486.8 153.5 471.7 145.6 452C133.9 422.5 136.6 352.5 136.6 319.9C136.6 287.3 134 217.2 145.6 187.8C153.4 168.2 168.5 153.1 188.2 145.2C217.7 133.5 287.7 136.2 320.3 136.2C352.9 136.2 423 133.6 452.4 145.2C472 153 487.1 168.1 495 187.8C506.7 217.3 504 287.3 504 319.9C504 352.5 506.7 422.6 495 452z" />
								</svg>
							</a>

							{/* Gmail */}
							<a
								href="mailto:prolinonutrients@gmail.com"
								className="group relative w-14 h-14 rounded-2xl flex items-center justify-center transition-all duration-500 hover:-translate-y-2 hover:-rotate-6 overflow-hidden"
								style={{
									background:
										"linear-gradient(135deg, rgba(255,255,255,0.08), rgba(234,67,53,0.10))",
									border: "1px solid rgba(255,255,255,0.08)",
									backdropFilter: "blur(12px)",
								}}
							>
								{/* Glow */}
								<div
									className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
									style={{
										background:
											"radial-gradient(circle at top, rgba(234,67,53,0.22), transparent 70%)",
									}}
								/>

								{/* Gmail SVG */}
								<svg
									xmlns="http://www.w3.org/2000/svg"
									viewBox="0 0 640 640"
									className="w-7 h-7 relative z-10 transition-all duration-500 group-hover:scale-125"
								>
									<defs>
										<linearGradient
											id="gmailGradient"
											x1="0%"
											y1="0%"
											x2="100%"
											y2="100%"
										>
											<stop
												offset="0%"
												stopColor="#EA4335"
											/>
											<stop
												offset="35%"
												stopColor="#FBBC05"
											/>
											<stop
												offset="70%"
												stopColor="#34A853"
											/>
											<stop
												offset="100%"
												stopColor="#4285F4"
											/>
										</linearGradient>
									</defs>

									<path
										fill="url(#gmailGradient)"
										d="M125.4 128C91.5 128 64 155.5 64 189.4C64 190.3 64 191.1 64.1 192L64 192L64 448C64 483.3 92.7 512 128 512L512 512C547.3 512 576 483.3 576 448L576 192L575.9 192C575.9 191.1 576 190.3 576 189.4C576 155.5 548.5 128 514.6 128L125.4 128zM528 256.3L528 448C528 456.8 520.8 464 512 464L128 464C119.2 464 112 456.8 112 448L112 256.3L266.8 373.7C298.2 397.6 341.7 397.6 373.2 373.7L528 256.3zM112 189.4C112 182 118 176 125.4 176L514.6 176C522 176 528 182 528 189.4C528 193.6 526 197.6 522.7 200.1L344.2 335.5C329.9 346.3 310.1 346.3 295.8 335.5L117.3 200.1C114 197.6 112 193.6 112 189.4z"
									/>
								</svg>
							</a>
						</div>
					</div>
				</div>

				{/* Bottom strip */}
				<div className="border-t border-white/10 pt-8 text-center">
					<p
						style={{ color: "rgba(201,169,110,0.4)" }}
						className="text-xs tracking-wide"
					>
						© 2025 Prolino. All rights reserved. · prolino.in
					</p>
				</div>
			</div>
		</footer>
	);
}
