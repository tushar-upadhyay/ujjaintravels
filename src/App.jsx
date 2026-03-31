import { useState } from "react";

const airbnbUrl = "https://www.airbnb.co.in/rooms/1637067951506008823";
const whatsappNumber = "+917224008629";
const whatsappUrl = "https://wa.me/917224008629";

const galleryImages = [
  {
    src: "https://a0.muscache.com/im/pictures/hosting/Hosting-1637067951506008823/original/06f34376-8411-4494-9651-f61d37593366.jpeg",
    alt: "Karuna Homestay room and stay view",
  },
  {
    src: "https://a0.muscache.com/im/pictures/hosting/Hosting-1637067951506008823/original/105af8ae-baef-4751-b5b5-0bf6a321f2d7.jpeg",
    alt: "Karuna Homestay interior view",
  },
  {
    src: "https://a0.muscache.com/im/pictures/hosting/Hosting-1637067951506008823/original/6fa7fcc9-feff-45e5-99a4-11542e99259f.jpeg",
    alt: "Karuna Homestay bedroom view",
  },
  {
    src: "https://a0.muscache.com/im/pictures/hosting/Hosting-1637067951506008823/original/746a9007-2412-4810-8d99-bb14a26afe01.jpeg",
    alt: "Karuna Homestay guest area",
  },
  {
    src: "https://a0.muscache.com/im/pictures/hosting/Hosting-1637067951506008823/original/95cd4412-ab0c-482e-ada5-365436ba57ae.jpeg",
    alt: "Karuna Homestay property detail",
  },
  {
    src: "https://a0.muscache.com/im/pictures/hosting/Hosting-1637067951506008823/original/e34e939b-e564-4c3e-8e82-9248b7a93f6d.jpeg",
    alt: "Karuna Homestay accommodation detail",
  },
];

const stayHighlights = [
  {
    title: "Simple, restful rooms",
    description:
      "Clean, peaceful accommodation for guests visiting Mahakaleshwar and nearby sacred sites.",
  },
  {
    title: "Family-friendly comfort",
    description:
      "Suitable for short religious trips, weekend stays, and extended local sightseeing plans.",
  },
  {
    title: "Easy planning",
    description:
      "Use the stay as your base while coordinating darshan schedules and nearby excursions.",
  },
];

const services = [
  {
    title: "Omkareshwar Day Trip",
    tag: "Popular",
    description:
      "A dedicated package for guests who want to combine their Ujjain stay with a visit to Omkareshwar Jyotirlinga.",
    points: [
      "Best for pilgrims and family travelers",
      "Flexible trip planning support",
      "Can be paired with temple-focused itineraries",
    ],
    featured: true,
  },
  {
    title: "Ujjain Local Sightseeing",
    description:
      "Structured local visits covering temples, ghats, and key spiritual landmarks around the city.",
    points: [
      "Half-day and full-day options",
      "Suitable for first-time visitors",
      "Comfortable pace for families",
    ],
  },
  {
    title: "Custom Religious Itinerary",
    description:
      "Plan a more personal visit around darshan timing, nearby places, and your group's schedule.",
    points: [
      "Built around your stay duration",
      "Ideal for small groups",
      "Can expand into future booking flows",
    ],
  },
];

const experiencePanels = [
  {
    title: "Religious theme with a premium feel",
    description:
      "The website uses saffron, sandstone, deep maroon, and temple-inspired textures so the brand feels rooted in Ujjain.",
  },
  {
    title: "Ready for future bookings",
    description:
      "The content already separates stay details from package details, which makes adding direct online booking easier later.",
  },
  {
    title: "Clear guest journey",
    description:
      "Visitors can quickly understand where they will stay, which nearby places they can visit, and how to book now using Airbnb.",
  },
];

