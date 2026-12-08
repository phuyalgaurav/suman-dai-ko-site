"use client";

import { useEffect, useRef } from "react";
import { Aperture, Building2, FileSpreadsheet, Film, Map, Ruler } from "lucide-react";

const primary = [
  { name: "GIS & mapping", icon: Map },
  { name: "Technical drafting", icon: Ruler },
  { name: "Structural modelling", icon: Building2 },
  { name: "Photo editing", icon: Aperture },
  { name: "Video editing", icon: Film },
  { name: "Documentation", icon: FileSpreadsheet },
];
const tools = ["QGIS", "ArcGIS", "AutoCAD", "ETABS", "Microsoft Office"];
const echoes = [Map, Film, Ruler, Aperture, Building2, FileSpreadsheet];

export function ProfileSkills() {
  const field = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const node = field.current;
    if (!node) return;
    const observer = new IntersectionObserver(([entry]) => {
      node.dataset.entered = String(entry.isIntersecting);
    }, { threshold: 0.2 });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  return (
    <div className="skills-field" ref={field}>
      <ul className="skill-tools" aria-label="Tools">
        {tools.map((tool) => <li key={tool}>{tool}</li>)}
      </ul>
      <ul className="skill-cloud" aria-label="Skills">
        {primary.map(({ name, icon: Icon }) => (
          <li key={name} className="skill-node">
            <Icon aria-hidden="true" strokeWidth={1.55} />
            <span>{name}</span>
          </li>
        ))}
      </ul>
      <div className="skill-echoes" aria-hidden="true">
        {echoes.map((Icon, index) => <span key={index}><Icon strokeWidth={1.45} /></span>)}
      </div>
    </div>
  );
}
