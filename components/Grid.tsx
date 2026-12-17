import { techStack } from "@/data";
import CopyEmail from "./CopyEmail";

const Grid = () => (
  <section id="about" className="about">
    <div className="container">
      <h2>I prioritize client collaboration, fostering open communication</h2>
      <dl className="facts">
        <div>
          <dt>My tech stack</dt>
          <dd className="facts__stack">{techStack.join(", ")}</dd>
        </div>
        <div>
          <dt>Time zones</dt>
          <dd>I’m very flexible with time zone communications</dd>
        </div>
        <div>
          <dt>Currently building</dt>
          <dd>An Esports Team Management System</dd>
        </div>
        <div>
          <dt>Start a project together?</dt>
          <dd>
            <CopyEmail />
          </dd>
        </div>
      </dl>
    </div>
  </section>
);

export default Grid;
