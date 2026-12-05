import site from "./site.config";
import CatalogueAndInquiry from "./CatalogueAndInquiry";
import Reveal from "./Reveal";

const waLink = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(
  "Hello Anand Creations, I'd like to discuss a wholesale order."
)}`;

export default function Home() {
  return (
    <>
      <Reveal />
      <header className="nav">
        <div className="wrap nav-inner">
          <a href="#top" className="brand">
            <span className="crest" aria-hidden="true"></span>
            <span className="brand-name">Anand Creations</span>
            <span className="brand-est">Est. {site.founded}</span>
          </a>
          <nav className="nav-links">
            <a href="#collections">Collections</a>
            <a href="#catalogue">Catalogue</a>
            <a href="#capabilities">Capabilities</a>
            <a href="#awards">Awards</a>
            <a href="#heritage">Heritage</a>
            <a href="#inquire" className="nav-cta">Request a quote</a>
          </nav>
        </div>
      </header>

      <main id="top">
        {/* HERO */}
        <section className="hero">
          <div className="wrap hero-grid">
            <div className="hero-copy">
              <p className="eyebrow">Manufacturer &amp; exporter · {site.city}</p>
              <h1>
                Kashmiri chain-stitch &amp; hand-knotted carpets,
                <br />
                <em>made for the world&rsquo;s homes.</em>
              </h1>
              <p className="lede">
                Hand chain-stitched rugs, runners and cushion covers, and
                hand-knotted carpets in silk, wool and cotton-silk, for importers,
                brands and retailers since {site.founded}.
              </p>
              <div className="hero-ctas">
                <a href="#catalogue" className="btn btn-dark">View the catalogue</a>
                <a href="#inquire" className="btn btn-line">Request a quote</a>
              </div>
            </div>
            <figure className="hero-art">
              <div className="arch">
                <img src="/images/hero.jpg" alt="Anand Creations chain-stitch rugs and cushion covers displayed at a trade fair" />
              </div>
            </figure>
          </div>
        </section>

        {/* CREDENTIALS */}
        <section className="creds">
          <div className="wrap creds-grid">
            <div>
              <strong>Since {site.founded}</strong>
              <span>Founded and led by {site.founder}</span>
            </div>
            <div>
              <strong>Award-winning</strong>
              <span>CEPC highest export performance 2007-08 &amp; 2008-09; Ministry of Textiles award 2011</span>
            </div>
            <div>
              <strong>Your designs</strong>
              <span>Custom artwork, colours and private label</span>
            </div>
            <div>
              <strong>Samples first</strong>
              <span>Approve quality before bulk production</span>
            </div>
          </div>
        </section>

        {/* COLLECTIONS */}
        <section id="collections" className="section">
          <div className="wrap">
            <p className="eyebrow">Collections</p>
            <h2>Chain-stitch and carpets for every range.</h2>
            <div className="collections">
              <a href="#catalogue" className="coll">
                <img src="/catalogue/ac-101.jpg" alt="" />
                <div><h3>Modern &amp; graphic</h3><p>Lattices, brushstrokes, landscapes and colour-block shapes for contemporary ranges.</p></div>
              </a>
              <a href="#catalogue" className="coll">
                <img src="/catalogue/ac-201.jpg" alt="" />
                <div><h3>Botanical &amp; folk</h3><p>Bold, illustrative florals, birds and bright suzani blooms.</p></div>
              </a>
              <a href="#catalogue" className="coll">
                <img src="/catalogue/ac-303.jpg" alt="" />
                <div><h3>Heritage Kashmiri</h3><p>Trees of life, paisleys, medallions and suzani rosettes.</p></div>
              </a>
              <a href="#catalogue" className="coll">
                <img src="/catalogue/ac-511.jpg" alt="" />
                <div><h3>Runners &amp; rounds</h3><p>Hallway runners and round rugs, plus kilim and tribal geometrics.</p></div>
              </a>
              <a href="#catalogue" className="coll">
                <img src="/catalogue/ac-801.jpg" alt="" />
                <div><h3>Crewel fabric &amp; curtains</h3><p>Hand crewel embroidery by the metre, made-to-measure curtains and matching cushions.</p></div>
              </a>
              <a href="#catalogue" className="coll">
                <img src="/catalogue/ac-601.jpg" alt="" />
                <div><h3>Hand-knotted carpets</h3><p>Medallion, Kashan and Bokhara carpets in silk, wool and cotton-silk.</p></div>
              </a>
            </div>
          </div>
        </section>

        {/* CATALOGUE + INQUIRY (interactive) */}
        <CatalogueAndInquiry waLink={waLink} />

        {/* CRAFT */}
        <section className="craft">
          <div className="wrap craft-grid">
            <div className="craft-copy">
              <p className="eyebrow light">The craft</p>
              <h2>Every line is drawn with a hook, one loop at a time.</h2>
              <p>
                Chain-stitch, or <em>aari</em>, is worked with a fine hooked needle.
                Our artisans fill the whole surface in tight rows of wool loops,
                which gives the colour its depth and the rug its soft, embossed hand.
              </p>
              <p>
                Designs are printed onto a cotton base from carved blocks, then
                stitched freehand by artisan families in Kashmir, many of whom have
                passed the craft down for generations. A single rug can take several weeks.
              </p>
              <p>
                Our hand-knotted carpets are tied knot by knot on the loom, in
                silk, wool or cotton-silk, in the density your range calls for.
              </p>
            </div>
            <div className="craft-images">
              <img src="/images/artisans-group.jpg" className="c-wide" alt="Kashmiri artisans hand-embroidering a large crewel piece together" />
              <img src="/images/artisan-master.jpg" className="c-two" alt="A master artisan working chain-stitch by hand with an aari hook" />
              <img src="/images/detail-loops.jpg" className="c-tall" alt="Close-up of tight wool chain-stitch loops filling a medallion" />
              <img src="/images/detail-confetti.jpg" alt="Close-up of colourful wool chain-stitch on the Confetti Circles rug" />
              <img src="/images/detail-mustard.jpg" alt="Close-up of mustard, navy and grey chain-stitch on a cushion cover" />
              <img src="/images/detail-bird-garden.jpg" alt="Close-up of birds and leaves in wool chain-stitch on a saffron rug" />
            </div>
          </div>
        </section>

        {/* CAPABILITIES */}
        <section id="capabilities" className="section">
          <div className="wrap">
            <p className="eyebrow">For importers &amp; brands</p>
            <h2>What we make for you.</h2>
            <div className="caps">
              <div><h3>Exclusive designs</h3><p>Send artwork, a mood board or a trend brief. We turn it into stitch-ready designs and keep them exclusive to you.</p></div>
              <div><h3>Colour matching</h3><p>Yarns dyed to your palette, with colour cards for approval before production.</p></div>
              <div><h3>Any size</h3><p>From small accents and cushions to large area rugs, runners and rounds.</p></div>
              <div><h3>Private label &amp; packing</h3><p>Your labels, swing tags, barcodes and carton markings.</p></div>
              <div><h3>Sampling</h3><p>Physical samples for every new design, so you sign off on quality before bulk.</p></div>
              <div><h3>Export handled</h3><p>Commercial paperwork and shipping arranged from India to your port or door.</p></div>
            </div>

            <ol className="process">
              <li><span>01</span><h4>Brief</h4><p>Designs, sizes, quantities and target price.</p></li>
              <li><span>02</span><h4>Design</h4><p>Artwork and colour cards for approval.</p></li>
              <li><span>03</span><h4>Sample</h4><p>Physical samples sent for sign-off.</p></li>
              <li><span>04</span><h4>Production</h4><p>Stitched by our artisan network in Kashmir.</p></li>
              <li><span>05</span><h4>Inspect &amp; ship</h4><p>Quality check, packing to your spec, dispatch.</p></li>
            </ol>
          </div>
        </section>

        {/* AWARDS */}
        <section id="awards" className="section awards">
          <div className="wrap">
            <p className="eyebrow">Recognition</p>
            <h2>Honoured by India&rsquo;s export councils.</h2>
            <div className="award-grid">
              <figure>
                <img src="/images/award-cepc-2008-09.jpg" alt="CEPC trophy for highest export performance 2008-09 awarded to Anand Creations, New Delhi" />
                <figcaption><strong>Highest Export Performance, 2008-09</strong>Carpet Export Promotion Council (CEPC): hand-knotted woollen chain-stitched rugs, needle point rugs &amp; namdhas.</figcaption>
              </figure>
              <figure>
                <img src="/images/award-cepc-2007-08.jpg" alt="CEPC trophy plaque for highest export performance 2007-08 awarded to Anand Creations, New Delhi" />
                <figcaption><strong>Highest Export Performance, 2007-08</strong>Carpet Export Promotion Council (CEPC): handmade woollen chain-stitched rugs, needle point rugs &amp; namdhas.</figcaption>
              </figure>
              <figure>
                <img src="/images/award-textrends-2011.jpg" alt="Ministry of Textiles Bronze Trophy certificate for Best Display, Carpets, Tex-Trends India 2011" />
                <figcaption><strong>Bronze Trophy, Best Display (Carpets)</strong>Tex-Trends India 2011, Ministry of Textiles, Government of India.</figcaption>
              </figure>
              <figure>
                <img src="/images/award-ceremony-2011.jpg" alt="Receiving the Best Display award at Tex-Trends India 2011 in New Delhi" />
                <figcaption><strong>Tex-Trends India 2011</strong>Receiving the Best Display award at Pragati Maidan, New Delhi.</figcaption>
              </figure>
              <figure>
                <img src="/images/cepc-feature.jpg" alt={`${site.founder} featured on the Carpet Export Promotion Council homepage, 2017`} />
                <figcaption><strong>Featured by CEPC</strong>{site.founder} on the Carpet Export Promotion Council homepage, 2017.</figcaption>
              </figure>
            </div>
          </div>
        </section>

        {/* HERITAGE */}
        <section id="heritage" className="section heritage">
          <div className="wrap heritage-grid">
            <figure className="expo">
              <div className="expo-grid">
                <img src="/images/expo-booth.jpg" className="wide" alt="Buyers meeting the team at the Anand Creations stand" />
                <img src="/images/expo-rug.jpg" alt="Showing a chain-stitch rug to a buyer at a trade fair" />
                <img src="/images/expo-buyer.jpg" alt="Going through designs with a buyer at the Anand Creations stand" />
                <img src="/images/fair-welcome.jpg" alt={`${site.founder} welcoming a guest at the Anand Creations stand`} />
                <img src="/images/fair-guests.jpg" alt={`${site.founder} with guests at the Anand Creations stand`} />
                <img src="/images/press-ani.jpg" className="wide" alt={`${site.founder} interviewed by ANI at the Anand Creations stand`} />
                <img src="/images/fair-stand-1.jpg" alt="Chain-stitch rugs and cushion covers on display at the Anand Creations stand" />
                <img src="/images/fair-stand-2.jpg" alt="Floral chain-stitch rugs and cushions at the Anand Creations stand" />
                <img src="/images/showroom-1.jpg" alt="Hand-knotted carpets in the showroom" />
                <img src="/images/showroom-2.jpg" alt="Stacks of hand-knotted carpets and rugs in the showroom" />
              </div>
              <figcaption>{site.founder} with buyers and guests at the Anand Creations stand, speaking to ANI at a trade fair, and the carpet showroom.</figcaption>
            </figure>
            <div>
              <p className="eyebrow">Heritage</p>
              <h2>More than 25 years of chain-stitch.</h2>
              <figure className="founder">
                <img src="/images/founder.jpg" alt={`${site.founder}, founder of Anand Creations`} />
                <figcaption><strong>{site.founder}</strong>Founder, Anand Creations</figcaption>
              </figure>
              <p>
                {site.founder} founded Anand Creations in New Delhi in {site.founded}{" "}
                to bring Kashmir&rsquo;s chain-stitch and hand-knotted carpets to buyers abroad. Within a decade
                the company had become one of India&rsquo;s leading chain-stitch
                exporters, and the Carpet Export Promotion Council (CEPC) named it the
                highest export performer for woollen chain-stitched rugs, needle point
                rugs and namdhas in 2007-08 and again in 2008-09.
              </p>
              <p>
                Under his leadership, Anand Creations still works with the same
                artisan families in Kashmir, adding contemporary designs alongside the
                traditional patterns buyers have reordered for years.
              </p>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="wrap footer-grid">
          <div>
            <div className="brand-name">Anand Creations</div>
            <p>Kashmiri chain-stitch rugs, runners and cushion covers, crewel fabric and curtains, and hand-knotted carpets.<br />Manufacturer &amp; exporter since {site.founded}.</p>
          </div>
          <div>
            <p><a href={`mailto:${site.email}`}>{site.email}</a></p>
            {site.phoneDisplay && <p><a href={waLink}>{site.phoneDisplay} (WhatsApp)</a></p>}
            {site.address && <p>{site.address}</p>}
            <p>{site.city}</p>
          </div>
        </div>
        <div className="wrap footer-small">© {new Date().getFullYear()} Anand Creations. Wholesale and trade only.</div>
      </footer>
    </>
  );
}
