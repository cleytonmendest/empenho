import { waLink, WA_DEFAULT } from '@/lib/site';

export default function FloatingWhatsApp() {
  return (
    <a
      href={waLink(WA_DEFAULT)}
      target="_blank"
      rel="noopener noreferrer"
      className="fab"
      data-ga-location="fab"
      aria-label="Falar no WhatsApp"
    >
      <i className="ph-fill ph-whatsapp-logo" />
    </a>
  );
}
