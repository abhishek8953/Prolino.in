import { PROMISE_STATS } from "../constants/data";

export default function PromiseSection({ rr }) {
	return (
		<section
			style={{ backgroundColor: "#fafaf7" }}
			className="w-full px-4 py-24"
		>
			<div ref={rr(6)} className="max-w-4xl mx-auto text-center">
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
					{PROMISE_STATS.map(([num, label]) => (
						<div key={label}>
							<p
								style={{ color: "#2d6a40" }}
								className="text-3xl font-black"
							>
								{num}
							</p>
							<p
								style={{ color: "#4a5c4a" }}
								className="text-sm font-semibold"
							>
								{label}
							</p>
						</div>
					))}
				</div>
			</div>
		</section>
	);
}
