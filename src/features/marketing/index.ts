/**
 * Marketing Feature Index
 *
 * Main entry point for the marketing feature module.
 * Exports all public-facing components and pages.
 */

// Pages
export { LandingPage, FeaturesPage, PricingPage, ContactPage } from './pages';

// Containers (for direct usage if needed)
export { ContactContainer } from './containers';

// Components (presentational components can be exported for reuse)
export { ContactPageView, ContactFormSection, ContactInfoSection } from './components';
