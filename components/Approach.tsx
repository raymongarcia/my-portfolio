import { approach } from "@/data";

const Approach = () => (
  <section className="approach">
    <div className="container">
      <h2>My approach</h2>
      <ol className="steps">
        {approach.map((step) => (
          <li key={step.title}>
            <h3>{step.title}</h3>
            <p>{step.des}</p>
          </li>
        ))}
      </ol>
    </div>
  </section>
);

export default Approach;
