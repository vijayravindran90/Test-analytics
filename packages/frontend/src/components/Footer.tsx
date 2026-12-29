import React from 'react';
import { Link } from 'react-router-dom';
import { COMPANY } from '../company';

const LINKS = [
  { to: '/terms', label: 'Terms' },
  { to: '/privacy', label: 'Privacy' },
  { to: '/contact-us', label: 'Contact us' },
];

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-neutral-200 bg-white">
      <div className="container mx-auto flex flex-wrap items-start justify-between gap-x-8 gap-y-3 px-4 py-4">
        <div className="text-sm text-neutral-600">
          <p>© 2026 {COMPANY.name}. All rights reserved.</p>
          <p className="mt-1 text-xs">
            CIN: {COMPANY.cin} · Registered office: {COMPANY.address} · Phone: {COMPANY.phone} ·{' '}
            <a href={`mailto:${COMPANY.email}`} className="hover:text-neutral-900">
              {COMPANY.email}
            </a>{' '}
            · Grievance officer: {COMPANY.grievanceOfficer}
          </p>
        </div>
        <nav aria-label="Policies" className="flex gap-5">
          {LINKS.map(({ to, label }) => (
            <Link key={to} to={to} className="text-sm text-neutral-600 hover:text-neutral-900">
              {label}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}
