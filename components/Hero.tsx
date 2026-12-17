import { asset } from "@/lib/asset";
import Nav from "./Nav";

const Hero = () => (
  <div className="hero" id="top">
    <Nav />
    <div className="container hero__sheet">
      <div className="hero__text">
        <h1>
          I’m Mon.
          <br />
          I build
          <br />
          web apps.
        </h1>
        <p className="lead">A Next.js developer based in the Philippines.</p>
        <a className="btn btn--primary" href="#projects">
          Show my work
        </a>
      </div>
      <div className="hero__portrait">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={asset("/mon-portrait.webp")}
          width={1000}
          height={1574}
          alt="Mon, smiling with arms crossed, in a black blazer"
          fetchPriority="high"
        />
      </div>
    </div>
  </div>
);

export default Hero;
