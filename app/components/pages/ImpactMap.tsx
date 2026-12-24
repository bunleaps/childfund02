import provincePaths from '../../data/cambodia-provinces.json';

// Match the province list previously shown on the impact page to the IDs in
// the Cambodia SVG supplied for this project.
const highlightedProvinces = [
  { id: 'KH-2', name: 'Battambang' },
  { id: 'KH-10', name: 'Kratie' },
  { id: 'KH-14', name: 'Prey Veng' },
  { id: 'KH-15', name: 'Pursat' },
  { id: 'KH-6', name: 'Kampong Thom' },
  { id: 'KH-3', name: 'Kampong Cham' },
  { id: 'KH-4', name: 'Kampong Chhnang' },
  { id: 'KH-8', name: 'Kandal' },
  { id: 'KH-21', name: 'Takeo' },
  { id: 'KH-18', name: 'Sihanoukville' },
  { id: 'KH-16', name: 'Ratanakiri' },
  { id: 'KH-17', name: 'Siem Reap' },
  { id: 'KH-19', name: 'Stung Treng' },
];

const highlightedIds = new Set(highlightedProvinces.map(({ id }) => id));

export default function ImpactMap() {
  return (
    <figure className="impact-map">
      <svg
        className="impact-map-graphic"
        viewBox="0 0 654.53528 600.52826"
        role="img"
        aria-labelledby="impact-map-title impact-map-description"
      >
        <title id="impact-map-title">ChildFund Cambodia impact provinces</title>
        <desc id="impact-map-description">
          Map of Cambodia with {highlightedProvinces.length} provinces highlighted in green.
          Their names are listed below the map.
        </desc>
        {provincePaths.map(({ id, d }) => (
          <path
            key={id}
            d={d}
            className={highlightedIds.has(id) ? 'impact-map-highlight' : 'impact-map-other'}
          />
        ))}
      </svg>
      <figcaption className="impact-map-caption">
        <p className="impact-map-legend"><span aria-hidden="true" />Highlighted provinces</p>
        <ul className="impact-province-list">
          {highlightedProvinces.map(({ id, name }) => <li key={id}>{name}</li>)}
        </ul>
      </figcaption>
    </figure>
  );
}
