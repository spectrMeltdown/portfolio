import type { ReactNode } from "react";
import { Toaster } from "@/components/ui/sonner";
import { Background } from "@/components/layout/background";

export function Layout({ children }: { children: ReactNode }) {
  return (
    <>
      <Background />
      {children}
      <Toaster position="bottom-right" richColors />
    </>
  );
}
