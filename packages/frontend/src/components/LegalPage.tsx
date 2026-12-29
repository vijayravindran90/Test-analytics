import React from 'react';
import { COMPANY, POLICY_UPDATED } from '../company';

const linkClass = 'text-primary-600 underline hover:text-primary-700';

export function Mail() {
  return (
    <a href={`mailto:${COMPANY.email}`} className={linkClass}>
      {COMPANY.email}
    </a>
  );
}

export function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-8 space-y-3">
      <h2 className="text-xl font-semibold text-neutral-900">{title}</h2>
      {children}
    </section>
  );
}

export function List({ children }: { children: React.ReactNode }) {
  return <ul className="list-disc space-y-2 pl-6">{children}</ul>;
}

export function Grievances() {
  return (
    <>
      <p>
        {COMPANY.grievanceOfficer && `Grievance officer: ${COMPANY.grievanceOfficer}. `}
        Write to <Mail /> with "Grievance" in the subject. We acknowledge complaints within 48 hours and aim to resolve
        them within one month.
      </p>
      <p>
        {COMPANY.name}, CIN {COMPANY.cin}. Registered office: {COMPANY.address}.
        {COMPANY.phone && ` Phone: ${COMPANY.phone}.`}
      </p>
    </>
  );
}

export default function LegalPage({
  title,
  intro,
  children,
}: {
  title: string;
  intro: React.ReactNode;
  children: React.ReactNode;
}) {
  // The footer links here from the bottom of other pages, and the router keeps
  // the scroll position between routes.
  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <article className="mx-auto max-w-3xl leading-relaxed text-neutral-700">
      <h1 className="text-3xl font-bold text-neutral-900">{title}</h1>
      <p className="mt-2 text-sm text-neutral-500">Last updated {POLICY_UPDATED}</p>
      <p className="mt-4">{intro}</p>
      {children}
    </article>
  );
}
