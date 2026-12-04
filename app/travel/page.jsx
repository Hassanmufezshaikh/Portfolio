import Navbar from "../../src/components/Navbar/Navbar";
import TravelGlobe from "../../src/components/Globe/TravelGlobe";

export const metadata = {
  title: "Travel — Mohammed Khan",
  description: "Places I've been to, mapped out.",
};

export default function TravelPage() {
  return (
    <>
      <Navbar />
      <main>
        <TravelGlobe />
      </main>
    </>
  );
}
