import React from "react";
import midBanner from "../assets/banner_nut.png";

const MIddleBanner = () => {
	return (
		<section className="w-full overflow-hidden">
			<img
				src={midBanner}
				alt="Middle Banner"
				draggable="false"
				className="
					w-full
					h-auto
					max-w-full
					object-contain
					block
					select-none
				"
				style={{
					display: "block",
				}}
			/>
		</section>
	);
};

export default MIddleBanner;