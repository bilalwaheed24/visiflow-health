"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import type { LegalDoc } from "@/data/legal";

export function LegalModal({
  doc,
  open,
  onOpenChange,
}: {
  doc: LegalDoc;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        aria-modal="true"
        className="max-h-[85vh] max-w-2xl overflow-hidden p-0"
      >
        <DialogHeader className="border-b border-border px-6 py-5">
          <DialogTitle className="text-xl">{doc.title}</DialogTitle>
          <DialogDescription>Last updated {doc.updated}</DialogDescription>
        </DialogHeader>
        <div className="max-h-[70vh] overflow-y-auto px-6 py-5">
          <div className="space-y-4 text-base leading-[1.7] text-muted-foreground">
            {doc.body.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
