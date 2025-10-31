import { Card } from "@/components/ui/card";
import { FileText, Image, Video, File } from "lucide-react";
import StatusBadge from "./StatusBadge";
import type { Evidence } from "@shared/schema";

interface EvidenceCardProps {
  evidence: Evidence;
  onClick: () => void;
  isSelected?: boolean;
}

export default function EvidenceCard({ evidence, onClick, isSelected }: EvidenceCardProps) {
  const getFileIcon = (fileType: string) => {
    if (fileType.startsWith("image/")) return Image;
    if (fileType.startsWith("video/")) return Video;
    if (fileType.includes("pdf")) return FileText;
    return File;
  };

  const FileIcon = getFileIcon(evidence.fileType);

  return (
    <Card
      className={`p-4 cursor-pointer hover-elevate active-elevate-2 transition-all ${
        isSelected ? "ring-2 ring-primary" : ""
      }`}
      onClick={onClick}
      data-testid={`card-evidence-${evidence.id}`}
    >
      <div className="flex items-start gap-4">
        <div className="w-12 h-12 rounded-lg bg-muted flex items-center justify-center flex-shrink-0">
          <FileIcon className="w-6 h-6 text-muted-foreground" />
        </div>
        
        <div className="flex-1 min-w-0 space-y-2">
          <div className="flex items-start justify-between gap-2">
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-muted-foreground">Case {evidence.caseId}</p>
              <p className="text-base font-medium truncate">{evidence.description}</p>
            </div>
            <StatusBadge status={evidence.status} />
          </div>
          
          <div className="flex items-center gap-4 text-xs text-muted-foreground">
            <span className="font-mono">{evidence.txId.substring(0, 20)}...</span>
            <span>{new Date(evidence.blockTimestamp).toLocaleDateString()}</span>
          </div>
          
          <div className="text-xs">
            <span className="text-muted-foreground">Custodian: </span>
            <span className="font-medium">{evidence.currentCustodian} ({evidence.currentRole})</span>
          </div>
        </div>
      </div>
    </Card>
  );
}
