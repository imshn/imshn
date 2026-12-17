'use client';

import { useState } from 'react';
import { trackEvent } from '@/lib/analytics';

/** Shows a snippet with a copy button. */
export default function EmbedCode({ code }: { code: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <div className="mt-6 rounded-2xl border border-line bg-white p-5">
      <pre className="overflow-x-auto whitespace-pre-wrap break-all font-mono text-[13px] leading-relaxed text-ink/85">{code}</pre>
      <button
        type="button"
        className="btn btn-dark mt-4 h-10 px-5 text-sm"
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(code);
            setCopied(true);
            trackEvent('calculator_embed_copied', { calculator: 'website_cost' });
            setTimeout(() => setCopied(false), 2000);
          } catch {
            setCopied(false);
          }
        }}
      >
        {copied ? 'Copied' : 'Copy embed code'}
      </button>
    </div>
  );
}
