'use client';

import { useCurrent } from '@/components/current';

export default function Header() {
  const current = useCurrent();
  return (
<>
<a className="skip" href="#main">Skip to content</a>

  <header className="site-header">
    <div className="container header-inner">
      <a className="logo" href="/" aria-label="Merrow and Lisle, home">
        <svg className="logo-mark" viewBox="0 0 40 40" aria-hidden="true" fill="none" stroke="currentColor"><rect x="1.5" y="1.5" width="37" height="37" strokeWidth="3" /><path d="M20 3v34M3 14h34M11.5 3v11M28.5 3v11" strokeWidth="1.5" /></svg>{' '}
        <span className="logo-word">Merrow &amp; Lisle<small>Private Real Estate</small></span>
      </a>{' '}
      <button className="menu-toggle" type="button" aria-expanded="false" aria-controls="site-nav">Menu <span className="menu-bars" aria-hidden="true"></span></button>
      <nav className="site-nav" id="site-nav" aria-label="Main">
        <ul>
          <li><a href="/" {...current("/")}>Home</a></li>
          <li><a href="/#listings">Listings</a></li>
          <li><a href="/pricing/" {...current("/pricing/")}>Fees</a></li>
          <li><a href="/about/" {...current("/about/")}>About</a></li>
          <li><a href="/blog/" {...current("/blog/")}>Journal</a></li>
          <li><a href="/contact/" {...current("/contact/")}>Contact</a></li>
          <li className="nav-cta-mobile"><a className="btn btn-primary" href="/contact/">Private valuation</a></li>
        </ul>
      </nav>
      <a className="btn btn-primary header-cta" href="/contact/">Private valuation</a>
    </div>
  </header>
</>
  );
}