const stats = [
  {
    title: "Ujjain",
    description: "Stay close to one of India's most revered spiritual destinations.",
  },
  {
    title: "Omkareshwar",
    description: "Add a convenient nearby pilgrimage visit to your stay plan.",
  },
  {
    title: "Local Tours",
    description: "Temple circuits, ghat visits, and city sightseeing packages.",
  },
];

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="page-shell">
      <header className="site-header">
        <nav className="nav container">
          <a className="brand" href="#top">
            <span className="brand-mark">ॐ</span>
            <span className="brand-copy">
              <strong>Karuna Homestay</strong>
              <small>travelujjain.in</small>
            </span>
          </a>

          <button
            className="menu-toggle"
            type="button"
            aria-expanded={menuOpen}
            aria-controls="nav-links"
            onClick={() => setMenuOpen((value) => !value)}
          >
            Menu
          </button>

          <div className={`nav-links ${menuOpen ? "is-open" : ""}`} id="nav-links">
            <a href="#stay" onClick={() => setMenuOpen(false)}>
              Stay
            </a>
            <a href="#services" onClick={() => setMenuOpen(false)}>
              Packages
            </a>
            <a href="#experience" onClick={() => setMenuOpen(false)}>
              Experience
            </a>
            <a href="#contact" onClick={() => setMenuOpen(false)}>
              Contact
            </a>
            <a
              className="button button-small"
              href={airbnbUrl}
              target="_blank"
              rel="noreferrer"
            >
              Book on Airbnb
            </a>
          </div>
        </nav>
      </header>

      <main id="top">
        <section className="hero">
          <div className="container hero-grid">
            <div className="hero-copy">
              <p className="eyebrow">Sacred stay in the city of Mahakal</p>
              <h1>Host your Ujjain visit in a calm, devotional, and family-friendly home.</h1>
              <p className="hero-text">
                travelujjain.in brings together Karuna Homestay, temple visits, spiritual journeys, and
                relaxed family travel. Stay comfortably in Ujjain and add guided trips to Omkareshwar plus
                curated local sightseeing packages.
              </p>
              <div className="hero-actions">
                <a className="button" href={airbnbUrl} target="_blank" rel="noreferrer">
                  View Airbnb Listing
                </a>
                <a className="button button-whatsapp" href={whatsappUrl} target="_blank" rel="noreferrer">
                  WhatsApp Now
                </a>
                <a className="button button-secondary" href="#services">
                  Explore Travel Packages
                </a>
              </div>
              <div className="hero-note">
                <span>Direct online booking can be added later.</span>
                <span>For now, bookings are handled through Airbnb.</span>
              </div>
            </div>

            <div className="hero-card">
              <div className="hero-card-frame">
                <p className="card-kicker">Spiritual Travel, Made Easy</p>
                <ul className="feature-list">
                  <li>Comfortable stay base for Mahakaleshwar darshan</li>
                  <li>Omkareshwar trip coordination available</li>
                  <li>Local Ujjain sightseeing support</li>
                  <li>Suitable for families, couples, and small groups</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className="stats container">
          {stats.map((item) => (
            <article key={item.title}>
              <strong>{item.title}</strong>
              <span>{item.description}</span>
            </article>
          ))}
        </section>

        <section className="section container" id="stay">
          <div className="section-heading">
            <p className="eyebrow">The Stay</p>
            <h2>A warm Ujjain home designed for peace after temple visits and day trips.</h2>
          </div>
          <div className="cards three-up">
            {stayHighlights.map((item) => (
              <article className="card" key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section container" id="gallery">
          <div className="section-heading">
            <p className="eyebrow">Gallery</p>
            <h2>Preview the property before guests move to Airbnb for booking.</h2>
          </div>
          <div className="gallery-grid">
            {galleryImages.map((image) => (
              <figure className="gallery-card" key={image.src}>
                <img src={image.src} alt={image.alt} loading="lazy" />
              </figure>
            ))}
          </div>
        </section>

        <section className="section section-highlight" id="services">
          <div className="container">
            <div className="section-heading">
              <p className="eyebrow">Travel Services</p>
              <h2>Offer more than a room with curated spiritual and local travel packages.</h2>
            </div>
            <div className="cards service-grid">
              {services.map((service) => (
                <article
                  className={`service-card ${service.featured ? "featured" : ""}`}
                  key={service.title}
                >
                  {service.tag ? <p className="service-tag">{service.tag}</p> : null}
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                  <ul>
                    {service.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section container" id="experience">
          <div className="section-heading">
            <p className="eyebrow">Why Guests Choose This</p>
            <h2>A devotional atmosphere with practical travel value.</h2>
          </div>
          <div className="experience-layout">
            {experiencePanels.map((panel) => (
              <article className="experience-panel" key={panel.title}>
                <h3>{panel.title}</h3>
                <p>{panel.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section booking-strip">
          <div className="container booking-strip-inner">
            <div>
              <p className="eyebrow">Booking</p>
              <h2>Accept reservations through Airbnb today and expand later.</h2>
            </div>
            <a className="button" href={airbnbUrl} target="_blank" rel="noreferrer">
              Open Airbnb Listing
            </a>
          </div>
        </section>
      </main>

      <footer className="site-footer" id="contact">
        <div className="container footer-grid">
          <div>
            <p className="eyebrow">Karuna Homestay</p>
            <p>travelujjain.in for peaceful accommodation in Ujjain with nearby pilgrimage and sightseeing support.</p>
          </div>
          <div>
            <p className="footer-title">Suggested contact details</p>
            <p>WhatsApp: {whatsappNumber}</p>
            <p>
              Chat directly:{" "}
              <a className="footer-link" href={whatsappUrl} target="_blank" rel="noreferrer">
                wa.me/917224008629
              </a>
            </p>
          </div>
          <div>
            <p className="footer-title">Website</p>
            <p>Domain: travelujjain.in</p>
            <p>The website points to your live Airbnb listing for bookings.</p>
          </div>
        </div>
        <p className="copyright">© {new Date().getFullYear()} travelujjain.in | Karuna Homestay Ujjain. All rights reserved.</p>
      </footer>
    </div>
  );
}
