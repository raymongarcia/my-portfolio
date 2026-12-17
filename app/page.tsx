import Hero from "@/components/Hero";
import Grid from "@/components/Grid";
import Footer from "@/components/Footer";
import Clients from "@/components/Clients";
import Approach from "@/components/Approach";
import Experience from "@/components/Experience";
import RecentProjects from "@/components/RecentProjects";

const Home = () => (
  <>
    <a className="skip" href="#projects">
      Skip to projects
    </a>
    <main>
      <Hero />
      <RecentProjects />
      <Grid />
      <Clients />
      <Experience />
      <Approach />
    </main>
    <Footer />
  </>
);

export default Home;
