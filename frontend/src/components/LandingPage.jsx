import { useState } from "react";
import { ANIM_STYLES } from "../constants/animations";
import { useScrollReveal } from "../utils/helpers";
import Navigation from "./Navigation";
import AmbientParticles from "./AmbientParticles";
import HeroSection from "./HeroSection";
import ProductsSection from "./ProductsSection";
import VisionSection from "./VisionSection";
import FeaturesSection from "./FeaturesSection";
import PromiseSection from "./PromiseSection";
import CompetitiveEdgeSection from "./CompetitiveEdgeSection";
import HowItWorksSection from "./HowItWorksSection";
import EmailCaptureSection from "./EmailCaptureSection";
import Footer from "./Footer";
import MIddleBanner from "./MIddleBanner";

export default function LandingPage({ cart = [], onAddToCart }) {
	const [email, setEmail] = useState("");
	const [submitted, setSubmitted] = useState(false);
	const { rr } = useScrollReveal();

	const handleSubmit = () => {
		if (email.includes("@")) {
			setSubmitted(true);
			setEmail("");
		}
	};

	return (
		<div
			style={{ backgroundColor: "#f5f0e8" }}
			className="w-full flex flex-col"
		>
			{/* ── ANIMATION STYLES ── */}
			<style>{ANIM_STYLES}</style>

			{/* ── AMBIENT PARTICLES (decorative, fixed position) ── */}
			<AmbientParticles />

			{/* Components */}
			<Navigation cart={cart} />
			<HeroSection />
			<ProductsSection rr={rr} onAddToCart={onAddToCart} />
			<VisionSection rr={rr} />
			<FeaturesSection rr={rr} />
			<PromiseSection rr={rr} />
			{/* <CompetitiveEdgeSection rr={rr} /> */}
			<MIddleBanner />
			<HowItWorksSection rr={rr} />
			<EmailCaptureSection 
				rr={rr}
				email={email} 
				setEmail={setEmail} 
				submitted={submitted} 
				handleSubmit={handleSubmit} 
			/>
			<Footer />
		</div>
	);
}
