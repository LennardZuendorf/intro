'use client';

import * as React from 'react';
import { Button } from '@/components/ui/button';

export function CopyButton({
  value,
  label = 'Copy email address'
}: {
  value: string;
  label?: string;
}) {
  const [copied, setCopied] = React.useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      return;
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };

  return (
    <Button variant='accent' size='sm' onClick={copy} aria-label={label}>
      {copied ? 'Copied' : 'Copy'}
    </Button>
  );
}
