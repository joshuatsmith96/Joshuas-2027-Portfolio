import type { SkillType } from "../../types/types";
import Tag from "../Tag";

export default function SkillTile({ area, skills }: SkillType) {
  return (
    <div className="rounded-xl border border-[#d5deed] bg-white p-5 lg:min-h-60 dark:border-[#22304a] dark:bg-[#0F1522]">
      <h3 className="mb-5 text-lg font-bold">{area}</h3>
      <ul className="flex flex-wrap gap-2">
        {skills.map((skill) => (
          <Tag key={skill}>{skill}</Tag>
        ))}
      </ul>
    </div>
  );
}
