import "./App.css";
import { useState } from "react";
import { Routes, Route } from "react-router-dom";
import LandingPage from "./components/LandingPage";
import ProductDetail from "./pages/ProductDetail";
import CartPage from "./pages/CartPage";
import CheckoutPage from "./pages/CheckoutPage";

function App() {
	const [cart, setCart] = useState([]);

	const addToCart = (product, flavor, qty = 1) => {
		const key = `${product.id}-${flavor}`;
		setCart((prev) => {
			const existing = prev.find((i) => i.key === key);
			if (existing) {
				return prev.map((i) =>
					i.key === key ? { ...i, qty: i.qty + qty } : i
				);
			}
			return [...prev, { key, product, flavor, qty }];
		});
	};

	const changeCartQty = (key, delta) =>
		setCart((prev) =>
			prev.map((i) =>
				i.key === key ? { ...i, qty: Math.max(1, i.qty + delta) } : i
			)
		);

	const removeFromCart = (key) =>
		setCart((prev) => prev.filter((i) => i.key !== key));

	const clearCart = () => setCart([]);

		return (
			<Routes>
				<Route
					path="/"
					element={<LandingPage cart={cart} onAddToCart={addToCart} />}
				/>
				<Route
					path="/product/:id"
					element={<ProductDetail onAddToCart={addToCart} cart={cart} />}
				/>
				<Route
					path="/cart"
					element={
						<CartPage
							cart={cart}
							onQtyChange={changeCartQty}
							onRemove={removeFromCart}
						/>
					}
				/>
				<Route
					path="/checkout"
					element={<CheckoutPage cart={cart} onClearCart={clearCart} />}
				/>
			</Routes>
		);
}

export default App;
