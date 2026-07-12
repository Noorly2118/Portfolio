import Hero from "../component/Home/Hero";
// import CategorySection from "../components/Home/CategorySection";
import Featured from "../component/Home/Featured";
import Services from "../component/Home/services";
// import TrustSection from "../components/Home/TrustSection";
// import BrandsSection from "../components/Home/BrandsSection";
// import CTASection from "../components/Home/CTASection";

const Home = () => {
  return (
    <>
      <Hero />
      <Featured/>
      <Services/>
      {/* <CategorySection />
      <TrustSection />
      <BrandsSection />
      <CTASection /> */}
    </>
  );
};

export default Home;
