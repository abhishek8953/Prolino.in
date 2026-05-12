import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { LOGO_B64 } from "../assets/logo";
import { scrollToSection } from "../utils/helpers";

export default function Navigation({ cart = [] }) {
	const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
	const navigate = useNavigate();
	const cartCount = cart.reduce((s, i) => s + i.qty, 0);

	return (
		<nav
			style={{ backgroundColor: "#fff" }}
			className="w-full sticky top-0 z-50 shadow-sm"
		>
			<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
				<div className="flex items-center -ml-4 sm:-ml-6 lg:-ml-8 cursor-pointer" onClick={() => navigate("/")}>
					<img
						src={LOGO_B64}
						alt="Prolino"
						className="h-50 w-auto"
					/>
				</div>

				{/* Desktop links */}
				<div className="hidden md:flex items-center gap-6">
					<button
						onClick={() => scrollToSection("products")}
						style={{ color: "#1b3d2a" }}
						className="pl-nav-link text-sm font-semibold transition bg-transparent border-none cursor-pointer"
					>
						Products
					</button>
					<button
						onClick={() => scrollToSection("vision")}
						style={{ color: "#1b3d2a" }}
						className="pl-nav-link text-sm font-semibold transition bg-transparent border-none cursor-pointer"
					>
						Story
					</button>
					<button
						onClick={() => scrollToSection("email")}
						className="pl-btn-primary px-4 py-2 rounded-full text-xs font-bold border-none cursor-pointer"
					>
						Join Us
					</button>

					{/* Cart Icon */}
					<button
						onClick={() => navigate("/cart")}
						style={{
							position: "relative",
							background: "none",
							border: "none",
							cursor: "pointer",
							fontSize: 20,
							color: "#1b3d2a",
						}}
						title="Shopping Cart"
					>
						🛒
						{cartCount > 0 && (
							<span
								style={{
									position: "absolute",
									top: -6,
									right: -8,
									background: "#c0392b",
									color: "#fff",
									fontSize: 10,
									fontWeight: 900,
									borderRadius: "50%",
									width: 18,
									height: 18,
									display: "flex",
									alignItems: "center",
									justifyContent: "center",
								}}
							>
								{cartCount}
							</span>
						)}
					</button>
				</div>

				{/* Mobile hamburger + cart */}
				<div className="md:hidden flex items-center gap-3">
					{/* Mobile Cart Icon */}
					<button
						onClick={() => navigate("/cart")}
						style={{
							position: "relative",
							background: "none",
							border: "none",
							cursor: "pointer",
							fontSize: 18,
							color: "#1b3d2a",
						}}
						title="Shopping Cart"
					>
						🛒
						{cartCount > 0 && (
							<span
								style={{
									position: "absolute",
									top: -6,
									right: -8,
									background: "#c0392b",
									color: "#fff",
									fontSize: 9,
									fontWeight: 900,
									borderRadius: "50%",
									width: 16,
									height: 16,
									display: "flex",
									alignItems: "center",
									justifyContent: "center",
								}}
							>
								{cartCount}
							</span>
						)}
					</button>

					<button
						onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
						className="flex flex-col gap-1.5 bg-transparent border-none cursor-pointer p-1"
					>
						<div
							className="w-6 h-0.5"
							style={{ backgroundColor: "#1b3d2a" }}
						/>
						<div
							className="w-6 h-0.5"
							style={{ backgroundColor: "#1b3d2a" }}
						/>
						<div
							className="w-6 h-0.5"
							style={{ backgroundColor: "#1b3d2a" }}
						/>
					</button>
				</div>
			</div>

			{/* Mobile dropdown */}
			{mobileMenuOpen && (
				<div
					className="md:hidden"
					style={{ backgroundColor: "#f5f0e8" }}
				>
					<div className="px-4 py-4 space-y-3">
						<button
							onClick={() => {
								scrollToSection("products");
								setMobileMenuOpen(false);
							}}
							style={{ color: "#1b3d2a" }}
							className="block w-full text-left text-sm font-semibold hover:opacity-70 transition py-2 bg-transparent border-none cursor-pointer"
						>
							Products
						</button>
						<button
							onClick={() => {
								scrollToSection("vision");
								setMobileMenuOpen(false);
							}}
							style={{ color: "#1b3d2a" }}
							className="block w-full text-left text-sm font-semibold hover:opacity-70 transition py-2 bg-transparent border-none cursor-pointer"
						>
							Story
						</button>
						<button
							onClick={() => {
								scrollToSection("email");
								setMobileMenuOpen(false);
							}}
							className="pl-btn-primary block w-full px-4 py-2 rounded-lg text-xs font-bold border-none cursor-pointer"
						>
							Join Us
						</button>
					</div>
				</div>
			)}
		</nav>
	);
}
