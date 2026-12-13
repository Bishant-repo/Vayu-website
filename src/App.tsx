import { lazy, Suspense } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { Layout } from './components/layout/Layout';
import { ScrollToTop } from './components/layout/ScrollToTop';

const HomePage = lazy(() => import('./pages/HomePage'));
const AboutPage = lazy(() => import('./pages/AboutPage'));
const ServicesHubPage = lazy(() => import('./pages/ServicesHubPage'));
const ServiceDetailPage = lazy(() => import('./pages/ServiceDetailPage'));
const WorkPage = lazy(() => import('./pages/WorkPage'));
const VenturesPage = lazy(() => import('./pages/VenturesPage'));
const InsightsPage = lazy(() => import('./pages/InsightsPage'));
const InsightDetailPage = lazy(() => import('./pages/InsightDetailPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));
const QuotePage = lazy(() => import('./pages/QuotePage'));
const CareersPage = lazy(() => import('./pages/CareersPage'));
const PrivacyPolicyPage = lazy(() => import('./pages/PrivacyPolicyPage'));
const TermsPage = lazy(() => import('./pages/TermsPage'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));

function RouteLoader() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center bg-canvas">
      <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.16em] text-muted">
        <span className="h-2 w-2 bg-vayu-teal" />
        Loading VAYU...
      </div>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Layout>
        <Suspense fallback={<RouteLoader />}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />

            {/* Services Hub + Dedicated SEO Routes for all 10 Services */}
            <Route path="/services" element={<ServicesHubPage />} />
            <Route
              path="/services/social-media-management"
              element={<ServiceDetailPage explicitSlug="social-media-management" />}
            />
            <Route
              path="/services/content-creation"
              element={<ServiceDetailPage explicitSlug="content-creation" />}
            />
            <Route
              path="/services/digital-marketing"
              element={<ServiceDetailPage explicitSlug="digital-marketing" />}
            />
            <Route
              path="/services/branding-creative-design"
              element={<ServiceDetailPage explicitSlug="branding-creative-design" />}
            />
            <Route
              path="/services/lead-generation"
              element={<ServiceDetailPage explicitSlug="lead-generation" />}
            />
            <Route
              path="/services/website-development"
              element={<ServiceDetailPage explicitSlug="website-development" />}
            />
            <Route
              path="/services/custom-software-development"
              element={<ServiceDetailPage explicitSlug="custom-software-development" />}
            />
            <Route
              path="/services/ai-automation"
              element={<ServiceDetailPage explicitSlug="ai-automation" />}
            />
            <Route
              path="/services/data-analytics-bi"
              element={<ServiceDetailPage explicitSlug="data-analytics-bi" />}
            />
            <Route
              path="/services/technology-consulting"
              element={<ServiceDetailPage explicitSlug="technology-consulting" />}
            />
            <Route path="/services/:slug" element={<ServiceDetailPage />} />

            {/* Core Sections */}
            <Route path="/work" element={<WorkPage />} />
            <Route path="/ventures" element={<VenturesPage />} />
            <Route path="/insights" element={<InsightsPage />} />
            <Route path="/insights/:slug" element={<InsightDetailPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/get-a-quote" element={<QuotePage />} />

            {/* Supporting & Legal */}
            <Route path="/careers" element={<CareersPage />} />
            <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
            <Route path="/terms-and-conditions" element={<TermsPage />} />
            <Route path="/404" element={<NotFoundPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>
      </Layout>
    </BrowserRouter>
  );
}
