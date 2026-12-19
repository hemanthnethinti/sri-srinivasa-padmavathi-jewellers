import siteData from '../../data/site.json';

export default function WhatsAppFloat({ hidden = false }) {
  if (hidden) return null;

  const { whatsappGreeting, whatsappNumber, whatsappButtonLabel } = siteData.contact;
  const href = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappGreeting)}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={whatsappButtonLabel}
      className="wa-fab"
    >
      <svg
        viewBox="0 0 24 24"
        className="shrink-0"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.469 3.484 1.359 5L2 22l5.156-1.344c1.469.797 3.109 1.219 4.875 1.219 5.516 0 9.969-4.453 9.969-9.969S17.547 2 12.031 2zm5.813 14.109c-.234.656-1.375 1.266-1.891 1.344-.5.078-1.141.109-1.844-.109-.422-.141-.969-.313-1.672-.609-2.938-1.266-4.859-4.219-5.016-4.406-.141-.188-1.188-1.578-1.188-3.016s.75-2.141 1.016-2.438c.266-.297.578-.375.766-.375.188 0 .375 0 .547.016.172 0 .406-.063.641.484.234.563.813 1.984.891 2.125.078.141.125.313.031.5-.094.188-.141.297-.281.453-.141.156-.297.359-.422.484-.141.141-.281.297-.125.578.156.281.703 1.156 1.5 1.875 1.031.922 1.906 1.203 2.188 1.344.281.141.453.125.625-.063.172-.188.719-.844.906-1.125.188-.281.375-.234.625-.141.25.094 1.609.766 1.891.906.281.141.469.203.531.313.063.125.063.688-.172 1.344z" />
      </svg>
      <span className="eyebrow !text-[#14532d]">{whatsappButtonLabel}</span>
    </a>
  );
}
