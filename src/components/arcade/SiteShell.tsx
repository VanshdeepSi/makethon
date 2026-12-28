"use client";

import type { ReactNode } from "react";
import { ArcadeProvider, useArcade } from "./ArcadeContext";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import ScrollDisk from "./ScrollDisk";
import DeskPortalLoader from "@/components/loader/DeskPortalLoader";

function ShellInner({ children }: { children: ReactNode }) {
  const { intro, introPainted, markIntroPainted, finishIntro } = useArcade();
  return (
    <>
      <SiteHeader />
      <ScrollDisk intro={intro} />
      <main id="main" inert={intro || undefined}>
        {children}
      </main>
      <div inert={intro || undefined}>
        <SiteFooter />
      </div>
      {intro && !introPainted && (
        <div className="crt-boot-cover" aria-hidden="true" />
      )}
      {intro && (
        <DeskPortalLoader complete={finishIntro} onPainted={markIntroPainted} />
      )}
    </>
  );
}

export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <ArcadeProvider>
      <ShellInner>{children}</ShellInner>
    </ArcadeProvider>
  );
}
