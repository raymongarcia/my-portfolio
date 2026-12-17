import { companies, testimonials } from "@/data";
import { asset } from "@/lib/asset";

const Clients = () => (
  <section id="testimonials" className="field words">
    <div className="container">
      <h2>Kind words from coworkers</h2>
      <div className="quotes">
        {testimonials.map((item) => (
          <figure key={item.name}>
            <blockquote>{item.quote}</blockquote>
            <figcaption>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={asset(item.pic)} width={56} height={56} alt="" loading="lazy" />
              <span>
                <strong>{item.name}</strong>
                {item.title}
              </span>
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  </section>
);

export const Companies = () => (
  <ul className="companies" aria-label="Companies">
    {companies.map((company) => (
      <li key={company.name}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={asset(company.img)}
          width={company.width}
          height={company.height}
          alt={company.name}
          loading="lazy"
        />
      </li>
    ))}
  </ul>
);

export default Clients;
