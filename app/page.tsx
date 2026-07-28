/* eslint-disable @next/next/no-img-element */

const assetPrefix = process.env.NEXT_PUBLIC_ASSET_PREFIX ?? "";

const capabilities = [
  {
    number: "01",
    title: "Design Build",
    copy: "One accountable team from early planning through construction, with design and field decisions coordinated around your goals.",
  },
  {
    number: "02",
    title: "Construction Management",
    copy: "Experienced leadership, practical scheduling, and transparent coordination for projects with many moving parts.",
  },
  {
    number: "03",
    title: "Stipulated Price",
    copy: "A defined scope, competitive pricing, and disciplined execution for owners who need cost certainty before work begins.",
  },
  {
    number: "04",
    title: "Renovations & Additions",
    copy: "Commercial renovations, tenant improvements, modular additions, and occupied-space upgrades delivered with minimal disruption.",
  },
  {
    number: "05",
    title: "Building Upgrades",
    copy: "Core building improvements and energy-efficiency work that extend asset life and improve day-to-day performance.",
  },
  {
    number: "06",
    title: "Site Improvements",
    copy: "Exterior, access, and site work coordinated as part of a complete construction plan for your property.",
  },
];

const projects = [
  {
    image: `${assetPrefix}/images/russpet/project-modular.jpg`,
    alt: "Crane installing a modular classroom addition at an Alberta school",
    category: "Education",
    title: "Modular Classroom Additions",
    copy: "Coordinated delivery and installation for active institutional sites.",
  },
  {
    image: `${assetPrefix}/images/russpet/project-exterior.jpg`,
    alt: "Commercial wood-frame project under construction in Alberta",
    category: "Commercial",
    title: "Ground-Up Construction",
    copy: "Experienced field management from structure through completion.",
  },
  {
    image: `${assetPrefix}/images/russpet/project-interior.jpg`,
    alt: "Completed commercial building project in Alberta",
    category: "Building Upgrades",
    title: "Renovations & Improvements",
    copy: "Practical upgrades that improve how buildings look, work, and perform.",
  },
];

const schema = {
  "@context": "https://schema.org",
  "@type": "GeneralContractor",
  name: "Russpet Construction Ltd.",
  foundingDate: "2013",
  telephone: "+1-403-291-4404",
  email: "reception@russpet.com",
  address: {
    "@type": "PostalAddress",
    streetAddress: "4734 14 Street NE",
    addressLocality: "Calgary",
    addressRegion: "AB",
    postalCode: "T2E 6L7",
    addressCountry: "CA",
  },
  areaServed: {
    "@type": "AdministrativeArea",
    name: "Alberta",
  },
  description:
    "Calgary commercial general contractor providing design-build, construction management, renovations, additions, tenant improvements, and building upgrades across Alberta.",
};

