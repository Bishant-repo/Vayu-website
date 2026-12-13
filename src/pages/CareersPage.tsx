import { ArrowUpRight } from 'lucide-react';
import { useMemo } from 'react';
import { Breadcrumbs } from '../components/seo/Breadcrumbs';
import { buildBreadcrumbSchema } from '../components/seo/breadcrumbSchema';
import { SEOHead } from '../components/seo/SEOHead';
import { MagneticButton } from '../components/ui/MagneticButton';
import { SITE_CONFIG } from '../data/site';

const OPEN_TRACKS = [
  {
    index: '01',
    discipline: 'Creative & Social',
    title: 'Social Media Strategists, Reels Creators & Short-Form Editors',
    detail:
      'People who understand visual pacing, narrative hooks, Nepali cultural nuance, and clean editorial aesthetics across Instagram, TikTok, and YouTube.',
  },
  {
    index: '02',
    discipline: 'Brand & Design',
    title: 'Visual Identity Designers & Art Directors',
    detail:
      'Designers obsessed with typography, grid discipline, brand systems, and crafting work that holds up alongside international studios.',
  },
  {
    index: '03',
    discipline: 'Performance Growth',
    title: 'Digital Marketers & Paid Media Specialists',
    detail:
      'Analytical marketers fluent in Meta Ads, Google Ads, conversion funnels, UTM tracking, and honest commercial optimization.',
  },
  {
    index: '04',
    discipline: 'Engineering & AI',
    title: 'Full-Stack Web Engineers & AI Workflow Builders',
    detail:
      'Pragmatic TypeScript, React, backend, and automation engineers who care deeply about UX polish, Core Web Vitals, and real-world utility.',
  },
];

export default function CareersPage() {
  const breadcrumbs = useMemo(
    () => [{ label: 'Home', path: '/' }, { label: 'Careers' }],
    []
  );

  const schemas = useMemo(() => [buildBreadcrumbSchema(breadcrumbs)], [breadcrumbs]);

  return (
    <>
      <SEOHead
        title="Careers at VAYU Technology Labs | Creative & Tech Roles in Nepal"
        description="Build your craft at VAYU Technology Labs in Nepal. Open-application pitch for creatives, social strategists, designers, marketers, and engineers."
        canonicalPath="/careers"
        keywords={['creative agency jobs Nepal', 'digital marketing careers Kathmandu', 'VAYU careers']}
        schemas={schemas}
      />

      <section className="surface-paper pt-12 sm:pt-16 pb-16 sm:pb-24 hairline-b">
        <div className="vayu-container">
          <Breadcrumbs items={breadcrumbs} />
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-vayu-teal mb-4">
            Careers · Kathmandu &amp; Hybrid Nepal
          </p>
          <h1 className="display-page text-navy max-w-4xl">
            For Creatives, Marketers, and Engineers Who Care About Craft.
          </h1>
          <p className="mt-6 text-base sm:text-lg text-muted max-w-2xl leading-relaxed">
            At VAYU Technology Labs, you work across ambitious client brands and our own digital
            ventures—no bloated bureaucracy, no assembly-line template work.
          </p>
        </div>
      </section>

      <section className="bg-canvas py-20 sm:py-24 hairline-b">
        <div className="vayu-container">
          <div className="mb-10">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-vayu-teal mb-2">
              Open Application Tracks
            </p>
            <h2 className="display-section text-navy">Disciplines We Always Want to Meet.</h2>
          </div>

          <div className="hairline-t">
            {OPEN_TRACKS.map((track) => (
              <div
                key={track.index}
                className="py-8 hairline-b grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
              >
                <div className="lg:col-span-2 flex items-center gap-3 font-mono text-xs">
                  <span className="text-vayu-teal">{track.index}</span>
                  <span className="text-muted uppercase tracking-[0.12em]">{track.discipline}</span>
                </div>
                <div className="lg:col-span-5">
                  <h3 className="font-display text-xl sm:text-2xl font-semibold text-navy">
                    {track.title}
                  </h3>
                </div>
                <div className="lg:col-span-5">
                  <p className="text-sm sm:text-[15px] leading-relaxed text-muted">
                    {track.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-14 surface-navy text-canvas p-8 sm:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-lime mb-3">
                Open Pitch
              </p>
              <h3 className="font-display text-2xl sm:text-3xl font-semibold mb-3">
                Send Us Your Best Work, Not a Generic Resume.
              </h3>
              <p className="text-sm sm:text-base text-canvas/75 leading-relaxed">
                Share links to your reels, design portfolio, campaign breakdowns, GitHub, or side
                projects via our contact form or official recruiting email once published:{' '}
                <span className="text-canvas font-mono text-xs">
                  {SITE_CONFIG.contactPlaceholders.email}
                </span>
              </p>
            </div>
            <div className="lg:col-span-4 flex lg:justify-end">
              <MagneticButton to="/contact" variant="lime" className="font-semibold">
                Pitch Yourself
                <ArrowUpRight className="h-4 w-4" />
              </MagneticButton>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
