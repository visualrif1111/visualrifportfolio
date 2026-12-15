import React from 'react';
import { Section } from './Section';
import { SectionHeader } from './SectionHeader';
import { TYPE } from '../../design/tokens';

export interface RoleField {
  label: string;
  /** One string renders as a sentence; several render as a list. */
  value: string | string[];
}

/**
 * Separates the designer's own contribution from the wider team's. Only fields
 * with supporting evidence are passed in; nothing is rendered for missing ones.
 */
export function ProjectRole({ eyebrow, fields }: { eyebrow: string; fields: RoleField[] }) {
  return (
    <Section pad="default" border="top">
      <SectionHeader eyebrow={eyebrow} title="My Role" className="mb-10 md:mb-14" />
      <dl className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 lg:gap-x-14">
        {fields.map(f => (
          <div key={f.label} className="border-t border-gray-800 pt-6 pb-10 flex flex-col gap-3">
            <dt className={TYPE.label}>{f.label}</dt>
            <dd className={TYPE.body}>
              {Array.isArray(f.value) ? (
                <ul className="flex flex-col gap-1.5">
                  {f.value.map(v => <li key={v}>{v}</li>)}
                </ul>
              ) : f.value}
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
