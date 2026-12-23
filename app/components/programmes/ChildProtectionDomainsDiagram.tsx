import { content } from '../../lib/siteContent';

const domainCircles = [
  [285, 66], [415, 120], [469, 250], [415, 380],
  [285, 434], [155, 380], [101, 250], [155, 120],
];

const domainLabels = [
  { x: 285, y: 62, lines: ['Capacity of', 'family'] },
  { x: 415, y: 108, lines: ['Capable &', 'coordinated', 'services'] },
  { x: 469, y: 229, lines: ['Links between', 'national', 'systems &', 'communities'] },
  { x: 415, y: 359, lines: ['Child and', 'community-led', 'prevention and', 'response'], lineHeight: 17, small: true },
  { x: 285, y: 430, lines: ['Policy &', 'legislation'] },
  { x: 155, y: 377, lines: ['Data &', 'evidence'] },
  { x: 101, y: 238, lines: ['Mobilising', 'adequate', 'resourcing'] },
  { x: 155, y: 117, lines: ['Social norms', '& practices'] },
];

export default function ChildProtectionDomainsDiagram() {
  return (
    <svg
      className="domains-diagram"
      viewBox="0 0 570 500"
      role="img"
      aria-label={`Eight domains of child protection systems surrounding outcomes for children: ${content.protectionDomains.join(', ')}`}
    >
      <circle cx="285" cy="250" r="184" fill="none" stroke="#bfd5be" strokeWidth="12" />
      <g fill="#009541">
        {domainCircles.map(([cx, cy]) => (
          <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="60" />
        ))}
      </g>
      <circle cx="285" cy="250" r="74" fill="#cffe18" />

      <g className="domains-diagram-labels" fill="#fff" textAnchor="middle">
        {domainLabels.map(({ x, y, lines, lineHeight = 18, small }) => (
          <text key={`${x}-${y}`} x={x} y={y} className={small ? 'domains-diagram-label-small' : undefined}>
            {lines.map((line, index) => (
              <tspan key={line} x={x} dy={index === 0 ? undefined : lineHeight}>
                {line}
              </tspan>
            ))}
          </text>
        ))}
      </g>
      <text className="domains-diagram-center" x="285" y="236" fill="#176d39" textAnchor="middle">
        <tspan x="285">Outcomes</tspan>
        <tspan x="285" dy="22">for</tspan>
        <tspan x="285" dy="22">children</tspan>
      </text>
    </svg>
  );
}
