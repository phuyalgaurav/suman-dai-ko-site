import { Aperture, Building2, FileSpreadsheet, Film, Map, Ruler } from "lucide-react";

const skills = [
  { name: "GIS & mapping", tools: "QGIS · ArcGIS", icon: Map },
  { name: "Technical drafting", tools: "AutoCAD", icon: Ruler },
  { name: "Structural modelling", tools: "ETABS", icon: Building2 },
  { name: "Photo editing", tools: null, icon: Aperture },
  { name: "Video editing", tools: null, icon: Film },
  { name: "Documentation", tools: "Microsoft Office", icon: FileSpreadsheet },
];

export function ProfileSkills() {
  return (
    <ul className="skill-list">
      {skills.map(({ name, tools, icon: Icon }) => (
        <li key={name} className="skill">
          <span className="skill-icon" aria-hidden="true">
            <Icon size={26} strokeWidth={1.6} />
          </span>
          <div>
            <h3>{name}</h3>
            {tools && <p>{tools}</p>}
          </div>
        </li>
      ))}
    </ul>
  );
}
