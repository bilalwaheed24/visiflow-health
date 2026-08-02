"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import { legalDocs, type LegalDoc } from "@/data/legal";
import { LegalModal } from "@/components/shared/legal-modal";

type LegalModalsContextValue = {
  openLegal: (id: LegalDoc["id"]) => void;
};

const LegalModalsContext = createContext<LegalModalsContextValue | null>(null);

export function LegalModalsProvider({ children }: { children: ReactNode }) {
  const [activeId, setActiveId] = useState<LegalDoc["id"] | null>(null);

  return (
    <LegalModalsContext.Provider value={{ openLegal: setActiveId }}>
      {children}
      {(Object.keys(legalDocs) as LegalDoc["id"][]).map((id) => (
        <LegalModal
          key={id}
          doc={legalDocs[id]}
          open={activeId === id}
          onOpenChange={(open) => setActiveId(open ? id : null)}
        />
      ))}
    </LegalModalsContext.Provider>
  );
}

export function useLegalModals() {
  const ctx = useContext(LegalModalsContext);
  if (!ctx) {
    throw new Error("useLegalModals must be used within LegalModalsProvider");
  }
  return ctx;
}
