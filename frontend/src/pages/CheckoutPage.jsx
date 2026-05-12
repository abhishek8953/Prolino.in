import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navigation from "../components/Navigation";

const fmtPrice = (p) => "₹" + Number(p).toLocaleString("en-IN");

export default function CheckoutPage({ cart, onClearCart }) {
	const navigate = useNavigate();
	const [formData, setFormData] = useState({
		name: "",
		email: "",
		phone: "",
		address: "",
		city: "",
		state: "",
		pincode: "",
	});
	const [loading, setLoading] = useState(false);
	const [success, setSuccess] = useState(false);

	const subtotal = cart.reduce((s, i) => s + i.product.price * i.qty, 0);
	const shipping = subtotal >= 299 ? 0 : 49;
	const total = subtotal + shipping;

	const handleChange = (e) => {
		const { name, value } = e.target;
		setFormData((prev) => ({ ...prev, [name]: value }));
	};

	const handleSubmit = (e) => {
		e.preventDefault();
		if (
			!formData.name ||
			!formData.email ||
			!formData.phone ||
			!formData.address ||
			!formData.city ||
			!formData.state ||
			!formData.pincode
		) {
			alert("Please fill all fields");
			return;
		}

		setLoading(true);
		// Simulate API call
		setTimeout(() => {
			setLoading(false);
			setSuccess(true);
			onClearCart();
			setTimeout(() => {
				navigate("/");
			}, 2500);
		}, 1500);
	};

	if (success) {
		return (
			<section style={{ backgroundColor: "#fff" }} className="w-full px-4 py-24">
				<div className="max-w-2xl mx-auto" style={{ textAlign: "center", padding: "50px 20px" }}>
					<div style={{ fontSize: 64, marginBottom: 16 }}>✓</div>
					<h1 style={{ fontSize: 28, fontWeight: 900, color: "#1b3d2a", marginBottom: 8 }}>Order Confirmed!</h1>
					<p style={{ color: "#4a5c4a", fontSize: 14, lineHeight: 1.6, marginBottom: 20 }}>
						Thank you for your order, {formData.name}! We've sent a confirmation email to <strong>{formData.email}</strong>.
						<br />
						Your order will be delivered to {formData.address}, {formData.city} within 3-5 business days.
					</p>
					<div
						style={{
							background: "#f6f9f6",
							borderRadius: 10,
							padding: "16px",
							marginBottom: 20,
							border: "1px solid rgba(45,106,64,0.15)",
						}}
					>
						<p style={{ fontSize: 12, color: "#4a5c4a", marginBottom: 6 }}>Order Total</p>
						<p style={{ fontSize: 28, fontWeight: 900, color: "#1b3d2a" }}>{fmtPrice(total)}</p>
					</div>
					<p style={{ fontSize: 12, color: "#999", marginBottom: 16 }}>
						Redirecting you home in a moment...
					</p>
				</div>
			</section>
		);
	}

	return (
		<>
			<Navigation cart={cart} />
			<section style={{ backgroundColor: "#fff" }} className="w-full px-4 py-24">
			<div className="max-w-4xl mx-auto">
				<h1 style={{ fontSize: 32, fontWeight: 900, color: "#1b3d2a", marginBottom: 24, textAlign: "center" }}>
					Checkout
				</h1>

				<div
					style={{
						display: "grid",
						gridTemplateColumns: "1fr 1fr",
						gap: 24,
						alignItems: "start",
					}}
				>
					{/* Form */}
					<form onSubmit={handleSubmit}>
						<h2 style={{ fontSize: 16, fontWeight: 800, color: "#1b3d2a", marginBottom: 12 }}>Shipping Address</h2>

						<div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
							<input
								type="text"
								name="name"
								placeholder="Full Name"
								value={formData.name}
								onChange={handleChange}
								style={{
									border: "1.5px solid rgba(45,106,64,0.18)",
									borderRadius: 8,
									padding: "10px 12px",
									fontSize: 13,
									fontWeight: 700,
									color: "#1b3d2a",
									outline: "none",
									background: "#fff",
									fontFamily: "inherit",
								}}
								required
							/>

							<input
								type="email"
								name="email"
								placeholder="Email Address"
								value={formData.email}
								onChange={handleChange}
								style={{
									border: "1.5px solid rgba(45,106,64,0.18)",
									borderRadius: 8,
									padding: "10px 12px",
									fontSize: 13,
									fontWeight: 700,
									color: "#1b3d2a",
									outline: "none",
									background: "#fff",
									fontFamily: "inherit",
								}}
								required
							/>

							<input
								type="tel"
								name="phone"
								placeholder="Phone Number"
								value={formData.phone}
								onChange={handleChange}
								style={{
									border: "1.5px solid rgba(45,106,64,0.18)",
									borderRadius: 8,
									padding: "10px 12px",
									fontSize: 13,
									fontWeight: 700,
									color: "#1b3d2a",
									outline: "none",
									background: "#fff",
									fontFamily: "inherit",
								}}
								required
							/>

							<textarea
								name="address"
								placeholder="Street Address"
								value={formData.address}
								onChange={handleChange}
								style={{
									border: "1.5px solid rgba(45,106,64,0.18)",
									borderRadius: 8,
									padding: "10px 12px",
									fontSize: 13,
									fontWeight: 700,
									color: "#1b3d2a",
									outline: "none",
									background: "#fff",
									fontFamily: "inherit",
									minHeight: 60,
									resize: "none",
								}}
								required
							/>

							<div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
								<input
									type="text"
									name="city"
									placeholder="City"
									value={formData.city}
									onChange={handleChange}
									style={{
										border: "1.5px solid rgba(45,106,64,0.18)",
										borderRadius: 8,
										padding: "10px 12px",
										fontSize: 13,
										fontWeight: 700,
										color: "#1b3d2a",
										outline: "none",
										background: "#fff",
										fontFamily: "inherit",
									}}
									required
								/>

								<input
									type="text"
									name="state"
									placeholder="State"
									value={formData.state}
									onChange={handleChange}
									style={{
										border: "1.5px solid rgba(45,106,64,0.18)",
										borderRadius: 8,
										padding: "10px 12px",
										fontSize: 13,
										fontWeight: 700,
										color: "#1b3d2a",
										outline: "none",
										background: "#fff",
										fontFamily: "inherit",
									}}
									required
								/>
							</div>

							<input
								type="text"
								name="pincode"
								placeholder="Pincode"
								value={formData.pincode}
								onChange={handleChange}
								style={{
									border: "1.5px solid rgba(45,106,64,0.18)",
									borderRadius: 8,
									padding: "10px 12px",
									fontSize: 13,
									fontWeight: 700,
									color: "#1b3d2a",
									outline: "none",
									background: "#fff",
									fontFamily: "inherit",
								}}
								required
							/>

							<button
								type="submit"
								disabled={loading}
								style={{
									background: loading ? "#999" : "#1b3d2a",
									color: "#fff",
									border: "none",
									borderRadius: 10,
									padding: "12px",
									fontSize: 14,
									fontWeight: 900,
									cursor: loading ? "not-allowed" : "pointer",
									marginTop: 8,
									letterSpacing: ".03em",
								}}
							>
								{loading ? "Processing..." : "Complete Order"}
							</button>

							<button
								type="button"
								onClick={() => navigate("/cart")}
								style={{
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
								← Back to Cart
							</button>
						</div>
					</form>

					{/* Order Summary */}
					<div>
						<h2 style={{ fontSize: 16, fontWeight: 800, color: "#1b3d2a", marginBottom: 12 }}>Order Summary</h2>

						<div
							style={{
								background: "#f6f9f6",
								borderRadius: 16,
								padding: 16,
								border: "1px solid rgba(45,106,64,0.15)",
							}}
						>
							{/* Items */}
							<div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 16 }}>
								{cart.map((item) => (
									<div
										key={item.key}
										style={{
											display: "flex",
											justifyContent: "space-between",
											alignItems: "center",
											borderBottom: "1px solid rgba(45,106,64,0.15)",
											paddingBottom: 8,
										}}
									>
										<div>
											<p style={{ fontSize: 13, fontWeight: 700, color: "#1b3d2a", marginBottom: 2 }}>
												{item.product.name}
											</p>
											<p style={{ fontSize: 11, color: "#4a5c4a" }}>
												{item.flavor} × {item.qty}
											</p>
										</div>
										<p style={{ fontSize: 13, fontWeight: 900, color: "#2d6a40" }}>
											{fmtPrice(item.product.price * item.qty)}
										</p>
									</div>
								))}
							</div>

							{/* Summary */}
							{[
								[
									`Subtotal (${cart.reduce((s, i) => s + i.qty, 0)} items)`,
									fmtPrice(subtotal),
									"#4a5c4a",
								],
								[
									"Shipping",
									shipping === 0 ? "FREE" : fmtPrice(shipping),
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

							<div
								style={{
									display: "flex",
									justifyContent: "space-between",
									fontWeight: 900,
									fontSize: 18,
									color: "#1b3d2a",
									borderTop: "1.5px solid rgba(45,106,64,0.18)",
									paddingTop: 10,
									marginTop: 6,
								}}
							>
								<span>Total</span>
								<span>{fmtPrice(total)}</span>
							</div>

							{/* Trust badges */}
							<div
								style={{
									display: "flex",
									flexDirection: "column",
									gap: 8,
									marginTop: 16,
									paddingTop: 16,
									borderTop: "1px solid rgba(45,106,64,0.15)",
								}}
							>
								{[
									"🔒 Secure payment with encrypted data",
									"🚚 Delivery within 3-5 business days",
									"↩ 30-day easy returns",
									"✓ FSSAI Certified & Lab Tested",
								].map((t) => (
									<span key={t} style={{ fontSize: 11, fontWeight: 600, color: "#4a5c4a" }}>
										{t}
									</span>
								))}
							</div>
						</div>
					</div>
				</div>
			</div>
		</section>
		</>
	);
}
