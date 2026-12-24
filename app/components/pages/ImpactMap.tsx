import provincePaths from '../../data/cambodia-provinces.json';

// Match the province list previously shown on the impact page to the IDs in
// the Cambodia SVG supplied for this project.
// Pin positions are interior points in the SVG viewBox, not office addresses.
const highlightedProvinces = [
  { id: 'KH-2', name: 'Battambang', pin: [107, 220] },
  { id: 'KH-10', name: 'Kratie', pin: [468, 229] },
  { id: 'KH-14', name: 'Prey Veng', pin: [371, 386] },
  { id: 'KH-15', name: 'Pursat', pin: [200, 283] },
  { id: 'KH-6', name: 'Kampong Thom', pin: [359, 235] },
  { id: 'KH-3', name: 'Kampong Cham', pin: [346, 341] },
  { id: 'KH-4', name: 'Kampong Chhnang', pin: [272, 315] },
  { id: 'KH-8', name: 'Kandal', pin: [337, 415] },
  { id: 'KH-21', name: 'Takeo', pin: [304, 466] },
  { id: 'KH-18', name: 'Sihanoukville', pin: [183, 497] },
  { id: 'KH-16', name: 'Ratanakiri', pin: [585, 120] },
  { id: 'KH-17', name: 'Siem Reap', pin: [195, 132] },
  { id: 'KH-19', name: 'Stung Treng', pin: [445, 142] },
];

const highlightedIds = new Set(highlightedProvinces.map(({ id }) => id));

export default function ImpactMap() {
  return (
    <figure className="impact-map">
      <figcaption className="impact-map-caption">
        <span className="impact-map-swatch" aria-hidden="true" />
        Highlighted provinces
      </figcaption>
      <ul className="impact-province-list" aria-label="Highlighted province names">
        {highlightedProvinces.map(({ id, name }) => <li key={id}>{name}</li>)}
      </ul>
      <svg
        className="impact-map-graphic"
        viewBox="0 0 654.53528 600.52826"
        role="img"
        aria-labelledby="impact-map-title impact-map-description"
      >
        <title id="impact-map-title">ChildFund Cambodia impact provinces</title>
        <desc id="impact-map-description">
          Map of Cambodia with {highlightedProvinces.length} provinces highlighted in green
          and marked with pins. Their names are listed above the map.
        </desc>
        {provincePaths.map(({ id, d }) => (
          <path
            key={id}
            d={d}
            className={highlightedIds.has(id) ? 'impact-map-highlight' : 'impact-map-other'}
          />
        ))}
        {highlightedProvinces.map(({ id, pin }) => (
          <g
            key={`${id}-pin`}
            className="impact-map-pin"
            transform={`translate(${pin[0]} ${pin[1]})`}
            aria-hidden="true"
          >
            <path d="M0-14c-7 0-12 5.2-12 12 0 6.4 7.6 14.1 12 18 4.4-3.9 12-11.6 12-18 0-6.8-5-12-12-12Z" />
            <circle cy="-2" r="3.2" />
          </g>
        ))}
      </svg>
    </figure>
  );
}
