import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import SocialProof from "@/components/SocialProof";
import SignatureItems from "@/components/SignatureItems";
import TheCraft from "@/components/TheCraft";
import Experience from "@/components/Experience";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <Hero />
      <SocialProof />
      <div id="menu">
        <SignatureItems />
      </div>
      <div id="about">
        <TheCraft />
      </div>
      <Experience />
      <CTASection />
      <Footer />
    </main>
  );
};

export default Index;
