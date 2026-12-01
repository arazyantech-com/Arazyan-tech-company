import { Mail, MessageCircle } from 'lucide-react';
import { WHATSAPP_PHONE_NUMBER } from '../data/expertAdvisors';

export default function ExpertAdvisorRequestActions({ product }) {
  const isAccessRequest = product.requestType === 'access';
  const request = isAccessRequest
    ? `access to ${product.name}`
    : `the purchase of ${product.name}`;
  const subject = `${product.name} ${isAccessRequest ? 'access' : 'purchase'} request`;
  const emailLabel = isAccessRequest ? 'Request free access by email' : 'Request purchase by email';
  const whatsappLabel = isAccessRequest ? 'WhatsApp access request' : 'WhatsApp purchase request';
  const message = [
    'Hello Arazyan Technologies,',
    '',
    `I would like to request ${request}.`,
    `Product: ${product.name}`,
    `Price: ${product.priceLabel}`,
    '',
    'Please share the next steps.',
    '',
    'Thank you.',
  ].join('\n');
  const emailHref = `mailto:info@arazyantech.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;
  const phoneNumber = WHATSAPP_PHONE_NUMBER.replace(/\D/g, '');
  const whatsappHref = phoneNumber
    ? `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`
    : '';
  const buttonClass = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-300';

  return (
    <div className="mt-6 grid gap-3 sm:grid-cols-2">
      <a
        href={emailHref}
        className={`${buttonClass} bg-blue-600 text-white hover:bg-blue-500`}
        aria-label={`${emailLabel} for ${product.name}`}
      >
        <Mail size={17} />
        {emailLabel}
      </a>
      {whatsappHref ? (
        <a
          href={whatsappHref}
          target="_blank"
          rel="noreferrer"
          className={`${buttonClass} border border-white/15 bg-white/[0.04] text-slate-200 hover:border-white/25 hover:bg-white/[0.08]`}
          aria-label={`${whatsappLabel} for ${product.name}`}
        >
          <MessageCircle size={17} />
          {whatsappLabel}
        </a>
      ) : (
        <button
          type="button"
          disabled
          title="Configure the company WhatsApp number in expertAdvisors.js to enable this option."
          className={`${buttonClass} cursor-not-allowed border border-white/10 bg-white/[0.02] text-slate-500`}
        >
          <MessageCircle size={17} />
          WhatsApp (not configured)
        </button>
      )}
    </div>
  );
}
