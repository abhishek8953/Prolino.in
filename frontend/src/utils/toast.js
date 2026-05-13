export const showModernToast = (message) => {
	const toast = document.createElement("div");

	toast.innerHTML = `
		<div style="
			display:flex;
			align-items:center;
			gap:12px;
		">
			<div style="
				width:38px;
				height:38px;
				border-radius:50%;
				background:linear-gradient(135deg,#2d6a40,#4caf6d);
				display:flex;
				align-items:center;
				justify-content:center;
				font-size:18px;
				box-shadow:0 8px 20px rgba(45,106,64,0.25);
			">
				🚀
			</div>

			<div>
				<div style="
					font-size:15px;
					font-weight:700;
					margin-bottom:2px;
				">
					Checkout Coming Soon
				</div>

				<div style="
					font-size:13px;
					opacity:0.82;
					line-height:1.4;
				">
					${message}
				</div>
			</div>
		</div>
	`;

	Object.assign(toast.style, {
		position: "fixed",
		top: "24px",
		right: "24px",
		background: "rgba(27,61,42,0.96)",
		backdropFilter: "blur(14px)",
		color: "#fff",
		padding: "16px 18px",
		borderRadius: "18px",
		boxShadow: "0 18px 40px rgba(0,0,0,0.18)",
		border: "1px solid rgba(255,255,255,0.08)",
		zIndex: "999999",
		minWidth: "320px",
		maxWidth: "380px",
		fontFamily: "inherit",
		transform: "translateX(120%) scale(0.9)",
		opacity: "0",
		transition:
			"all 0.45s cubic-bezier(0.22, 1, 0.36, 1)",
	});

	document.body.appendChild(toast);

	requestAnimationFrame(() => {
		toast.style.transform =
			"translateX(0) scale(1)";
		toast.style.opacity = "1";
	});

	setTimeout(() => {
		toast.style.transform =
			"translateX(120%) scale(0.9)";
		toast.style.opacity = "0";

		setTimeout(() => {
			toast.remove();
		}, 450);
	}, 3200);
};