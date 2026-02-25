import Footer from "../../components/Footer/Footer";
import Header from "../../components/Header/Header";
import Benefits from "../../sections/Benefits/Benefits";
import Hero from "../../sections/Hero/Hero";
import Modalities from "../../sections/Modalities/Modalities";
import Teacher from "../../sections/Teacher/Teacher";
import Trial from "../../sections/Trial/Trial";

export default function Home() {
  return (
    <>
      <Header />
      <Hero />
      <Teacher />
      <Modalities />
      <Benefits />
      <Trial />
      <Footer />
    </>
  );
}
