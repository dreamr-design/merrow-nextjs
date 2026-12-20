export default function Footer({ site, year }) {
  return (
<>
<footer className="site-footer">
    <div className="container">
      <div className="footer-grid">
        <div>
          <a className="logo" href="/" aria-label="Merrow and Lisle, home">
            <svg className="logo-mark" viewBox="0 0 40 40" aria-hidden="true" fill="none" stroke="currentColor"><rect x="1.5" y="1.5" width="37" height="37" strokeWidth="3" /><path d="M20 3v34M3 14h34M11.5 3v11M28.5 3v11" strokeWidth="1.5" /></svg>{' '}
            <span className="logo-word">Merrow &amp; Lisle<small>Private Real Estate</small></span>
          </a>
          <p className="footer-blurb">A private brokerage for remarkable houses in Greenwich, Darien and Westport since 1998. Fewer listings, plainer fees.</p>
        </div>
        <div className="footer-col">
          <h2>Site</h2>
          <ul>
            <li><a href="/">Home</a></li>
            <li><a href="/#listings">Listings</a></li>
            <li><a href="/pricing/">Fees</a></li>
            <li><a href="/about/">About</a></li>
            <li><a href="/blog/">Journal</a></li>
            <li><a href="/contact/">Contact</a></li>
          </ul>
        </div>
        <div className="footer-col">
          <h2>Services</h2>
          <ul>
            <li><a href="/#services">Seller representation</a></li>
            <li><a href="/#services">Private treaty</a></li>
            <li><a href="/#services">Buyer search</a></li>
            <li><a href="/contact/">Private valuation</a></li>
          </ul>
        </div>
        <div className="footer-col">
          <h2>Contact</h2>
          <ul>
            <li><a href="mailto:support@dreamr.design">support@dreamr.design</a></li>
            <li><a href="tel:+12035550148">(203) 555 0148</a></li>
            <li>214 Greenwich Avenue</li>
            <li>9 Church Lane, Westport</li>
          </ul>
        </div>
      </div>
      <div className="footer-base">
        <p>&copy; {year} Merrow &amp; Lisle Private Real Estate LLC. A fictional brokerage.</p>
        <p>Licensed real estate broker in Connecticut and New York. Equal Housing Opportunity.</p>
      </div>
      <p className="theme-credit">Free theme by <a href="https://dreamr-design.github.io/dreamr-web" rel="noopener">Dreamr</a>. Built with <a href="https://chatsy.ai" rel="noopener">Chatsy AI chat</a> and <a href="https://slapform.com" rel="noopener">Slapform forms</a>.</p>
    </div>
  </footer>
{site.chatsy_agent_id && (<>
<script src="https://cdn.jsdelivr.net/npm/chatsy@latest/dist/chatsy.min.js" data-agent-id={site.chatsy_agent_id} data-button-background-color="#2a1822" data-button-text-color="#FFFFFF"></script>
</>)}{' '}
{site.slapform_form_id && (<>
<script src="https://cdn.jsdelivr.net/npm/slapform@latest/dist/slapform.min.js" defer></script>
</>)}

</>
  );
}
