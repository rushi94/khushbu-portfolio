import type { CaseStudyComparison } from '../content/case-study-schema';

interface BeforeAfterNotesProps {
  comparison: CaseStudyComparison;
  className?: string;
}

/** Short before and after text that introduces the Process & Screens gallery. */
export default function BeforeAfterNotes({ comparison, className = '' }: BeforeAfterNotesProps) {
  const notes = [
    { stage: 'Before', ...comparison.before },
    { stage: 'After', ...comparison.after },
  ];

  return (
    <dl className={className}>
      {notes.map((note) => (
        <div key={note.stage}>
          <dt className="text-sm font-medium text-[#111827]">
            <span className="text-[#93315E]">{note.stage}:</span> {note.label}
          </dt>
          <dd className="mt-1.5 text-sm leading-relaxed text-[#52525B]">{note.text}</dd>
        </div>
      ))}
    </dl>
  );
}
