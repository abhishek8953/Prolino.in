export default function EmailCaptureSection({ rr, email, setEmail, submitted, handleSubmit }) {
	return (
		<section
			id="email"
			style={{ backgroundColor: "#fafaf7" }}
			className="w-full px-4 py-24"
		>
			<div className="max-w-2xl mx-auto">
				<div
					ref={rr(9)}
					className="pl-card-3d rounded-3xl p-8 sm:p-16 shadow-xl"
					style={{
						backgroundColor: "#fff",
						border: "2px solid rgba(45,106,64,0.1)",
					}}
				>
					<h2
						style={{ color: "#1b3d2a" }}
						className="text-3xl sm:text-4xl font-black text-center mb-3"
					>
						Ready to Fuel Your Hustle?
					</h2>
					<p
						style={{ color: "#4a5c4a" }}
						className="text-base sm:text-lg text-center leading-relaxed mb-10"
					>
						Join our exclusive list for early access to the
						Pro-Kit and special launch offers.
					</p>

					{!submitted ? (
						<div className="flex flex-col sm:flex-row gap-3">
							<input
								type="email"
								value={email}
								onChange={(e) => setEmail(e.target.value)}
								onKeyDown={(e) =>
									e.key === "Enter" && handleSubmit()
								}
								placeholder="your@email.com"
								className="pl-input flex-1 px-6 py-4 rounded-lg text-sm font-medium bg-gray-50 focus:bg-white transition"
								style={{
									border: "2px solid rgba(45,106,64,0.2)",
									outline: "none",
								}}
							/>
							<button
								onClick={handleSubmit}
								className="pl-btn-primary font-black px-8 py-4 rounded-lg text-sm whitespace-nowrap shadow-lg border-none cursor-pointer"
							>
								Get Notified
							</button>
						</div>
					) : (
						<div
							className="font-semibold text-sm py-4 px-6 rounded-lg text-center"
							style={{
								backgroundColor: "#e8f5e9",
								border: "2px solid #4caf50",
								color: "#1b5e20",
							}}
						>
							✓ You're on the list! Check your email for
							updates.
						</div>
					)}

					<p
						className="text-xs mt-4 text-center"
						style={{ color: "#999" }}
					>
						No spam, ever. Unsubscribe anytime.
					</p>
				</div>
			</div>
		</section>
	);
}
