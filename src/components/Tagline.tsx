import { Fragment } from 'react';
import { TAGLINES } from '../data/taglines';
import type { Project } from '../types/project';

/** Keeps each short sentence of a tagline together when it wraps. */
export default function Tagline({ project }: { project: Project }) {
  const sentences = (TAGLINES[project.id] ?? project.title).split(/(?<=\.) /);
  return (
    <span className="tagline">
      {sentences.map((sentence) => <Fragment key={sentence}><span>{sentence}</span>{' '}</Fragment>)}
    </span>
  );
}
