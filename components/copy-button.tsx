'use client';

import * as React from 'react';
import { useLocale } from '@/components/locale-provider';
import { Button } from '@/components/ui/button';

export function CopyButton({ value, label }: { value: string; label?: string }) {
  const { ui } = useLocale();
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
      aria-label={label ?? ui.aria.copyEmail}
    >
      {copied ? ui.copy.copied : ui.copy.copy}
    </Button>
  );
}
