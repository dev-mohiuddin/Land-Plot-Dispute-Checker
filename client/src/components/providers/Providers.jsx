"use client";

import { SessionProvider } from "next-auth/react";
import { ReduxProvider } from "@/components/providers/ReduxProvider";
import { AuthSync } from "@/components/auth/AuthSync";

export function Providers({ children }) {
  return (
    <SessionProvider>
      <ReduxProvider>
        <AuthSync />
        {children}
      </ReduxProvider>
    </SessionProvider>
  );
}
