import { email, socialMedia } from "@/data";

const Footer = () => (
  <footer className="field--mark contact" id="contact">
    <div className="container">
      <h2>Let’s take your digital presence further</h2>
      <p className="lead">
        Reach out to me today and let’s discuss how I can help you achieve your
        goals.
      </p>
      <a className="btn btn--primary" href={`mailto:${email}`}>
        Let’s get in touch
      </a>
      <div className="contact__foot">
        <p>Copyright © 2026 John Raymon G. Macalib-og</p>
        <ul>
          {socialMedia.map((info) => (
            <li key={info.name}>
              <a href={info.link}>{info.name}</a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  </footer>
);

export default Footer;
