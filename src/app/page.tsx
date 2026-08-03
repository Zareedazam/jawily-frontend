import Hero from "@/components/sections/Hero";
import TrustStrip from "@/components/sections/TrustStrip";
import BrandStory from "@/components/sections/BrandStory";
import FoundersNote from "@/components/sections/FoundersNote";
import Process from "@/components/sections/Process";
import ProductPreviews from "@/components/sections/ProductPreviews";
import Gallery from "@/components/sections/Gallery";
import FAQ from "@/components/sections/FAQ";
import EmailSignup from "@/components/sections/EmailSignup";

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustStrip />
      <BrandStory />
      <FoundersNote />
      <Process />
      <ProductPreviews />
      <Gallery />
      <FAQ />
      <EmailSignup />
    </>
  );
}
