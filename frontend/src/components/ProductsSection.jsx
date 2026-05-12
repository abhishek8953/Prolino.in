import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { PRODUCTS } from "../constants/data";

/* ─────────────────────────────────────────────
   Helpers
───────────────────────────────────────────── */
const fmtPrice = (p) => "₹" + Number(p).toLocaleString("en-IN");

const Stars = ({ rating }) => {
	const full = Math.floor(rating);
	const half = rating % 1 >= 0.5;
	return (
		<span style={{ color: "#e6a817" }}>
			{"★".repeat(full)}
			{half ? "½" : ""}
			{"☆".repeat(5 - full - (half ? 1 : 0))}
		</span>
	);
};

/* ─────────────────────────────────────────────
   Product Card
───────────────────────────────────────────── */
function ProductCard({ product, onQuickAdd, onViewDetail }) {
	return (
		<div
			onClick={() => onViewDetail(product)}
			className="cursor-pointer"
			style={{
				background: "#fff",
				border: "1.5px solid rgba(45,106,64,0.18)",
				borderRadius: 16,
				overflow: "hidden",
				transition: "box-shadow .18s, border-color .18s",
				position: "relative",
			}}
			onMouseEnter={(e) => {
				e.currentTarget.style.borderColor = "#2d6a40";
				e.currentTarget.style.boxShadow = "0 4px 18px rgba(27,61,42,0.10)";
			}}
			onMouseLeave={(e) => {
				e.currentTarget.style.borderColor = "rgba(45,106,64,0.18)";
				e.currentTarget.style.boxShadow = "none";
			}}
		>
			{/* Badge */}
			<span
				style={{
					position: "absolute",
					top: 10,
					right: 10,
					background: product.tag === "Sale" ? "#c0392b" : "#1b3d2a",
					color: "#fff",
					fontSize: 10,
					fontWeight: 800,
					padding: "4px 10px",
					borderRadius: 30,
					letterSpacing: ".06em",
					zIndex: 1,
				}}
			>
				{product.tag}
			</span>

			{/* Image */}
			<img
				src={product.image}
				alt={product.name}
				style={{
					width: "100%",
					aspectRatio: "1",
					objectFit: "cover",
					display: "block",
					background: "#f6f9f6",
				}}
			/>

			{/* Body */}
			<div style={{ padding: "14px 14px 16px" }}>
				<p
					style={{
						fontSize: 10,
						fontWeight: 800,
						color: "#2d6a40",
						textTransform: "uppercase",
						letterSpacing: ".08em",
						marginBottom: 4,
					}}
				>
					{product.protein}
				</p>
				<h3
					style={{
						fontSize: 15,
						fontWeight: 800,
						color: "#1b3d2a",
						marginBottom: 4,
						lineHeight: 1.2,
					}}
				>
					{product.name}
				</h3>
				<p
					style={{
						fontSize: 12,
						color: "#4a5c4a",
						lineHeight: 1.5,
						marginBottom: 10,
					}}
				>
					{product.desc.substring(0, 72)}...
				</p>

				{/* Stars */}
				<div style={{ fontSize: 12, marginBottom: 6 }}>
					<Stars rating={product.rating} />{" "}
					<span style={{ color: "#4a5c4a", fontSize: 10 }}>
						({product.reviews})
					</span>
				</div>

				{/* Macros */}
				<div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 10 }}>
					{[
						`Cal: ${product.calories}`,
						`Carbs: ${product.carbs}`,
						`Fat: ${product.fat}`,
					].map((m) => (
						<span
							key={m}
							style={{
								fontSize: 10,
								fontWeight: 700,
								color: "#2d6a40",
								background: "rgba(45,106,64,0.07)",
								borderRadius: 6,
								padding: "3px 7px",
							}}
						>
							{m}
						</span>
					))}
				</div>

				{/* Price + Add */}
				<div
					style={{
						display: "flex",
						alignItems: "center",
						justifyContent: "space-between",
						gap: 8,
					}}
				>
					<div>
						<span style={{ fontSize: 18, fontWeight: 900, color: "#1b3d2a" }}>
							{fmtPrice(product.price)}
						</span>
						<span
							style={{
								fontSize: 12,
								color: "#999",
								textDecoration: "line-through",
								marginLeft: 4,
							}}
						>
							{fmtPrice(product.oldPrice)}
						</span>
					</div>
					<button
						onClick={(e) => {
							e.stopPropagation();
							onQuickAdd(product);
						}}
						style={{
							background: "#2d6a40",
							color: "#fff",
							border: "none",
							borderRadius: 8,
							padding: "8px 14px",
							fontSize: 12,
							fontWeight: 800,
							cursor: "pointer",
							whiteSpace: "nowrap",
						}}
					>
						+ Add
					</button>
				</div>

				{/* View Details */}
				<button
					onClick={(e) => {
						e.stopPropagation();
						onViewDetail(product);
					}}
					style={{
						width: "100%",
						background: "none",
						border: "1.5px solid rgba(45,106,64,0.18)",
						color: "#2d6a40",
						fontSize: 12,
						fontWeight: 700,
						borderRadius: 8,
						padding: "7px 0",
						marginTop: 8,
						cursor: "pointer",
					}}
				>
					View Details
				</button>
			</div>
		</div>
	);
}

/* ─────────────────────────────────────────────
   Main Section
───────────────────────────────────────────── */
export default function ProductsSection({ rr, onAddToCart }) {
	const navigate = useNavigate();
	const [toast, setToast] = useState({ visible: false, message: "" });

	const quickAdd = (product) => {
		onAddToCart(product, product.flavors[0], 1);
		showToast("Added to cart!");
	};

	const showToast = (message) => {
		setToast({ visible: true, message });
		setTimeout(() => setToast({ visible: false, message: "" }), 2200);
	};

	return (
		<section
			id="products"
			style={{ backgroundColor: "#fff" }}
			className="w-full px-4 py-24"
		>
			<div className="max-w-7xl mx-auto">
				{/* Section header */}
				<div ref={rr(0)} className="text-center mb-16">
					<p style={{ color: "#2d6a40" }} className="text-sm font-bold tracking-widest uppercase mb-4">
						Our Collection
					</p>
					<h2 style={{ color: "#1b3d2a" }} className="text-4xl md:text-5xl lg:text-6xl font-black mb-4">
						The Pro-Kit Line
					</h2>
					<p style={{ color: "#4a5c4a" }} className="text-lg max-w-2xl mx-auto">
						Carefully crafted nutrition solutions for every lifestyle. Pick your flavor, fuel your hustle.
					</p>
				</div>

				{/* Products Grid */}
				<div
					style={{
						display: "grid",
						gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))",
						gap: 18,
						padding: "22px 0 8px",
					}}
				>
					{PRODUCTS.map((product, idx) => (
						<div key={idx} ref={rr(10 + idx)}>
							<ProductCard
								product={product}
								onViewDetail={(p) => navigate(`/product/${p.id}`)}
								onQuickAdd={quickAdd}
							/>
						</div>
					))}
				</div>
			</div>

			{/* Toast */}
			<div
				style={{
					position: "fixed",
					bottom: 24,
					right: 24,
					background: "#1b3d2a",
					color: "#fff",
					padding: "12px 20px",
					borderRadius: 10,
					fontSize: 13,
					fontWeight: 700,
					zIndex: 9999,
					opacity: toast.visible ? 1 : 0,
					transition: "opacity .3s",
					pointerEvents: "none",
				}}
			>
				{toast.message}
			</div>
		</section>
	);
}