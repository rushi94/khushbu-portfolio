import { CONTACT_EMAIL } from '../data/projects';

interface ContactFooterProps {
  copied: boolean;
  onCopyEmail: () => void;
}

export default function ContactFooter({ copied, onCopyEmail }: ContactFooterProps) {
  return (
    <footer id="contact" className="contact">
      <h2>Let’s work together.</h2>
      <p>Open to senior visual design and product design roles, brand refreshes, and selective freelance work.</p>
      <div className="actions">
        <a className="button" href={`mailto:${CONTACT_EMAIL}`}>Send an email</a>
        <button type="button" className="button button-outline" onClick={onCopyEmail} aria-label={`Copy email: ${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</button>
      </div>
      <span className="contact-status" role="status" aria-live="polite" aria-atomic="true">{copied ? 'Copied to clipboard' : ''}</span>
      <SiteLegal />
    </footer>
  );
}

export function SiteLegal() {
  return (
    <div className="legal">
      <p>© 2027 Khushbu Patel. Toronto, Canada.</p>
      <a href="https://www.linkedin.com/in/khushbupatel95" target="_blank" rel="noopener noreferrer">LinkedIn<span className="sr-only"> (opens in a new tab)</span></a>
    </div>
  );
}
