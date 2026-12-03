import { Mail } from 'lucide-react';

export default function ExpertAdvisorRequestActions({ product }) {
  const isAccessRequest = product.requestType === 'access';
  const request = isAccessRequest
    ? `access to ${product.name}`
    : `the purchase of ${product.name}`;
  const subject = `${product.name} ${isAccessRequest ? 'access' : 'purchase'} request`;
  const emailLabel = isAccessRequest ? 'Request free access by email' : 'Request purchase by email';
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
  const emailHref = `mailto:arazyantech@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;
  const buttonClass = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-300';

  return (
    <div className="mt-6 grid gap-3">
      <a
        href={emailHref}
        className={`${buttonClass} bg-blue-600 text-white hover:bg-blue-500`}
        aria-label={`${emailLabel} for ${product.name}`}
      >
        <Mail size={17} />
        {emailLabel}
      </a>
    </div>
  );
}
