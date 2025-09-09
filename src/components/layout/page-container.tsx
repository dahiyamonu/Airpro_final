'use client';

import * as React from 'react';
import { ScrollArea } from '@/components/ui/scroll-area';

interface PageContainerProps {
  children: React.ReactNode;
  scrollable?: boolean;
  className?: string;
}

export default function PageContainer({
  children,
  scrollable = true,
  className = '',
}: PageContainerProps) {
  if (scrollable) {
    return (
      <ScrollArea className="h-[calc(100dvh-52px)]">
        <div className={`flex flex-1 p-4 md:px-6 ${className}`}>
          {children}
        </div>
      </ScrollArea>
    );
  }

  return (
    <div className={`flex flex-1 p-4 md:px-6 ${className}`}>
      {children}
    </div>
  );
}
