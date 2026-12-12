'use client';

import { trackLead } from '@/lib/analytics';

type Props = React.AnchorHTMLAttributes<HTMLAnchorElement> & { method: string };

/** An outbound contact link that records a GA4 generate_lead event when clicked. */
export default function TrackedLink({ method, onClick, ...rest }: Props) {
  return (
    <a
      {...rest}
      onClick={(e) => {
        trackLead(method);
        onClick?.(e);
      }}
    />
  );
}
