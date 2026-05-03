import { useState } from "react";
import { LOGO_B64 } from "../assets/logo";
import img from "../assets/white_front.png";
import choco from "../assets/choco_front.png";

export default function LandingPage() {
	const [email, setEmail] = useState("");
	const [submitted, setSubmitted] = useState(false);
	const [activeProduct, setActiveProduct] = useState(0);
	const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

	const products = [
		{
			id: 1,
			name: "Thandai Flavour",
			image: img,
			price: "₹50",
			protein: "20g",
		},
		{
			id: 2,
			name: "Chocolate Flavour",
			image: choco,
			price: "₹50",
			protein: "20g",
		},
	];

	const handleSubmit = () => {
		if (email.includes("@")) {
			setSubmitted(true);
			setEmail("");
		}
	};

	const scrollToSection = (id) => {
		const element = document.getElementById(id);
		if (element) {
			element.scrollIntoView({ behavior: "smooth" });
		}
	};

	return (
		<div
			style={{ backgroundColor: "#f5f0e8" }}
			className="w-full flex flex-col"
		>
			
			{/* ── NAVIGATION ── */}

			<nav
				style={{ backgroundColor: "#fff" }}
				className="w-full sticky top-0 z-50 shadow-sm"
			>
				<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
					<div className="flex items-center -ml-4 sm:-ml-6 lg:-ml-8">
						<img
							src={LOGO_B64}
							alt="Prolino"
							className="h-50 w-auto"
						/>
					</div>
					{/* Desktop Navigation */}
					<div className="hidden md:flex items-center gap-6">
						<button
							onClick={() => scrollToSection("products")}
							style={{ color: "#1b3d2a" }}
							className="text-sm font-semibold hover:opacity-70 transition"
						>
							Products
						</button>
						<button
							onClick={() => scrollToSection("vision")}
							style={{ color: "#1b3d2a" }}
							className="text-sm font-semibold hover:opacity-70 transition"
						>
							Story
						</button>
						<button
							onClick={() => scrollToSection("email")}
							style={{
								backgroundColor: "#1b3d2a",
								color: "#f5f0e8",
							}}
							className="px-4 py-2 rounded-full text-xs font-bold hover:opacity-90 transition"
						>
							Join Us
						</button>
					</div>
					
					{/* Mobile Hamburger Menu */}
					<button
						onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
						className="md:hidden flex flex-col gap-1.5"
						style={{ color: "#1b3d2a" }}
					>
						<div className="w-6 h-0.5" style={{ backgroundColor: "#1b3d2a" }}></div>
						<div className="w-6 h-0.5" style={{ backgroundColor: "#1b3d2a" }}></div>
						<div className="w-6 h-0.5" style={{ backgroundColor: "#1b3d2a" }}></div>
					</button>
				</div>
				
				{/* Mobile Menu */}
				{mobileMenuOpen && (
					<div className="md:hidden" style={{ backgroundColor: "#f5f0e8" }}>
						<div className="px-4 py-4 space-y-3">
							<button
								onClick={() => {
									scrollToSection("products");
									setMobileMenuOpen(false);
								}}
								style={{ color: "#1b3d2a" }}
								className="block w-full text-left text-sm font-semibold hover:opacity-70 transition py-2"
							>
								Products
							</button>
							<button
								onClick={() => {
									scrollToSection("vision");
									setMobileMenuOpen(false);
								}}
								style={{ color: "#1b3d2a" }}
								className="block w-full text-left text-sm font-semibold hover:opacity-70 transition py-2"
							>
								Story
							</button>
							<button
								onClick={() => {
									scrollToSection("email");
									setMobileMenuOpen(false);
								}}
								style={{
									backgroundColor: "#1b3d2a",
									color: "#f5f0e8",
								}}
								className="block w-full px-4 py-2 rounded-lg text-xs font-bold hover:opacity-90 transition"
							>
								Join Us
							</button>
						</div>
					</div>
				)}
				
				{/* Top strip */}
				
			</nav>

			{/* ── HERO SECTION ── */}
			<section className="relative w-full min-h-screen flex items-center justify-center px-4 py-16 overflow-hidden">
				<div
					className="absolute inset-0 pointer-events-none"
					style={{
						backgroundImage:
							"radial-gradient(circle at 15% 25%, rgba(45,106,64,0.05) 0%, transparent 55%), radial-gradient(circle at 85% 75%, rgba(201,169,110,0.08) 0%, transparent 55%)",
					}}
				/>
				<div
					className="absolute top-20 right-0 w-96 h-96 rounded-full opacity-5 pointer-events-none"
					style={{ backgroundColor: "#2d6a40" }}
				/>
				<div
					className="absolute bottom-0 left-0 w-80 h-80 rounded-full opacity-5 pointer-events-none"
					style={{ backgroundColor: "#1b3d2a" }}
				/>

				<div className="relative z-10 max-w-7xl mx-auto w-full grid md:grid-cols-2 gap-12 items-center">
					{/* Left Content */}
					<div className="flex flex-col justify-center">
						<p
							style={{ color: "#2d6a40" }}
							className="text-sm font-bold tracking-widest uppercase mb-4"
						>
							Welcome to PROLINO
						</p>
						<h1
							style={{ color: "#1b3d2a" }}
							className="text-5xl md:text-6xl lg:text-7xl font-black leading-tight mb-6"
						>
							Fuel Your{" "}
							<span style={{ color: "#2d6a40" }}>Strength</span>
						</h1>
						<p
							style={{
								color: "#2d6a40",
								fontSize: "1.25rem",
								fontStyle: "italic",
							}}
							className="font-semibold mb-4"
						>
							"Aap apna dimaag lagao, body ka dhyan hum rakhenge."
						</p>
						<p
							style={{ color: "#4a5c4a" }}
							className="text-base mb-8 leading-relaxed max-w-md"
						>
							Premium plant-based nutrition for the modern
							high-performer. Clean ingredients. Zero bloat.
							Maximum focus.
						</p>
						<div className="flex flex-col sm:flex-row gap-4">
							<button
								onClick={() => scrollToSection("products")}
								style={{
									backgroundColor: "#1b3d2a",
									color: "#f5f0e8",
								}}
								className="px-8 py-4 rounded-lg font-black text-sm hover:opacity-90 hover:scale-105 transition-all shadow-lg"
							>
								Explore Products
							</button>
							<button
								onClick={() => scrollToSection("vision")}
								style={{
									border: "2px solid #1b3d2a",
									color: "#1b3d2a",
								}}
								className="px-8 py-4 rounded-lg font-black text-sm hover:bg-opacity-5 transition-all"
							>
								Learn More
							</button>
						</div>
					</div>

					{/* Right - Featured Product */}
					<div className="relative flex justify-center items-center">
					<div
						style={{
							backgroundColor: "#fff",
							border: "2px solid rgba(45,106,64,0.15)",
						}}
						className="relative w-full max-w-sm rounded-3xl p-8 shadow-2xl"
					>
						<div className="relative mb-6">
							<div className="rounded-2xl overflow-hidden bg-linear-to-br from-gray-100 to-gray-50">
								<img
									src={products[0].image}
									alt="Pro-Kit"
									className="w-full h-auto object-contain"
								/>
							</div>
						</div>
						<div className="text-center">
							<h3
								style={{ color: "#1b3d2a" }}
								className="text-2xl font-black mb-4"
							>
								{products[0].name}
							</h3>
							<div className="flex justify-center gap-6 mb-6">
								<div>
									<p
										style={{ color: "#4a5c4a" }}
										className="text-xs font-semibold mb-2"
									>
										Price
									</p>
									<p
										style={{ color: "#2d6a40" }}
										className="text-3xl font-black"
									>
										{products[0].price}
									</p>
								</div>
								<div>
									<p
										style={{ color: "#4a5c4a" }}
										className="text-xs font-semibold mb-2"
									>
										Protein
									</p>
									<p
										style={{ color: "#2d6a40" }}
										className="text-3xl font-black"
									>
										{products[0].protein}
									</p>
								</div>
							</div>
							<div
								style={{
									backgroundColor: "rgba(45,106,64,0.1)",
									border: "2px solid #2d6a40",
									color: "#1b3d2a",
								}}
								className="rounded-lg py-3 px-4 text-xs font-black uppercase tracking-widest"
							>
								100% Vegetarian · Clean · Lab Tested
							</div>
						</div>
					</div>
					</div>
				</div>
			</section>

			{/* ── PRODUCTS SHOWCASE ── */}
			<section
				id="products"
				style={{ backgroundColor: "#fff" }}
				className="w-full px-4 py-24"
			>
				<div className="max-w-7xl mx-auto">
					<div className="text-center mb-16">
						<p
							style={{ color: "#2d6a40" }}
							className="text-sm font-bold tracking-widest uppercase mb-4"
						>
							Our Collection
						</p>
						<h2
							style={{ color: "#1b3d2a" }}
							className="text-4xl md:text-5xl lg:text-6xl font-black mb-4"
						>
							The Pro-Kit Line
						</h2>
						<p
							style={{ color: "#4a5c4a" }}
							className="text-lg max-w-2xl mx-auto"
						>
							Carefully crafted nutrition solutions for every
							lifestyle. Pick your flavor, fuel your hustle.
						</p>
					</div>

					{/* Product Showcase */}
					<div className="flex justify-center">
						<div className="grid md:grid-cols-2 gap-8 mb-12 w-full max-w-2xl">
							{products.map((product, idx) => (
								<div
									key={idx}
									onClick={() => setActiveProduct(idx)}
									className="group cursor-pointer transition-all duration-300 transform hover:scale-105"
								>
								<div className="relative overflow-hidden rounded-2xl bg-linear-to-br from-gray-100 to-gray-50 aspect-square mb-6 shadow-lg">
									<img
										src={product.image}
										alt={product.name}
										className="w-full h-full object-fill group-hover:scale-110 transition-transform duration-500"
									/>
									<div
										className="absolute top-4 right-4 bg-white rounded-full px-4 py-2 shadow-lg"
										style={{ border: "2px solid #1b3d2a" }}
									>
										<p
											style={{ color: "#1b3d2a" }}
											className="text-xs font-black"
										>
											{product.protein}
										</p>
									</div>
								</div>
								<h3
									style={{ color: "#1b3d2a" }}
									className="text-xl font-black mb-2"
								>
									{product.name}
								</h3>
								<p
									style={{ color: "#2d6a40" }}
									className="text-2xl font-black"
								>
									{product.price}
								</p>
							</div>
						))}
						</div>
					</div>

					{/* Active Product Details */}
					<div
						style={{
							backgroundColor: "rgba(45,106,64,0.05)",
							border: "2px solid rgba(45,106,64,0.1)",
						}}
						className="rounded-3xl p-10 md:p-16"
					>
						<div className="grid md:grid-cols-2 gap-12 items-center">
							<div className="flex justify-center">
								<img
									src={products[activeProduct].image}
									alt={products[activeProduct].name}
									className="max-w-sm w-full h-auto drop-shadow-2xl"
								/>
							</div>
							<div>
								<span
									style={{ color: "#2d6a40" }}
									className="text-xs font-bold tracking-widest uppercase"
								>
									Featured
								</span>
								<h3
									style={{ color: "#1b3d2a" }}
									className="text-4xl font-black mb-6"
								>
									{products[activeProduct].name}
								</h3>
								<div className="grid grid-cols-2 gap-6 mb-8">
									<div>
										<p
											style={{ color: "#4a5c4a" }}
											className="text-sm font-semibold mb-2"
										>
											Protein Per Serving
										</p>
										<p
											style={{ color: "#1b3d2a" }}
											className="text-3xl font-black"
										>
											{products[activeProduct].protein}
										</p>
									</div>
									<div>
										<p
											style={{ color: "#4a5c4a" }}
											className="text-sm font-semibold mb-2"
										>
											Price
										</p>
										<p
											style={{ color: "#1b3d2a" }}
											className="text-3xl font-black"
										>
											{products[activeProduct].price}
										</p>
									</div>
								</div>
								<ul
									style={{ color: "#4a5c4a" }}
									className="space-y-3 mb-8"
								>
									<li className="flex items-center gap-3">
										<span
											style={{
												backgroundColor: "#2d6a40",
											}}
											className="w-2 h-2 rounded-full"
										/>
										100% Vegetarian & Clean Ingredients
									</li>
									<li className="flex items-center gap-3">
										<span
											style={{
												backgroundColor: "#2d6a40",
											}}
											className="w-2 h-2 rounded-full"
										/>
										Zero Bloat, Maximum Focus
									</li>
									<li className="flex items-center gap-3">
										<span
											style={{
												backgroundColor: "#2d6a40",
											}}
											className="w-2 h-2 rounded-full"
										/>
										NABL & FSSAI Certified
									</li>
									<li className="flex items-center gap-3">
										<span
											style={{
												backgroundColor: "#2d6a40",
											}}
											className="w-2 h-2 rounded-full"
										/>
										Ready in Less Than a Minute
									</li>
								</ul>
								<button
									onClick={() => scrollToSection("email")}
									style={{
										backgroundColor: "#1b3d2a",
										color: "#f5f0e8",
									}}
									className="px-8 py-4 rounded-lg font-black text-sm hover:opacity-90 transition-all shadow-lg"
								>
									Get Notified
								</button>
							</div>
						</div>
					</div>
				</div>
			</section>

			{/* ── VISION SECTION ── */}
			<section
				id="vision"
				style={{ backgroundColor: "#fafaf7" }}
				className="w-full px-4 py-24"
			>
				<div className="max-w-7xl mx-auto">
					<div className="text-center mb-16">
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
						{/* Problem */}
						<div
							className="rounded-2xl p-10"
							style={{
								backgroundColor: "#fff",
								border: "2px solid rgba(201,169,110,0.3)",
							}}
						>
							<div
								className="w-12 h-12 rounded-lg flex items-center justify-center mb-6"
								style={{ backgroundColor: "#ffebee" }}
							>
								<span
									style={{ color: "#c41c3b" }}
									className="text-2xl"
								>
									⚠️
								</span>
							</div>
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

						{/* Solution */}
						<div
							className="rounded-2xl p-10"
							style={{
								backgroundColor: "#fff",
								border: "2px solid rgba(45,106,64,0.3)",
							}}
						>
							<div
								className="w-12 h-12 rounded-lg flex items-center justify-center mb-6"
								style={{ backgroundColor: "#e8f5e9" }}
							>
								<span className="text-2xl">✓</span>
							</div>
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

			{/* ── FEATURES SECTION ── */}
			<section
				style={{ backgroundColor: "#f5f0e8" }}
				className="w-full px-4 py-24"
			>
				<div className="max-w-7xl mx-auto">
					<div className="text-center mb-16">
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
						{[
							{
								icon: "🔐",
								title: "Integrity-Backed",
								desc: "NABL & FSSAI certified with rigorous lab testing",
							},
							{
								icon: "🌿",
								title: "Gut-Friendly",
								desc: "Zero bloat, pure digestive comfort",
							},
							{
								icon: "⚡",
								title: "Performance",
								desc: "20g protein for just ₹50",
							},
							{
								icon: "🎯",
								title: "The Hustler's Choice",
								desc: "Built for the grind, not just the gym",
							},
						].map((feature, idx) => (
							<div
								key={idx}
								className="rounded-2xl p-8"
								style={{
									backgroundColor: "#fff",
									border: "2px solid rgba(45,106,64,0.1)",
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

			{/* ── CORE PROMISE ── */}
			<section
				style={{ backgroundColor: "#fafaf7" }}
				className="w-full px-4 py-24"
			>
				<div className="max-w-4xl mx-auto text-center">
					<span
						style={{ color: "#2d6a40" }}
						className="text-xs font-bold tracking-widest uppercase"
					>
						Our Promise
					</span>
					<h2
						style={{ color: "#1b3d2a" }}
						className="text-4xl md:text-5xl font-black mt-4 mb-6"
					>
						"Integrity in Every Serving"
					</h2>
					<p
						style={{ color: "#4a5c4a" }}
						className="text-lg leading-relaxed mb-8"
					>
						We promise a product that is as hardworking as you are.
						By combining pure, natural plant sources with scientific
						precision, we ensure that you never have to choose
						between your health and your performance.
					</p>
					<div className="flex justify-center gap-8 flex-wrap">
						<div>
							<p
								style={{ color: "#2d6a40" }}
								className="text-3xl font-black"
							>
								100%
							</p>
							<p
								style={{ color: "#4a5c4a" }}
								className="text-sm font-semibold"
							>
								Vegetarian
							</p>
						</div>
						<div>
							<p
								style={{ color: "#2d6a40" }}
								className="text-3xl font-black"
							>
								0g
							</p>
							<p
								style={{ color: "#4a5c4a" }}
								className="text-sm font-semibold"
							>
								Artificial Fillers
							</p>
						</div>
						<div>
							<p
								style={{ color: "#2d6a40" }}
								className="text-3xl font-black"
							>
								20g
							</p>
							<p
								style={{ color: "#4a5c4a" }}
								className="text-sm font-semibold"
							>
								Protein/Serving
							</p>
						</div>
					</div>
				</div>
			</section>

			{/* ── COMPETITIVE EDGE ── */}
			<section
				style={{ backgroundColor: "#f5f0e8" }}
				className="w-full px-4 py-24"
			>
				<div className="max-w-7xl mx-auto">
					<div className="text-center mb-16">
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
						{[
							{
								num: "1",
								title: "From Muscle to Mission",
								desc: "We believe that what you eat should be the foundation that supports your mental focus and professional drive.",
							},
							{
								num: "2",
								title: "Performance Without Penalty",
								desc: "High-density energy that leaves you feeling light and ready to work, not sluggish and tired.",
							},
							{
								num: "3",
								title: "Radical Transparency",
								desc: "Every batch is backed by verifiable data: NABL lab validation and FSSAI (Category 06) certification.",
							},
							{
								num: "4",
								title: "Built for the Grind",
								desc: "Whether library, field, or office—PROLINO bridges traditional integrity with modern scientific precision.",
							},
						].map((edge, idx) => (
							<div
								key={idx}
								className="flex gap-6 p-8 rounded-2xl"
								style={{
									backgroundColor: "#fff",
									border: "2px solid rgba(45,106,64,0.1)",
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

			{/* ── HOW IT WORKS ── */}
			<section
				style={{ backgroundColor: "#fff" }}
				className="w-full px-4 py-24"
			>
				<div className="max-w-7xl mx-auto">
					<div className="text-center mb-16">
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

					<div className="grid md:grid-cols-3 gap-8">
						{[
							{
								step: "1",
								title: "The Assembly",
								desc: "Empty the Oats & Seeds, Peanut Butter pouch, and Prolino Core pouch into a bowl or mug.",
							},
							{
								step: "2",
								title: "The Activation",
								desc: "Add boiling water or hot milk (150-200ml). Stir gently until everything is combined.",
							},
							{
								step: "3",
								title: "The Power Pause",
								desc: "Cover and wait 2-4 minutes. This activates the fibers and seeds. Stir and fuel your hustle.",
							},
						].map((item, idx) => (
							<div key={idx} className="relative">
								<div
									style={{
										backgroundColor: "rgba(45,106,64,0.05)",
										border: "2px solid rgba(45,106,64,0.1)",
									}}
									className="rounded-2xl p-10 h-full"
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
								{idx < 2 && (
									<div className="hidden md:block absolute top-1/2 -right-4 transform -translate-y-1/2">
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

			{/* ── EMAIL CAPTURE SECTION ── */}
			<section
				id="email"
				style={{ backgroundColor: "#fafaf7" }}
				className="w-full px-4 py-24"
			>
				<div className="max-w-2xl mx-auto">
					<div
						style={{
							backgroundColor: "#fff",
							border: "2px solid rgba(45,106,64,0.1)",
						}}
						className="rounded-3xl p-8 sm:p-16 shadow-xl"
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

						{/* Email capture */}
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
									style={{
										border: "2px solid rgba(45,106,64,0.2)",
									}}
									className="flex-1 px-6 py-4 rounded-lg outline-none text-sm font-medium bg-gray-50 focus:bg-white transition"
								/>
								<button
									onClick={handleSubmit}
									style={{
										backgroundColor: "#1b3d2a",
										color: "#f5f0e8",
									}}
									className="font-black px-8 py-4 rounded-lg text-sm whitespace-nowrap hover:opacity-90 hover:scale-105 transition-all shadow-lg"
								>
									Get Notified
								</button>
							</div>
						) : (
							<div
								style={{
									backgroundColor: "#e8f5e9",
									border: "2px solid #4caf50",
								}}
								className="font-semibold text-sm py-4 px-6 rounded-lg text-center"
								style={{ color: "#1b5e20" }}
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

			{/* ── FOOTER ── */}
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
								style={{ color: "rgba(201,169,110,0.6)" }}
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
								<li>
									<button
										onClick={() =>
											scrollToSection("products")
										}
										style={{
											color: "rgba(201,169,110,0.7)",
										}}
										className="text-sm hover:text-white transition"
									>
										Products
									</button>
								</li>
								<li>
									<button
										onClick={() =>
											scrollToSection("vision")
										}
										style={{
											color: "rgba(201,169,110,0.7)",
										}}
										className="text-sm hover:text-white transition"
									>
										Our Story
									</button>
								</li>
								<li>
									<button
										onClick={() => scrollToSection("email")}
										style={{
											color: "rgba(201,169,110,0.7)",
										}}
										className="text-sm hover:text-white transition"
									>
										Get Notified
									</button>
								</li>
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
								<li
									style={{ color: "rgba(201,169,110,0.7)" }}
									className="text-sm"
								>
									About Us
								</li>
								<li
									style={{ color: "rgba(201,169,110,0.7)" }}
									className="text-sm"
								>
									Certifications
								</li>
								<li
									style={{ color: "rgba(201,169,110,0.7)" }}
									className="text-sm"
								>
									Blog
								</li>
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

					{/* Bottom */}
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
		</div>
	);
}
