import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { PRODUCTS } from "../constants/data";
import Navigation from "../components/Navigation";

const fmtPrice = (p) => "₹" + Number(p).toLocaleString("en-IN");

const saveDisc = (price, old) =>
	Math.round((1 - price / old) * 100) + "% OFF";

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

export default function ProductDetail({ onAddToCart, cart = [] }) {
	const { id } = useParams();
	const navigate = useNavigate();
	const product = PRODUCTS.find((p) => p.id === parseInt(id));

	const [flavor, setFlavor] = useState(product?.flavors[0] || "");
	const [qty, setQty] = useState(1);
	const [tab, setTab] = useState("overview");
	const [toast, setToast] = useState({ visible: false, message: "" });

	if (!product)
		return (
			<div style={{ textAlign: "center", padding: "50px 20px" }}>
				<p style={{ fontSize: 18, color: "#1b3d2a", fontWeight: 800 }}>Product not found</p>
			</div>
		);

	const tabStyle = (t) => ({
		background: "none",
		border: "none",
		borderBottom: tab === t ? "2.5px solid #2d6a40" : "2.5px solid transparent",
		padding: "9px 14px",
		fontSize: 12,
		fontWeight: 700,
		color: tab === t ? "#1b3d2a" : "#4a5c4a",
		cursor: "pointer",
	});

	const handleAddToCart = () => {
		onAddToCart(product, flavor, qty);
		showToast("Added to cart!");
	};

	const handleBuyNow = () => {
		onAddToCart(product, flavor, qty);
		showToast("Added to cart! Redirecting...");
		setTimeout(() => navigate("/cart"), 1500);
	};

	const showToast = (message) => {
		setToast({ visible: true, message });
		setTimeout(() => setToast({ visible: false, message: "" }), 2200);
	};

	return (
		<>
			<Navigation cart={cart} />
			<section style={{ backgroundColor: "#fff" }} className="w-full px-4 py-24">
			<div className="max-w-7xl mx-auto">
				{/* Back */}
				<button
					onClick={() => navigate("/")}
					style={{
						background: "none",
						border: "none",
						color: "#2d6a40",
						fontWeight: 800,
						fontSize: 13,
						cursor: "pointer",
						marginBottom: 16,
						display: "flex",
						alignItems: "center",
						gap: 5,
						padding: 0,
					}}
				>
					← Back to Products
				</button>

				{/* Layout */}
				<div
					style={{
						display: "grid",
						gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
						gap: 24,
						alignItems: "start",
					}}
				>
					{/* Image */}
					<div
						style={{
							borderRadius: 16,
							overflow: "hidden",
							border: "1.5px solid rgba(45,106,64,0.18)",
							background: "#f6f9f6",
						}}
					>
						<img
							src={product.image}
							alt={product.name}
							style={{ width: "100%", aspectRatio: "1", objectFit: "cover", display: "block" }}
						/>
					</div>

					{/* Info */}
					<div>
						<p
							style={{
								fontSize: 10,
								fontWeight: 800,
								color: "#2d6a40",
								textTransform: "uppercase",
								letterSpacing: ".08em",
								marginBottom: 6,
							}}
						>
							{product.tag} · {product.protein}
						</p>
						<h2
							style={{
								fontSize: 26,
								fontWeight: 900,
								color: "#1b3d2a",
								marginBottom: 6,
								lineHeight: 1.15,
							}}
						>
							{product.name}
						</h2>

						{/* Stars */}
						<div style={{ fontSize: 14, marginBottom: 8 }}>
							<Stars rating={product.rating} />{" "}
							<span style={{ fontSize: 12, color: "#4a5c4a" }}>
								{product.rating} · {product.reviews} reviews
							</span>
						</div>

						<p style={{ fontSize: 13, color: "#4a5c4a", lineHeight: 1.6, marginBottom: 14 }}>
							{product.desc}
						</p>

						{/* Macros */}
						<div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginBottom: 16 }}>
							{[
								["Cal", product.calories + " kcal"],
								["Carbs", product.carbs],
								["Fat", product.fat],
								["Protein", product.protein],
							].map(([label, val]) => (
								<div
									key={label}
									style={{
										textAlign: "center",
										background: "rgba(45,106,64,0.07)",
										border: "1px solid rgba(45,106,64,0.18)",
										borderRadius: 10,
										padding: "8px 14px",
									}}
								>
									<div style={{ fontSize: 15, fontWeight: 900, color: "#1b3d2a" }}>{val}</div>
									<div style={{ fontSize: 10, color: "#4a5c4a", fontWeight: 700, textTransform: "uppercase" }}>
										{label}
									</div>
								</div>
							))}
						</div>

						{/* Price */}
						<div style={{ display: "flex", alignItems: "baseline", gap: 10, marginBottom: 12 }}>
							<span style={{ fontSize: 28, fontWeight: 900, color: "#1b3d2a" }}>
								{fmtPrice(product.price)}
							</span>
							<span style={{ fontSize: 16, color: "#aaa", textDecoration: "line-through" }}>
								{fmtPrice(product.oldPrice)}
							</span>
							<span
								style={{
									fontSize: 12,
									fontWeight: 800,
									color: "#c0392b",
									background: "#fdecea",
									borderRadius: 6,
									padding: "2px 8px",
								}}
							>
								{saveDisc(product.price, product.oldPrice)}
							</span>
						</div>

						{/* Flavor selector */}
						<div style={{ marginBottom: 14 }}>
							<p style={{ fontSize: 12, fontWeight: 700, color: "#4a5c4a", marginBottom: 6 }}>
								Variant: <strong style={{ color: "#1b3d2a" }}>{flavor}</strong>
							</p>
							<div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
								{product.flavors.map((f) => (
									<button
										key={f}
										onClick={() => setFlavor(f)}
										style={{
											border: `1.5px solid ${f === flavor ? "#1b3d2a" : "rgba(45,106,64,0.18)"}`,
											borderRadius: 8,
											padding: "5px 12px",
											fontSize: 12,
											fontWeight: 700,
											color: f === flavor ? "#fff" : "#1b3d2a",
											background: f === flavor ? "#1b3d2a" : "#fff",
											cursor: "pointer",
											transition: "all .14s",
										}}
									>
										{f}
									</button>
								))}
							</div>
						</div>

						{/* Qty */}
						<div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
							<span style={{ fontSize: 12, fontWeight: 700, color: "#4a5c4a" }}>Quantity:</span>
							<div
								style={{
									display: "flex",
									alignItems: "center",
									border: "1.5px solid rgba(45,106,64,0.18)",
									borderRadius: 9,
									overflow: "hidden",
								}}
							>
								<button
									onClick={() => setQty((q) => Math.max(1, q - 1))}
									style={{
										background: "rgba(45,106,64,0.07)",
										border: "none",
										width: 34,
										height: 34,
										fontSize: 17,
										fontWeight: 700,
										cursor: "pointer",
										color: "#1b3d2a",
									}}
								>
									−
								</button>
								<span
									style={{
										width: 36,
										textAlign: "center",
										fontSize: 14,
										fontWeight: 800,
										color: "#1b3d2a",
									}}
								>
									{qty}
								</span>
								<button
									onClick={() => setQty((q) => q + 1)}
									style={{
										background: "rgba(45,106,64,0.07)",
										border: "none",
										width: 34,
										height: 34,
										fontSize: 17,
										fontWeight: 700,
										cursor: "pointer",
										color: "#1b3d2a",
									}}
								>
									+
								</button>
							</div>
							<span style={{ fontSize: 13, fontWeight: 700, color: "#4a5c4a" }}>
								= {fmtPrice(product.price * qty)}
							</span>
						</div>

						{/* Features */}
						<ul style={{ listStyle: "none", marginBottom: 16, padding: 0 }}>
							{product.features.map((f) => (
								<li
									key={f}
									style={{
										display: "flex",
										alignItems: "center",
										gap: 8,
										fontSize: 12,
										color: "#4a5c4a",
										padding: "4px 0",
									}}
								>
									<span
										style={{
											width: 7,
											height: 7,
											borderRadius: "50%",
											background: "#2d6a40",
											display: "inline-block",
											flexShrink: 0,
										}}
									/>
									{f}
								</li>
							))}
						</ul>

						{/* Action Buttons */}
						<div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
							<button
								onClick={handleAddToCart}
								style={{
									flex: 1,
									background: "none",
									color: "#1b3d2a",
									border: "2px solid #1b3d2a",
									borderRadius: 10,
									padding: "13px 10px",
									fontSize: 14,
									fontWeight: 900,
									cursor: "pointer",
									minWidth: 120,
								}}
							>
								Add to Cart
							</button>
							<button
								onClick={handleBuyNow}
								style={{
									flex: 1,
									background: "#1b3d2a",
									color: "#fff",
									border: "none",
									borderRadius: 10,
									padding: "13px 10px",
									fontSize: 14,
									fontWeight: 900,
									cursor: "pointer",
									minWidth: 120,
								}}
							>
								Buy Now
							</button>
						</div>
					</div>
				</div>

				{/* Detail Tabs */}
				<div
					style={{
						display: "flex",
						borderBottom: "1.5px solid rgba(45,106,64,0.18)",
						margin: "24px 0 14px",
					}}
				>
					{["overview", "nutrition", "reviews"].map((t) => (
						<button key={t} style={tabStyle(t)} onClick={() => setTab(t)}>
							{t.charAt(0).toUpperCase() + t.slice(1)}
						</button>
					))}
				</div>

				{tab === "overview" && (
					<div style={{ fontSize: 12, color: "#4a5c4a", lineHeight: 1.7 }}>
						{product.features.map((f) => (
							<div key={f} style={{ padding: "5px 0", display: "flex", alignItems: "center", gap: 8 }}>
								<span
									style={{
										width: 7,
										height: 7,
										borderRadius: "50%",
										background: "#2d6a40",
										display: "inline-block",
										flexShrink: 0,
									}}
								/>
								{f}
							</div>
						))}
					</div>
				)}

				{tab === "nutrition" && (
					<table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12 }}>
						<tbody>
							{product.nutrition.map(([label, val]) => (
								<tr key={label} style={{ borderBottom: "1px solid rgba(45,106,64,0.12)" }}>
									<td style={{ padding: "6px 2px", color: "#4a5c4a" }}>{label}</td>
									<td style={{ padding: "6px 2px", textAlign: "right", fontWeight: 700, color: "#1b3d2a" }}>
										{val}
									</td>
								</tr>
							))}
						</tbody>
					</table>
				)}

				{tab === "reviews" && (
					<div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
						{product.reviewList.map((r) => (
							<div key={r.name} style={{ background: "#f6f9f6", borderRadius: 10, padding: "10px 12px" }}>
								<div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
									<span style={{ fontSize: 12, fontWeight: 700, color: "#1b3d2a" }}>{r.name}</span>
									<span style={{ fontSize: 11, color: "#e6a817" }}>{"★".repeat(r.stars)}</span>
								</div>
								<p style={{ fontSize: 12, color: "#4a5c4a", margin: 0 }}>{r.text}</p>
							</div>
						))}
					</div>
				)}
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
		</>
	);
}
