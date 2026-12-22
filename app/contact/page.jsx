import site from '@/site.config';

export const metadata = {
  title: "Contact | Merrow & Lisle Private Real Estate",
  description: "Write to Merrow & Lisle about selling, buying or a private valuation in Greenwich, Darien or Westport. A named principal replies within one working day, in confidence.",
};

export default function Page() {
  return (
<main id="main">
    <section className="page-hero">
      <div className="container page-hero-grid">
        <div>
          <p className="kicker">Contact</p>
          <h1>Write to a principal, <span className="accent">in confidence.</span></h1>
        </div>
        <p className="lead">Selling next spring, buying a house that is not for sale, or settling an estate: tell us a little, and the principal for your town replies within one working day.</p>
      </div>
    </section>

    <section className="section" aria-labelledby="enquiry-title">
      <div className="container contact-grid">
        <form className="dossier enquiry" aria-labelledby="enquiry-title" data-slapform-success="Received, and read by a principal before anyone else. We will reply within one working day, in confidence." action={site.slapform_form_id ? `https://api.slapform.com/${site.slapform_form_id}` : undefined} method="POST" data-slapform="">
<input className="slap-honey" type="text" name="slap_honey" tabIndex="-1" autoComplete="off" aria-hidden="true" />
          <div className="enquiry-head">
            <span className="plate">No. 00</span>{' '}
            <span className="status">In confidence</span>
          </div>
          <div className="dossier-body">
            <p className="dossier-place">A private enquiry</p>
            <h2 id="enquiry-title">Tell us about the house</h2>
            <p className="dossier-note">Nothing you write here is shared, listed or photographed until you say so.</p>
            <label htmlFor="enquiry-name">Your name</label>{' '}
            <input id="enquiry-name" name="name" type="text" autoComplete="name" required />{' '}
            <label htmlFor="enquiry-email">Your email</label>{' '}
            <input id="enquiry-email" name="email" type="email" autoComplete="email" required placeholder="you@example.com" />{' '}
            <label htmlFor="enquiry-message">Your message</label>{' '}
            <textarea id="enquiry-message" name="message" rows="6" required placeholder="We are thinking of selling our house in Belle Haven next year and would like a quiet valuation first."></textarea>{' '}
            <button className="btn btn-primary" type="submit">Send in confidence</button>
            <p className="form-status" role="status"></p>
          </div>
        </form>

        <div className="contact-side">
          <p className="kicker">Two offices</p>
          <h2>Or come and see us</h2>
          <p className="muted">Both offices keep the same hours. Coffee is on Greenwich Avenue; the harbor view is on Church Lane.</p>
          <div className="offices">
            <div className="office"><h3>Greenwich</h3><p>214 Greenwich Avenue<br />Greenwich, CT 06830<br /><a href="tel:+12035550148">(203) 555 0148</a></p></div>
            <div className="office"><h3>Westport</h3><p>9 Church Lane<br />Westport, CT 06880<br /><a href="tel:+12035550172">(203) 555 0172</a></p></div>
          </div>
          <dl className="hours">
            <div><dt>Weekdays</dt><dd>8:30 am to 6 pm</dd></div>
            <div><dt>Saturday</dt><dd>10 am to 4 pm, viewings by appointment</dd></div>
            <div><dt>Sunday</dt><dd>Closed, except for open houses</dd></div>
            <div><dt>Email</dt><dd><a href="mailto:support@dreamrdesign.com">support@dreamrdesign.com</a></dd></div>
          </dl>
        </div>
      </div>
    </section>

    <section className="section on-dark" aria-labelledby="next-title">
      <div className="container treaty-grid">
        <div>
          <p className="kicker">After you write</p>
          <h2 id="next-title">What happens next, <span className="accent">and when.</span></h2>
          <ol className="steps">
            <li><div><h3>A reply within a day</h3><p>The principal for your town writes back personally, never an assistant and never a newsletter.</p></div></li>
            <li><div><h3>A conversation, not a pitch</h3><p>Coffee, a call or a walk around the garden. We ask about the house and the timeline, and you ask about our fees.</p></div></li>
            <li><div><h3>A written opinion of value</h3><p>If you want one, it arrives within ten working days, with a recommendation on which mandate fits.</p></div></li>
          </ol>
        </div>
        <div>
          <figure className="window window-tall">
            <img src="/assets/img/steel-interior.jpg" width="1600" height="1067" loading="lazy" alt="Interior with floor-to-ceiling steel-framed windows, a floating timber stair and a view out to a pool terrace" />
          </figure>
          <p className="window-caption"><span><strong>Sold 2026</strong> A stair hall in Darien</span><span>Signature listing, 41 days</span></p>
        </div>
      </div>
    </section>
  </main>
  );
}
