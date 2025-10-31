import { ScrollArea } from "@/components/ui/scroll-area";
import EvidenceCard from "./EvidenceCard";
import type { Evidence } from "@shared/schema";

interface EvidenceListProps {
  evidence: Evidence[];
  onSelectEvidence: (evidence: Evidence) => void;
  selectedEvidenceId?: string;
}

export default function EvidenceList({
  evidence,
  onSelectEvidence,
  selectedEvidenceId,
}: EvidenceListProps) {
  return (
    <div className="h-full flex flex-col">
      <div className="p-6 border-b">
        <h2 className="text-2xl font-semibold tracking-tight">Evidence Records</h2>
        <p className="text-sm text-muted-foreground mt-1">
          {evidence.length} {evidence.length === 1 ? 'item' : 'items'} found
        </p>
      </div>
      
      <ScrollArea className="flex-1">
        <div className="p-6 space-y-4">
          {evidence.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground">No evidence found</p>
              <p className="text-sm text-muted-foreground mt-1">
                Add evidence to get started
              </p>
            </div>
          ) : (
            evidence.map((item) => (
              <EvidenceCard
                key={item.id}
                evidence={item}
                onClick={() => onSelectEvidence(item)}
                isSelected={item.id === selectedEvidenceId}
              />
            ))
          )}
        </div>
      </ScrollArea>
    </div>
  );
}
