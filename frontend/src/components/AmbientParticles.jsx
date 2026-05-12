export default function AmbientParticles() {
	return (
		<>
			{[...Array(8)].map((_, i) => (
				<div
					key={i}
					className="pl-particle"
					style={{
						left: `${10 + i * 11}%`,
						width: `${3 + (i % 3)}px`,
						height: `${3 + (i % 3)}px`,
						background:
							i % 2 === 0
								? "rgba(45,106,64,0.35)"
								: "rgba(201,169,110,0.40)",
						animationDuration: `${10 + i * 2.5}s`,
						animationDelay: `${i * 1.4}s`,
						opacity: 0,
					}}
				/>
			))}
		</>
	);
}
