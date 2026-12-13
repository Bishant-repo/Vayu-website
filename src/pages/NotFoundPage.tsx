import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { SEOHead } from '../components/seo/SEOHead';
import { MagneticButton } from '../components/ui/MagneticButton';

export default function NotFoundPage() {
  return (
    <>
      <SEOHead
        title="404 — Page Not Found | VAYU Technology Labs"
        description="The page you requested could not be found on VAYU Technology Labs."
        canonicalPath="/404"
        noIndex
      />

      <section className="surface-navy text-canvas py-24 sm:py-36">
        <div className="vayu-container">
          <div className="max-w-3xl">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-lime mb-6">
              Error 404 · Route Not Found
            </p>
            <h1 className="display-hero text-canvas mb-6">Off the Map.</h1>
            <p className="text-base sm:text-lg text-canvas/75 leading-relaxed mb-10 max-w-xl">
              The route you entered does not exist or has moved. Return to our homepage or jump
              straight into our services and owned ventures.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <MagneticButton to="/" variant="lime" className="font-semibold">
                <ArrowLeft className="h-4 w-4" />
                Return Home
              </MagneticButton>
              <MagneticButton to="/services" variant="outline-light">
                Explore Services
                <ArrowUpRight className="h-4 w-4" />
              </MagneticButton>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
