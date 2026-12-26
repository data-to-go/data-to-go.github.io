import React from 'react';

const SOURCES = [
  'Websites', 'Mobile Apps', 'Public APIs', 'IoT Devices',
  'PDFs & Docs', 'Scans & Images', 'Logs', 'Blockchain',
];

const GREEN = '#00754a';
const INK = '#000';
const GREY = '#8b9398';
const FONT = 'Inter, "Helvetica Neue", Arial, sans-serif';

// Source boxes end at NX. The circle has an open ring (R) around a locked core (CORE).
const NX = 116;
const CX = 264, CY = 181, R = 84, CORE = 46;
const rowY = (i: number) => 20 + i * 46;

const arc = (y: number) => `M ${NX} ${y} C 158 ${y}, 142 ${CY}, ${CX - R} ${CY}`;
// Starts inside the open ring, never in the core.
const AGENT_PATH = `M ${CX + 65} ${CY} L 383 ${CY}`;
const INSIGHT_PATH = `M 469 ${CY} L 501 ${CY}`;
const arrowhead = (x: number) => `M ${x - 7} ${CY - 5} L ${x} ${CY} L ${x - 7} ${CY + 5}`;

const Particle: React.FC<{ path: string; begin: number; dur: number }> = ({ path, begin, dur }) => (
  <circle r="2.5" fill={GREEN} opacity="0">
    <animateMotion dur={`${dur}s`} begin={`${begin}s`} repeatCount="indefinite" path={path} />
    <animate
      attributeName="opacity" values="0;1;1;0" keyTimes="0;0.08;0.88;1"
      dur={`${dur}s`} begin={`${begin}s`} repeatCount="indefinite"
    />
  </circle>
);

const DataFlowDiagram: React.FC = () => (
  <div className="flow-diagram">
    <svg
      viewBox="0 0 580 395" xmlns="http://www.w3.org/2000/svg" role="img"
      aria-label="Many sources feed one data store. AI agents read its open outer ring and extract insights. The sensitive core is encrypted and the agents have no key to it."
      fontFamily={FONT}
    >
      {SOURCES.map((label, i) => {
        const y = rowY(i);
        const t = i * 0.12;
        return (
          <g key={label} className="flow-source" style={{ animationDelay: `${t}s` }}>
            <rect x="0.5" y={y - 15} width={NX - 0.5} height="30" rx="3" fill="#fbfcfc" stroke={GREY} />
            <text x="12" y={y + 4.5} fill={INK} fontSize="12.5" fontWeight="500">{label}</text>
            <path
              d={arc(y)} fill="none" stroke={GREY} strokeWidth="1.2"
              pathLength="1" strokeDasharray="1" strokeDashoffset="1"
            >
              <animate
                attributeName="stroke-dashoffset" from="1" to="0"
                dur="1s" begin={`${t + 0.25}s`} fill="freeze"
              />
            </path>
            <Particle path={arc(y)} begin={t + 0.85} dur={2.6} />
            <Particle path={arc(y)} begin={t + 2.15} dur={2.6} />
          </g>
        );
      })}

      {/* Pulse */}
      <circle cx={CX} cy={CY} r={R} fill="none" stroke={GREEN} opacity="0">
        <animate attributeName="r" values={`${R};${R + 16}`} dur="3s" repeatCount="indefinite" />
        <animate attributeName="opacity" values="0.3;0" dur="3s" repeatCount="indefinite" />
      </circle>

      {/* Open ring */}
      <circle cx={CX} cy={CY} r={R} fill="#dbe8e3" stroke={GREEN} strokeWidth="1.5" />
      <text x={CX} y={CY - 59} textAnchor="middle" fill={GREEN} fontSize="16" fontWeight="700">DATA</text>

      {/* Locked core */}
      <circle cx={CX} cy={CY} r={CORE} fill={INK} stroke="#fbfcfc" strokeWidth="4" />
      <g transform={`translate(${CX} ${CY - 12})`}>
        <path d="M -6 0 V -6 A 6 6 0 0 1 6 -6 V 0" fill="none" stroke="#fff" strokeWidth="2.2" />
        <rect x="-10" y="-1" width="20" height="15" rx="2" fill="#fff" />
      </g>
      <text x={CX} y={CY + 21} textAnchor="middle" fill="#fff" fontSize="12" fontWeight="600">Sensitive</text>

      {/* AI agents read the ring and produce insights */}
      <path d={AGENT_PATH} stroke={GREY} strokeWidth="1.2" fill="none" />
      <circle cx={CX + 65} cy={CY} r="3.5" fill={GREY} />
      <Particle path={AGENT_PATH} begin={1.6} dur={1.6} />
      <Particle path={INSIGHT_PATH} begin={2.4} dur={1.6} />
      <path d={INSIGHT_PATH} stroke={GREY} strokeWidth="1.2" fill="none" />
      <path d={`${arrowhead(383)} ${arrowhead(501)}`} stroke={GREY} strokeWidth="1.2" fill="none" />
      <g textAnchor="middle" fontSize="13.5" fontWeight="600">
        <rect x="384" y={CY - 23} width="84" height="46" rx="3" fill={GREEN} />
        <text x="426" y={CY + 5} fill="#fff">AI agents</text>
        <rect x="502.5" y={CY - 23} width="76.5" height="46" rx="3" fill="#fbfcfc" stroke={GREEN} strokeWidth="1.5" />
        <text x="541" y={CY + 5} fill={INK}>Insights</text>
      </g>

      {/* Key to the two layers */}
      <g fontSize="12.5" fill={INK}>
        <circle cx="190" cy="315" r="6" fill="#dbe8e3" stroke={GREEN} strokeWidth="1.5" />
        <text x="205" y="319.5"><tspan fontWeight="700">Open data:</tspan> AI agents can read it</text>
        <circle cx="190" cy="341" r="6.5" fill={INK} />
        <text x="205" y="345.5"><tspan fontWeight="700">Sensitive data:</tspan> encrypted, agents have no key</text>
      </g>
    </svg>
  </div>
);

export default DataFlowDiagram;
