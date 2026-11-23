import { Check, Share2 } from 'lucide-react';
import { useState } from 'react';
import { site } from '../../config/site';
import { Button } from './Button';

/**
 * "Challenge a friend": opens the native share sheet when available, otherwise copies a
 * link to the duel section. Nothing is sent anywhere by the page itself.
 */
export function ShareButton({ className }: { className?: string }) {
  const [copied, setCopied] = useState(false);

  const share = async () => {
    const url = `${window.location.href.split('#')[0]}#play`;
    const text = `I challenge you to a ${site.name} duel. Think you know more ball than me?`;
    try {
      if (navigator.share) {
        await navigator.share({ title: site.name, text, url });
        return;
      }
      await navigator.clipboard.writeText(`${text} ${url}`);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      /* share sheet dismissed or clipboard blocked: nothing to do */
    }
  };

  return (
    <Button variant="secondary" size="lg" onClick={share} className={className}>
      {copied ? (
        <Check className="size-5 text-volt" aria-hidden="true" />
      ) : (
        <Share2 className="size-5" aria-hidden="true" />
      )}
      <span aria-live="polite">{copied ? 'Link copied' : site.cta.secondary}</span>
    </Button>
  );
}
