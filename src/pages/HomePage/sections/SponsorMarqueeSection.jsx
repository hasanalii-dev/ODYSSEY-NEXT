import React from 'react';
import './SponsorMarqueeSection.css';

const SPONSORS = [
  {
    id: 'sponsor-layer2',
    name: 'Official Partner',
    logoSrc:
      'https://res.cloudinary.com/poxpgjmw/image/upload/f_auto,q_auto/v1796385061/Layer_2_qyepoi.png',
  },
  {
    id: 'sponsor-aurora-bliss',
    name: 'Aurora Bliss',
    logoSrc:
      'https://res.cloudinary.com/poxpgjmw/image/upload/f_auto,q_auto/v1796385061/Aurora_Bliss_skq47h.png',
  },
  {
    id: 'sponsor-tariq-book-store',
    name: 'Tariq Book Store',
    logoSrc:
      'https://res.cloudinary.com/poxpgjmw/image/upload/f_auto,q_auto/v1796385060/Tariq_book_store_t0zw3b.png',
  },
  {
    id: 'sponsor-chapter-1-toys',
    name: 'Chapter 1 Toys',
    logoSrc:
      'https://res.cloudinary.com/poxpgjmw/image/upload/f_auto,q_auto/v1796385060/Chapter_1_Toys_xvshyh.png',
  },
  {
    id: 'sponsor-al-gaba',
    name: 'Al Gaba',
    logoSrc:
      'https://res.cloudinary.com/poxpgjmw/image/upload/f_auto,q_auto/v1796385060/Al_gaba_jkjj0m.png',
  },
  {
    id: 'sponsor-arts-bluebird',
    name: 'Arts Bluebird',
    logoSrc:
      'https://res.cloudinary.com/poxpgjmw/image/upload/f_auto,q_auto/v1796385059/Arts_Bluebird_xewdzu.png',
  },
  {
    id: 'sponsor-gobis-paints',
    name: "Gobi's Paints",
    logoSrc:
      'https://res.cloudinary.com/poxpgjmw/image/upload/f_auto,q_auto/v1796385060/gobis-paints_useyka.png',
  },
  {
    id: 'sponsor-bounce',
    name: 'Bounce',
    logoSrc:
      'https://res.cloudinary.com/poxpgjmw/image/upload/f_auto,q_auto/v1796385060/Bounce_ty2kyt.png',
  },
  {
    id: 'sponsor-acelabs',
    name: 'AceLabs',
    logoSrc:
      'https://res.cloudinary.com/poxpgjmw/image/upload/f_auto,q_auto/v1796385059/AceLabs_Transparent_acjos6.png',
  },
];

const SponsorLogoChip = ({ sponsor }) => (
  <div className="sponsor-logo-card" title={sponsor.name}>
    <img
      src={sponsor.logoSrc}
      alt={sponsor.name}
      className="sponsor-logo-img"
      loading="eager"
    />
  </div>
);

export const SponsorMarqueeSection = () => {
  return (
    <section
      id="sponsors"
      className="sponsor-marquee-section"
      aria-label="Official Sponsors and Brand Partners"
    >
      <div className="sponsor-marquee-header">
        <div className="sponsor-eyebrow-pill">
          <span className="sponsor-eyebrow-text">
            PROUDLY SUPPORTED BY &bull; OFFICIAL SPONSORS
          </span>
        </div>
      </div>

      <div className="sponsor-marquee-viewport">
        <div className="sponsor-marquee-track">
          {/* Track Set 1 */}
          <div className="sponsor-marquee-group">
            {SPONSORS.map((sponsor) => (
              <SponsorLogoChip key={`s1-${sponsor.id}`} sponsor={sponsor} />
            ))}
          </div>

          {/* Track Set 2 (seamless infinite loop) */}
          <div className="sponsor-marquee-group" aria-hidden="true">
            {SPONSORS.map((sponsor) => (
              <SponsorLogoChip key={`s2-${sponsor.id}`} sponsor={sponsor} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
