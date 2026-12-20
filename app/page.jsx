export const metadata = {
  title: "Merrow & Lisle | Private Real Estate in Greenwich, Darien and Westport",
  description: "Merrow & Lisle is a private real estate brokerage on the Connecticut Gold Coast: fewer listings, off-market private treaty sales, buyer search, and fees stated plainly.",
};

export default function Page() {
  return (
<main id="main">
    <section className="hero">
      <div className="container">
        <div className="hero-grid">
          <div>
            <p className="kicker">Greenwich &middot; Darien &middot; Westport</p>
            <h1>Houses of consequence, <span className="accent">sold with discretion.</span></h1>
            <p className="lead">Merrow &amp; Lisle represents a small number of remarkable houses on the Connecticut Gold Coast each year. Some are listed. Many are not.</p>
            <div className="btn-row">
              <a className="btn btn-primary" href="#listings">View current listings</a>{' '}
              <a className="btn btn-ghost" href="/contact/">Request a valuation</a>
            </div>
          </div>
          <div>
            <figure className="window">
              <img src="/assets/img/ashby-oak.jpg" width="1600" height="1067" alt="A modern timber and glass house at dusk, lit from within, beneath a broad old oak" />
            </figure>
            <p className="window-caption"><span><strong>No. 01</strong> Ashby Oak House, Mid Country, Greenwich</span><span>Private treaty, by appointment</span></p>
          </div>
        </div>

        <dl className="ledger">
          <div><dt>$4.1B</dt><dd>in houses sold since the firm opened in 1998</dd></div>
          <div><dt>38%</dt><dd>of our sales closed quietly, without a public listing</dd></div>
          <div><dt>61</dt><dd>median days from signed mandate to contract</dd></div>
          <div><dt>14</dt><dd>listings per principal at a time, and never more</dd></div>
        </dl>
      </div>
    </section>

    <section className="section band-stone" id="listings" aria-labelledby="listings-title">
      <div className="container">
        <div className="section-head">
          <div>
            <p className="kicker">Current listings</p>
            <h2 id="listings-title">Offered this season</h2>
          </div>
          <p className="muted">Each house below has a full dossier: survey, plans, disclosures and a film by our in-house studio. Ask for it and a principal will walk you through the house in person.</p>
        </div>

        <div className="listings">
          <article className="dossier dossier-feature">
            <figure className="dossier-photo">
              <img src="/assets/img/tidewater.jpg" width="1600" height="1067" loading="lazy" alt="A white shingle-style house with a wraparound porch and steep gables, set on a wide green lawn" />{' '}
              <span className="plate">No. 02</span>{' '}
              <span className="status">Waterfront</span>
            </figure>
            <div className="dossier-body">
              <p className="dossier-place">Belle Haven, Greenwich</p>
              <h3>Tidewater House</h3>
              <p className="dossier-note">An 1897 shingle-style house restored over four years, with a deepwater dock and the last unbroken porch view of the harbor.</p>
              <p className="dossier-price">$14,750,000</p>
              <div className="specs">
                <div><strong>6</strong>Beds</div>
                <div><strong>7.5</strong>Baths</div>
                <div><strong>1.9</strong>Acres</div>
                <div><strong>8,420</strong>Sq ft</div>
              </div>
            </div>
          </article>

          <article className="dossier">
            <figure className="dossier-photo">
              <img src="/assets/img/hollow-ridge.jpg" width="1600" height="1067" loading="lazy" alt="A timber house with steep gables and glowing windows at dusk, set among tall trees" />{' '}
              <span className="plate">No. 03</span>{' '}
              <span className="status">Offered</span>
            </figure>
            <div className="dossier-body">
              <p className="dossier-place">Round Hill, Greenwich</p>
              <h3>Hollow Ridge</h3>
              <p className="dossier-price">$6,450,000</p>
              <div className="specs">
                <div><strong>5</strong>Beds</div>
                <div><strong>5.5</strong>Baths</div>
                <div><strong>4.2</strong>Acres</div>
                <div><strong>6,100</strong>Sq ft</div>
              </div>
            </div>
          </article>

          <article className="dossier">
            <figure className="dossier-photo">
              <img src="/assets/img/cedar-pavilion.jpg" width="1600" height="1067" loading="lazy" alt="A cedar-clad modern house behind a black board fence, with a wide glazed upper floor" />{' '}
              <span className="plate">No. 04</span>{' '}
              <span className="status">New</span>
            </figure>
            <div className="dossier-body">
              <p className="dossier-place">Compo Beach, Westport</p>
              <h3>The Cedar Pavilion</h3>
              <p className="dossier-price">$4,875,000</p>
              <div className="specs">
                <div><strong>4</strong>Beds</div>
                <div><strong>4</strong>Baths</div>
                <div><strong>0.6</strong>Acres</div>
                <div><strong>3,980</strong>Sq ft</div>
              </div>
            </div>
          </article>

          <article className="dossier">
            <figure className="dossier-photo">
              <img src="/assets/img/mill-pond.jpg" width="1066" height="1600" loading="lazy" alt="A modern house in dark panels and warm slatted wood, its entrance lit at dusk" />{' '}
              <span className="plate">No. 05</span>{' '}
              <span className="status">Under contract</span>
            </figure>
            <div className="dossier-body">
              <p className="dossier-place">Noroton, Darien</p>
              <h3>Mill Pond Glass House</h3>
              <p className="dossier-price">$7,200,000</p>
              <div className="specs">
                <div><strong>5</strong>Beds</div>
                <div><strong>6</strong>Baths</div>
                <div><strong>1.1</strong>Acres</div>
                <div><strong>5,640</strong>Sq ft</div>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>

    <section className="section" id="services" aria-labelledby="services-title">
      <div className="container">
        <div className="section-head">
          <div>
            <p className="kicker">Services</p>
            <h2 id="services-title">Six things we do, <span className="accent">and do only.</span></h2>
          </div>
          <p className="muted">No rentals desk, no commercial floor, no franchise. Every mandate is run by a named principal from the first walk-through to the closing table. <a className="link-arrow" href="/pricing/">See our fees</a></p>
        </div>
        <ol className="services">
          <li className="service"><span className="service-num" aria-hidden="true">I</span><div><h3>Seller representation</h3><p>A full campaign for the house: pricing study, preparation, film and print, and negotiation led by a principal.</p></div></li>
          <li className="service"><span className="service-num" aria-hidden="true">II</span><div><h3>Private treaty sales</h3><p>Off-market sales to a vetted list of buyers, for owners who would rather their house never appear online.</p></div></li>
          <li className="service"><span className="service-num" aria-hidden="true">III</span><div><h3>Buyer search</h3><p>A retained search for a specific kind of house, including the ones not yet for sale. The retainer is credited at closing.</p></div></li>
          <li className="service"><span className="service-num" aria-hidden="true">IV</span><div><h3>Estate and trust sales</h3><p>Careful sales for executors, trustees and families, coordinated with counsel and sensitive to every timeline.</p></div></li>
          <li className="service"><span className="service-num" aria-hidden="true">V</span><div><h3>Preparation and staging</h3><p>Our own crew of painters, stylists and gardeners readies the house, paid from the commission, not up front.</p></div></li>
          <li className="service"><span className="service-num" aria-hidden="true">VI</span><div><h3>Private valuations</h3><p>A written opinion of value for owners, lenders and estate planning, delivered within ten working days.</p></div></li>
        </ol>
      </div>
    </section>

    <section className="section on-dark" aria-labelledby="treaty-title">
      <div className="container treaty-grid">
        <div>
          <p className="kicker">Private treaty</p>
          <h2 id="treaty-title">Some of our best sales <span className="accent">never appear online.</span></h2>
          <p className="lead">Ashby Oak House is being offered to eleven buyers, by name, by appointment. That is how more than a third of our houses change hands.</p>
          <ol className="steps">
            <li><div><h3>A quiet valuation</h3><p>A principal visits, measures and writes a price opinion. Nothing is photographed until you say so.</p></div></li>
            <li><div><h3>A named list of buyers</h3><p>We match the house to buyers we have already met, with proof of funds on file.</p></div></li>
            <li><div><h3>Viewings by appointment</h3><p>One party at a time, always accompanied, with a signed confidentiality letter.</p></div></li>
          </ol>
          <a className="btn btn-champagne" href="/pricing/">Private treaty fees</a>
        </div>
        <figure className="plan-card">
          <svg viewBox="0 0 600 420" role="img" aria-labelledby="plan-title">
            <title id="plan-title">Ground floor plan of Ashby Oak House: library, kitchen, breakfast room, dining room and a great room opening onto a south terrace</title>
            <g fill="none" stroke="currentColor">
              <rect x="40" y="40" width="520" height="300" strokeWidth="6" />
              <path d="M240 40v140M240 220v120M40 190h80M160 190h80M400 40v160M240 200h200M480 200h80" strokeWidth="2.5" />
              <path d="M120 190v-40M120 150a40 40 0 0 1 40 40M440 200v-40M440 160a40 40 0 0 1 40 40M240 180h-34M206 180a34 34 0 0 0 34 40" strokeWidth="1" opacity="0.8" />
              <rect x="240" y="340" width="320" height="50" strokeWidth="1" strokeDasharray="6 5" opacity="0.8" />
              <path d="M90 40h100M290 40h70M440 40h80M310 340h180M40 80v70M40 230v70M560 240v70" strokeWidth="7" style={{ stroke: "var(--aubergine-2)" }} />
              <path d="M90 37h100M90 43h100M290 37h70M290 43h70M440 37h80M440 43h80M310 337h180M310 343h180M37 80v70M43 80v70M37 230v70M43 230v70M557 240v70M563 240v70" strokeWidth="1" />
              <path d="M40 405h520M40 399v12M560 399v12" strokeWidth="1" opacity="0.7" />
              <path d="M540 70l10-24 10 24-10-6z" strokeWidth="1" />
            </g>
            <g fill="currentColor" fontFamily="Albert Sans, sans-serif" fontSize="12" letterSpacing="2.5" textAnchor="middle">
              <text x="140" y="120">LIBRARY</text>
              <text x="140" y="270">DINING</text>
              <text x="320" y="125">KITCHEN</text>
              <text x="480" y="125">BREAKFAST</text>
              <text x="400" y="275">GREAT ROOM</text>
              <text x="400" y="370" opacity="0.8">SOUTH TERRACE</text>
              <text x="300" y="400" fontSize="11">92 FT</text>
              <text x="550" y="34" fontSize="11">N</text>
            </g>
          </svg>
          <figcaption><span>Ashby Oak House, ground floor</span><span>6,880 sq ft on 3.4 acres</span></figcaption>
        </figure>
      </div>
    </section>

    <section className="section" aria-labelledby="voices-title">
      <div className="container">
        <div className="quote-grid">
          <figure className="window">
            <img src="/assets/img/steel-interior.jpg" width="1600" height="1067" loading="lazy" alt="Interior with floor-to-ceiling steel-framed windows, a floating timber stair and a view out to a pool terrace" />
          </figure>
          <div>
            <p className="kicker">Clients</p>
            <h2 id="voices-title" className="sr-only">In their words</h2>
            <blockquote className="quote-main">
              <p>They told us not to list it. Three weeks later we had two offers from families who had been waiting years for exactly our street.</p>
              <cite>Sellers, Belle Haven, 2025</cite>
            </blockquote>
            <div className="quote-row">
              <blockquote>
                <p>Honor found us a house that was never for sale. The retainer came back to us at closing, as promised.</p>
                <cite>Buyers, Old Greenwich, 2024</cite>
              </blockquote>
              <blockquote>
                <p>Settling my mother's estate was hard. Selling her house, with Julian, was not.</p>
                <cite>Executor, Darien, 2025</cite>
              </blockquote>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section className="section band-stone" id="valuation" aria-labelledby="valuation-title">
      <div className="container cta-grid">
        <div>
          <p className="kicker">Private valuation</p>
          <h2 id="valuation-title">Know what your house is worth, <span className="accent">quietly.</span></h2>
          <p className="lead">A principal visits, measures, and sends a written opinion of value within ten working days. No listing agreement, no obligation, no sign on the lawn.</p>
          <div className="btn-row">
            <a className="btn btn-primary" href="/contact/">Request a valuation</a>{' '}
            <a className="btn btn-ghost" href="tel:+12035550148">+1 (203) 555 0148</a>
          </div>
        </div>
        <div className="offices">
          <div className="office"><h3>Greenwich</h3><p>214 Greenwich Avenue<br />Greenwich, CT 06830<br /><a href="tel:+12035550148">(203) 555 0148</a></p></div>
          <div className="office"><h3>Westport</h3><p>9 Church Lane<br />Westport, CT 06880<br /><a href="tel:+12035550172">(203) 555 0172</a></p></div>
        </div>
      </div>
    </section>
  </main>
  );
}
