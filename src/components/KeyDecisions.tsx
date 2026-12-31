import type { CaseStudyDecisionGroup } from '../content/case-study-schema';

interface KeyDecisionsProps {
  groups: CaseStudyDecisionGroup[];
  /** Keeps the heading order right on the page (3) and inside the quick look (4). */
  headingLevel: 3 | 4;
}

/** One rounded card per group, side by side, matching the Key Learnings card. */
export default function KeyDecisions({ groups, headingLevel }: KeyDecisionsProps) {
  const GroupTitle = headingLevel === 3 ? 'h3' : 'h4';

  return (
    <div className="grid gap-4 sm:gap-6 md:grid-cols-2">
      {groups.map((group) => (
        <div key={group.title} className="rounded-[1.5rem] border border-[#E5E7EB] bg-white p-6 sm:p-8">
          <GroupTitle className="heading-3 border-b border-[#E5E7EB] pb-4 text-xs font-medium uppercase leading-relaxed tracking-[0.18em] text-[#52525B]">{group.title}</GroupTitle>
          <dl className="mt-6 space-y-6">
            {group.decisions.map((decision) => (
              <div key={decision.title}>
                <dt className="text-[0.9375rem] font-semibold leading-snug text-[#93315E]">{decision.title}</dt>
                <dd className="mt-1.5 text-sm leading-relaxed text-[#52525B]">{decision.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      ))}
    </div>
  );
}
