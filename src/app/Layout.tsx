import type { ReactNode } from "react";
import { Toaster } from "sonner";
import { Background } from "@/components/layout/background";

export function Layout({ children }: { children: ReactNode }) {
  return (
    <>
      <Background />
      {children}
      <Toaster theme="system" position="bottom-right" richColors />
    </>
  );
}
