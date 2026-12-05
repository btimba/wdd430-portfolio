import NavLinks from '@/components/NavLinks';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Projects Categories',
  description: 'A list of my projects.',
};

export default function ProjectsLayout({ children }: { children: React.ReactNode }) {
  return (
    <section>
      <NavLinks
        label="Projects"
        links={[
          { href: '/projects', label: 'Overview', exact: true },
          { href: '/projects/settings', label: 'Settings' },
          { href: '/projects/opensource', label: 'Open Source' },
          { href: '/projects/school', label: 'School' },
        ]}
      />
      {children}
    </section>
  );
}