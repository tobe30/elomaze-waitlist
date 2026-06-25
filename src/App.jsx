import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Card from "./components/Card";
import Work from "./components/Work";
import Community from "./components/Community";
import WaitList from "./components/WaitList";
import Footer from "./components/Footer";
import Agents from "./components/Agents";
import Marketplace from "./components/Marketplace";

const App = () => {
  return (
    <>
      {/* Top Navigation */}
      <Navbar />
      <Hero />
      <Card />
      <Work />
      <Community />
      <Agents/>
      <Marketplace/>
      <WaitList />
      <Footer />
    </>
  );
};

export default App;
