import {
  Bike,
  Construction,
  GraduationCap,
  MapPinned,
  PersonStanding,
  UsersRound,
} from "lucide-react";
import { milestones } from "@/lib/profile";

const icons = {
  construction: Construction,
  cycling: Bike,
  education: GraduationCap,
  skate: PersonStanding,
  survey: MapPinned,
  community: UsersRound,
};

export function MilestoneTimeline({ limit }: { limit?: number }) {
  return (
    <ol className="milestone-list">
      {milestones.slice(0, limit).map((item) => {
        const Icon = icons[item.kind];
        return (
          <li key={item.title} className="milestone">
            <span className="milestone-marker" aria-hidden="true">
              <Icon size={20} strokeWidth={1.7} />
            </span>
            <article className="milestone-card">
              <p className="milestone-period">{item.period}</p>
              <h3>{item.title}</h3>
              <p className="milestone-organization">{item.organization}</p>
              <p>{item.description}</p>
            </article>
          </li>
        );
      })}
    </ol>
  );
}
