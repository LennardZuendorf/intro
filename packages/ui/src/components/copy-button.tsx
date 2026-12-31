'use client';

import * as React from 'react';
import { Button } from './button';

export function CopyButton({
  value,
  label,
  text
}: {
  value: string;
  label: string;
  text: { copy: string; copied: string };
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
    <Button
      variant='accent'
      size='sm'
      // drawn at 32px, but 44px tall to tap
      className="relative after:absolute after:-inset-2 after:content-['']"
      onClick={copy}
      aria-label={label}
    >
      {copied ? text.copied : text.copy}
    </Button>
  );
}
