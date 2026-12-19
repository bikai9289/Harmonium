'use client';

import type { ReactNode } from 'react';

import { trackPdfDownloaded } from '@/shared/lib/analytics-events';

export function TrackedPdfDownloadLink({
  href,
  sheetType,
  slug,
  className,
  children,
}: {
  href: string;
  sheetType: 'sargam_cheat_sheet' | 'song_sheet';
  slug?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <a
      href={href}
      download
      className={className}
      onClick={() => {
        trackPdfDownloaded(sheetType, 'pdf', slug);
      }}
    >
      {children}
    </a>
  );
}
