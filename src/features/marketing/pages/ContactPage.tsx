import { ContactContainer } from '../containers/ContactContainer';

/**
 * Contact Page
 *
 * Route component that renders the contact container.
 * Following the Container/Presentational pattern:
 * Page → Container (data logic) → Presentational (UI)
 */
export function ContactPage() {
  return <ContactContainer />;
}
