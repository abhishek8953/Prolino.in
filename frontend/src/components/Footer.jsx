import { LOGO_B64 } from "../assets/logo";
import { scrollToSection } from "../utils/helpers";
import { FOOTER_LINKS } from "../constants/data";

export default function Footer() {
	return (
		<footer
			style={{ backgroundColor: "#1b3d2a" }}
			className="w-full py-16 px-4"
		>
			<div className="max-w-7xl mx-auto">
				<div className="grid md:grid-cols-4 gap-12 mb-12">
					{/* Brand */}
					<div>
						<div className="flex items-center mb-4">
							<img
								src={LOGO_B64}
								alt="Prolino"
								className="h-10 w-auto"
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
					</div>

					{/* Quick Links */}
					<div>
						<p
							style={{ color: "#c9a96e" }}
							className="text-xs font-black tracking-widest uppercase mb-4"
						>
							Quick Links
						</p>
						<ul className="space-y-2">
							{FOOTER_LINKS.map(([label, id]) => (
								<li key={id}>
									<button
										onClick={() => scrollToSection(id)}
										style={{
											color: "rgba(201,169,110,0.7)",
										}}
										className="text-sm hover:text-white transition bg-transparent border-none cursor-pointer"
									>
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
						<ul className="space-y-2">
							{["About Us", "Certifications", "Blog"].map(
								(item) => (
									<li
										key={item}
										style={{
											color: "rgba(201,169,110,0.7)",
										}}
										className="text-sm"
									>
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
							<a
								href="https://instagram.com/prolino.in"
								target="_blank"
								rel="noopener noreferrer"
								className="w-10 h-10 rounded-full flex items-center justify-center"
								style={{
									backgroundColor:
										"rgba(201,169,110,0.2)",
								}}
							>
								<svg
									className="w-5 h-5"
									style={{ color: "#c9a96e" }}
									fill="currentColor"
									viewBox="0 0 24 24"
								>
									<path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
								</svg>
							</a>
							<a
								href="mailto:prolinonutrients@gmail.com"
								className="w-10 h-10 rounded-full flex items-center justify-center"
								style={{
									backgroundColor:
										"rgba(201,169,110,0.2)",
								}}
							>
								<svg
									className="w-5 h-5"
									style={{ color: "#c9a96e" }}
									fill="none"
									stroke="currentColor"
									viewBox="0 0 24 24"
								>
									<path
										strokeLinecap="round"
										strokeLinejoin="round"
										strokeWidth={2}
										d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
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
						className="text-xs"
					>
						© 2025 Prolino. All rights reserved. · prolino.in
					</p>
				</div>
			</div>
		</footer>
	);
}
