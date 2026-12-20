import React from 'react';
import { ArrowUpRight, Code2, Globe2, Workflow, Sparkles, Wrench } from 'lucide-react';
import Section, { SectionTitle } from './Section';

const SERVICES = [
  { title: 'Custom Software', desc: 'Purpose-built web applications, dashboards and tools shaped around a real workflow.', href: '/software-development/', icon: Code2 },
  { title: 'Website Development', desc: 'Responsive websites, focused landing pages and practical improvements to existing sites.', href: '/website-development/', icon: Globe2 },
  { title: 'Workflow Automation', desc: 'Reduce repetitive reporting, spreadsheet work and routine process steps.', href: '/business-automation/', icon: Workflow },
  { title: 'AI Integration', desc: 'Connect useful AI capabilities to applications with sensible controls and review points.', href: '/ai-integration/', icon: Sparkles },
  { title: 'Technical Assistance', desc: 'Investigate website, web-application and software issues with a clear repair scope.', href: '/technical-support/', icon: Wrench }
];

export default function Services() {
  return (
    <Section id="services">
      <SectionTitle
        subtitle="PRACTICAL SOLUTIONS · CLEAR SCOPE · REAL PROJECT WORK"
        title="What I Can Help You Build"
      />
      <p style={{ maxWidth: '760px', color: 'var(--text-secondary, #52525B)', lineHeight: 1.75, margin: '0 auto 2rem', textAlign: 'center' }}>
        From a new website to a repetitive process that needs automation, start with the problem and choose an approach that fits.
      </p>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 245px), 1fr))', gap: '1rem' }}>
        {SERVICES.map(({ title, desc, href, icon: Icon }) => (
          <a key={href} href={href} className="interactive-card" style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem', padding: '1.35rem', textDecoration: 'none', minHeight: '190px' }}>
            <span style={{ display: 'inline-flex', width: '42px', height: '42px', alignItems: 'center', justifyContent: 'center', borderRadius: '12px', background: 'rgba(154, 91, 50, 0.1)', color: '#9A5B32' }}>
              <Icon size={20} aria-hidden="true" />
            </span>
            <strong style={{ fontSize: '1.08rem', color: 'var(--text-primary, #18181B)' }}>{title}</strong>
            <span style={{ color: 'var(--text-secondary, #52525B)', fontSize: '0.88rem', lineHeight: 1.6 }}>{desc}</span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', color: '#9A5B32', fontWeight: 700, fontSize: '0.82rem', marginTop: 'auto' }}>Explore service <ArrowUpRight size={15} /></span>
          </a>
        ))}
      </div>
    </Section>
  );
}
