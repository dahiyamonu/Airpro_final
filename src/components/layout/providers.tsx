'use client';

import * as React from 'react';
import { ThemeProvider } from 'next-themes';
import { ActiveThemeProvider } from '../active-theme';

interface ProvidersProps {
  activeThemeValue: string;
  children: React.ReactNode;
}

export default function Providers({
  activeThemeValue,
  children,
}: ProvidersProps) {
  return (
    <ActiveThemeProvider initialTheme={activeThemeValue}>
      <ThemeProvider
        attribute="class"
        defaultTheme="system"
        enableSystem
        disableTransitionOnChange
      >
        {children}
      </ThemeProvider>
    </ActiveThemeProvider>
  );
}