export default function Home() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      <div className="preview-bar">
        <span>Website concept preview</span>
        <span>Prepared for Russpet Construction Ltd.</span>
      </div>

      <header className="site-header">
        <a className="brand" href="#top" aria-label="Russpet Construction home">
          <img
            src={`${assetPrefix}/images/russpet/logo.jpg`}
            alt="Russpet Construction Ltd."
            width={259}
            height={96}
          />
        </a>
        <nav aria-label="Primary navigation">
          <a href="#capabilities">Capabilities</a>
          <a href="#experience">Experience</a>
          <a href="#about">About</a>
        </nav>
        <a className="button button-dark header-cta" href="mailto:reception@russpet.com?subject=Project%20inquiry">
          Discuss your project
        </a>
      </header>

      <section className="hero" id="top">
        <img
          className="hero-image"
          src={`${assetPrefix}/images/russpet/project-modular.jpg`}
          alt="Russpet Construction coordinating a modular classroom installation"
        />
        <div className="hero-shade" />
        <div className="hero-content">
          <p className="eyebrow light">Commercial General Contractor / Calgary, Alberta</p>
          <h1>Commercial construction.<br />Built on integrity.</h1>
          <p className="hero-copy">
            From design-build and tenant improvements to institutional additions and complex site work, Russpet brings experienced leadership to every phase.
          </p>
          <div className="hero-actions">
            <a className="button button-gold" href="mailto:reception@russpet.com?subject=Project%20inquiry">Discuss your project</a>
            <a className="text-link light-link" href="#capabilities">View capabilities</a>
          </div>
        </div>
        <div className="hero-proof" aria-label="Company highlights">
          <div><strong>2013</strong><span>Established in Calgary</span></div>
          <div><strong>30+</strong><span>Years of leadership experience</span></div>
          <div><strong>Alberta</strong><span>Commercial and institutional work</span></div>
        </div>
      </section>

      <section className="intro section-shell" id="about">
        <div>
          <p className="eyebrow">Experienced. Practical. Accountable.</p>
          <h2>A general contractor built for complex work.</h2>
        </div>
        <div className="intro-copy">
          <p>
            Russpet Construction Ltd. is a Calgary-based commercial contractor serving owners, facility teams, architects, and public-sector organizations across Alberta.
          </p>
          <p>
            Led by Russell Peterson, the company pairs more than three decades of Alberta construction experience with direct communication and hands-on project leadership.
          </p>
        </div>
      </section>

      <section className="capabilities" id="capabilities">
        <div className="section-shell section-heading">
          <p className="eyebrow">Capabilities</p>
          <h2>One team. Multiple ways to build.</h2>
        </div>
        <div className="capability-list section-shell">
          {capabilities.map((capability) => (
            <article className="capability-row" key={capability.title}>
              <span className="capability-number">{capability.number}</span>
              <h3>{capability.title}</h3>
              <p>{capability.copy}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="experience" id="experience">
        <div className="section-shell section-heading split-heading">
          <div>
            <p className="eyebrow">Project Experience</p>
            <h2>Built for the way Alberta works.</h2>
          </div>
          <p>
            Education, commercial, retail, government, and occupied facilities all demand careful planning. Russpet brings the field experience to keep work moving.
          </p>
        </div>
        <div className="project-grid section-shell">
          {projects.map((project) => (
            <article className="project" key={project.title}>
              <div className="project-image-wrap">
                <img src={project.image} alt={project.alt} />
              </div>
              <p className="project-category">{project.category}</p>
              <h3>{project.title}</h3>
              <p>{project.copy}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="testimonial">
        <div className="section-shell testimonial-grid">
          <p className="eyebrow light">Trusted Project Partner</p>
          <blockquote>
            “Russpet Construction has been our preferred contractor for the past four years. They consistently deliver quality work while meeting the needs of active school environments.”
          </blockquote>
          <p className="attribution">Dave Lunn<br /><span>Director of Facilities, Christ the Redeemer Catholic Schools</span></p>
        </div>
      </section>

      <section className="contact">
        <div className="section-shell contact-grid">
          <div>
            <p className="eyebrow">Start a Conversation</p>
            <h2>Bring us your next project.</h2>
            <p>Tell us what you are planning, where the project stands, and what a successful outcome looks like.</p>
            <a className="button button-dark" href="mailto:reception@russpet.com?subject=Project%20inquiry">Discuss your project</a>
          </div>
          <address>
            <div><span>Phone</span><a href="tel:+14032914404">403-291-4404</a></div>
            <div><span>Email</span><a href="mailto:reception@russpet.com">reception@russpet.com</a></div>
            <div><span>Office</span><p>4734 14 Street NE<br />Calgary, AB T2E 6L7</p></div>
          </address>
        </div>
      </section>

      <footer>
        <div className="section-shell footer-grid">
          <img src={`${assetPrefix}/images/russpet/logo.jpg`} alt="Russpet Construction Ltd." width={216} height={80} />
          <p>Commercial construction across Alberta.</p>
          <p>Concept website prepared for Russpet Construction Ltd.</p>
        </div>
      </footer>
    </main>
  );
}
