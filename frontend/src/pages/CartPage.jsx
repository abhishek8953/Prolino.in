import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navigation from "../components/Navigation";
import {showModernToast} from "../utils/toast.js"

const fmtPrice = (p) => "₹" + Number(p).toLocaleString("en-IN");

export default function CartPage({ cart, onQtyChange, onRemove }) {
	const navigate = useNavigate();
	const [coupon, setCoupon] = useState("");
	const [couponMsg, setCouponMsg] = useState("");

	const subtotal = cart.reduce((s, i) => s + i.product.price * i.qty, 0);
	const savings = cart.reduce(
		(s, i) => s + (i.product.oldPrice - i.product.price) * i.qty,
		0,
	);
	const shipping = subtotal >= 299 ? 0 : 49;
	const total = subtotal + shipping;

	const applyCoupon = () => {
		if (coupon.trim().toUpperCase() === "PROLINO10")
			setCouponMsg("✓ Coupon applied! 10% off");
		else setCouponMsg("✗ Invalid coupon code.");
	};

	if (cart.length === 0)
		return (
			<section
				style={{ backgroundColor: "#fff" }}
				className="w-full px-4 py-24"
			>
				<div
					className="max-w-7xl mx-auto"
					style={{ textAlign: "center", padding: "50px 20px" }}
				>
					<div style={{ fontSize: 48, marginBottom: 12 }}>🛒</div>
					<p
						style={{
							fontWeight: 800,
							color: "#1b3d2a",
							fontSize: 16,
							marginBottom: 6,
						}}
					>
						Your cart is empty
					</p>
					<p
						style={{
							color: "#4a5c4a",
							fontSize: 13,
							marginBottom: 16,
						}}
					>
						Add some Prolino products to get started!
					</p>
					<button
						onClick={() => navigate("/")}
						style={{
							background: "#2d6a40",
							color: "#fff",
							border: "none",
							borderRadius: 8,
							padding: "10px 24px",
							fontSize: 13,
							fontWeight: 800,
							cursor: "pointer",
						}}
					>
						Browse Products
					</button>
				</div>
			</section>
		);

	return (
		<>
			<Navigation cart={cart} />
			<section
				style={{ backgroundColor: "#fff" }}
				className="w-full px-4 py-24"
			>
				<div className="max-w-7xl mx-auto">
					<h1
						style={{
							fontSize: 32,
							fontWeight: 900,
							color: "#1b3d2a",
							marginBottom: 24,
							textAlign: "center",
						}}
					>
						Shopping Cart
					</h1>

					<div
						style={{
							display: "grid",
							gridTemplateColumns: "1fr 1fr",
							gap: 24,
							alignItems: "start",
						}}
					>
						{/* Items */}
						<div>
							<div
								style={{
									display: "flex",
									flexDirection: "column",
									gap: 12,
								}}
							>
								{cart.map((item) => (
									<div
										key={item.key}
										style={{
											display: "flex",
											alignItems: "center",
											gap: 12,
											background: "#f6f9f6",
											borderRadius: 10,
											padding: "10px 12px",
											border: "1px solid rgba(45,106,64,0.15)",
										}}
									>
										<img
											src={item.product.image}
											alt={item.product.name}
											style={{
												width: 60,
												height: 60,
												objectFit: "cover",
												borderRadius: 8,
												flexShrink: 0,
											}}
										/>
										<div style={{ flex: 1, minWidth: 0 }}>
											<p
												style={{
													fontSize: 13,
													fontWeight: 800,
													color: "#1b3d2a",
													marginBottom: 2,
												}}
											>
												{item.product.name}
											</p>
											<p
												style={{
													fontSize: 11,
													color: "#4a5c4a",
													marginBottom: 4,
												}}
											>
												{item.flavor}
											</p>
											<p
												style={{
													fontSize: 13,
													fontWeight: 900,
													color: "#2d6a40",
												}}
											>
												{fmtPrice(
													item.product.price *
														item.qty,
												)}
											</p>
										</div>
										<div
											style={{
												display: "flex",
												flexDirection: "column",
												alignItems: "flex-end",
												gap: 8,
											}}
										>
											<div
												style={{
													display: "flex",
													alignItems: "center",
													border: "1px solid rgba(45,106,64,0.18)",
													borderRadius: 7,
													overflow: "hidden",
												}}
											>
												<button
													onClick={() =>
														onQtyChange(
															item.key,
															-1,
														)
													}
													style={{
														background:
															"rgba(45,106,64,0.07)",
														border: "none",
														width: 28,
														height: 28,
														fontSize: 15,
														fontWeight: 700,
														cursor: "pointer",
														color: "#1b3d2a",
													}}
												>
													−
												</button>
												<span
													style={{
														width: 28,
														textAlign: "center",
														fontSize: 13,
														fontWeight: 800,
														color: "#1b3d2a",
													}}
												>
													{item.qty}
												</span>
												<button
													onClick={() =>
														onQtyChange(item.key, 1)
													}
													style={{
														background:
															"rgba(45,106,64,0.07)",
														border: "none",
														width: 28,
														height: 28,
														fontSize: 15,
														fontWeight: 700,
														cursor: "pointer",
														color: "#1b3d2a",
													}}
												>
													+
												</button>
											</div>
											<button
												onClick={() =>
													onRemove(item.key)
												}
												style={{
													background: "none",
													border: "none",
													color: "#bbb",
													fontSize: 18,
													cursor: "pointer",
													lineHeight: 1,
												}}
											>
												✕
											</button>
										</div>
									</div>
								))}
							</div>
						</div>

						{/* Sidebar */}
						<div>
							{/* Coupon */}
							<div
								style={{
									display: "flex",
									gap: 8,
									marginBottom: 8,
								}}
							>
								<input
									value={coupon}
									onChange={(e) => setCoupon(e.target.value)}
									placeholder="Coupon code — try PROLINO10"
									style={{
										flex: 1,
										border: "1.5px solid rgba(45,106,64,0.18)",
										borderRadius: 8,
										padding: "8px 10px",
										fontSize: 12,
										fontWeight: 700,
										color: "#1b3d2a",
										outline: "none",
										background: "#fff",
									}}
								/>
								<button
									onClick={applyCoupon}
									style={{
										background: "rgba(45,106,64,0.07)",
										border: "1.5px solid rgba(45,106,64,0.18)",
										borderRadius: 8,
										padding: "8px 14px",
										fontSize: 12,
										fontWeight: 800,
										color: "#2d6a40",
										cursor: "pointer",
										whiteSpace: "nowrap",
									}}
								>
									Apply
								</button>
							</div>
							{couponMsg && (
								<p
									style={{
										fontSize: 12,
										color: couponMsg.startsWith("✓")
											? "#27ae60"
											: "#c0392b",
										marginBottom: 12,
										fontWeight: 700,
									}}
								>
									{couponMsg}
								</p>
							)}

							{/* Order Summary */}
							<div
								style={{
									background: "#f6f9f6",
									borderRadius: 16,
									padding: 16,
									border: "1px solid rgba(45,106,64,0.15)",
								}}
							>
								{[
									[
										`Subtotal (${cart.reduce((s, i) => s + i.qty, 0)} items)`,
										fmtPrice(subtotal),
										"#4a5c4a",
									],
									[
										"You save",
										`− ${fmtPrice(savings)}`,
										"#27ae60",
									],
									[
										"Shipping",
										shipping === 0
											? "FREE"
											: fmtPrice(shipping),
										shipping === 0 ? "#27ae60" : "#4a5c4a",
									],
								].map(([label, val, color]) => (
									<div
										key={label}
										style={{
											display: "flex",
											justifyContent: "space-between",
											fontSize: 13,
											color,
											marginBottom: 8,
										}}
									>
										<span>{label}</span>
										<span>{val}</span>
									</div>
								))}
								{shipping > 0 && (
									<p
										style={{
											fontSize: 11,
											color: "#4a5c4a",
											marginBottom: 6,
										}}
									>
										Add {fmtPrice(299 - subtotal)} more for
										free shipping
									</p>
								)}
								<div
									style={{
										display: "flex",
										justifyContent: "space-between",
										fontWeight: 900,
										fontSize: 16,
										color: "#1b3d2a",
										borderTop:
											"1.5px solid rgba(45,106,64,0.18)",
										paddingTop: 10,
										marginTop: 6,
									}}
								>
									<span>Total</span>
									<span>{fmtPrice(total)}</span>
								</div>

								<button
									// onClick={() => navigate("/checkout")}
									onClick={() =>
										showModernToast(
											"We're currently working to ship our modern checkout experience.",
										)
									}
									style={{
										width: "100%",
										background: "#1b3d2a",
										color: "#fff",
										border: "none",
										borderRadius: 10,
										padding: 14,
										fontSize: 15,
										fontWeight: 900,
										cursor: "pointer",
										marginTop: 14,
										letterSpacing: ".03em",
									}}
								>
									Proceed to Checkout →
								</button>
								{/* Trust badges */}
								<div
									style={{
										display: "flex",
										justifyContent: "center",
										gap: 16,
										flexWrap: "wrap",
										marginTop: 14,
									}}
								>
									{[
										"🔒 Secure Payment",
										"🚚 Fast Delivery",
										"↩ Easy Returns",
										"✓ FSSAI Certified",
									].map((t) => (
										<span
											key={t}
											style={{
												fontSize: 10,
												fontWeight: 700,
												color: "#4a5c4a",
											}}
										>
											{t}
										</span>
									))}
								</div>
							</div>

							<button
								onClick={() => navigate("/")}
								style={{
									marginTop: 16,
									width: "100%",
									background: "none",
									color: "#2d6a40",
									border: "1.5px solid rgba(45,106,64,0.18)",
									borderRadius: 8,
									padding: "10px 0",
									fontSize: 13,
									fontWeight: 800,
									cursor: "pointer",
								}}
							>
								Continue Shopping
							</button>
						</div>
					</div>
				</div>
			</section>
		</>
	);
}
