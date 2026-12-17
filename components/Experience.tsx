import { workExperience } from "@/data";
import { Companies } from "./Clients";

const Experience = () => (
  <section className="experience">
    <div className="container">
      <h2>My work experience</h2>
      <ol className="roles">
        {workExperience.map((role) => (
          <li key={role.title}>
            <h3>{role.title}</h3>
            <p>{role.desc}</p>
          </li>
        ))}
      </ol>
      <Companies />
    </div>
  </section>
);

export default Experience;
