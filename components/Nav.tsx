import { navItems } from "@/data";

const Nav = () => (
  <header className="site-nav container">
    <a className="wordmark" href="#top" aria-label="Mon Macalib-og, top of page">
      <span>Mon</span>
      <span>Macalib-og</span>
    </a>
    <nav aria-label="Main">
      {navItems.map((item) => (
        <a key={item.link} href={item.link}>
          {item.name}
        </a>
      ))}
    </nav>
  </header>
);

export default Nav;
