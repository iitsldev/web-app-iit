import { useEffect, useState } from 'react';
import useTranslation from 'next-translate/useTranslation';

export default function CopyButton({ value }) {
  const { t } = useTranslation('how-to-support-page');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return undefined;
    const timer = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(timer);
  }, [copied]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  return (
    <button type="button" className="copy-button" onClick={copy} aria-label={`${t('copy')}: ${value}`}>
      <span aria-live="polite">{copied ? `✓ ${t('copied')}` : t('copy')}</span>
    </button>
  );
}
