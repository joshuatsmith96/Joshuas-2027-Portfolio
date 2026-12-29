import type { SkillType } from "../../types/types";
import SkillTile from "./SkillTile";

export default function SkillGrid({ groups }: { groups: SkillType[] }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {groups.map((group) => (
        <SkillTile key={group.area} {...group} />
      ))}
    </div>
  );
}
