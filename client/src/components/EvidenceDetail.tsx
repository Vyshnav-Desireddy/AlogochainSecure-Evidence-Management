import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { FileText, Download, ArrowRight, ArrowLeft, Shield, Clock } from "lucide-react";
import StatusBadge from "./StatusBadge";
import type { Evidence, CustodyTransfer } from "@shared/schema";

interface EvidenceDetailProps {
  evidence: Evidence;
  custodyHistory: CustodyTransfer[];
  onVerify: () => void;
  onTransfer: () => void;
  onBack?: () => void;
  currentRole?: "Officer" | "Lab" | "Court";
  onEditLabDetails?: () => void;
}

export default function EvidenceDetail({
  evidence,
  custodyHistory,
  onVerify,
  onTransfer,
  onBack,
  currentRole,
  onEditLabDetails,
}: EvidenceDetailProps) {
  return (
    <div className="h-full overflow-y-auto">
      <div className="p-8 max-w-4xl mx-auto space-y-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h1 className="text-3xl font-semibold tracking-tight">{evidence.description}</h1>
            <p className="text-sm text-muted-foreground mt-1">Case {evidence.caseId}</p>
          </div>
          <StatusBadge status={evidence.status} />
        </div>

        <div className="flex gap-3">
          {onBack && (
            <Button variant="outline" onClick={onBack} data-testid="button-back">
              <ArrowLeft className="w-4 h-4" />
              Back to List
            </Button>
          )}
          <Button 
            onClick={onVerify} 
            data-testid="button-verify"
            disabled={!evidence.labDetails || !evidence.labHash}
            title={!evidence.labDetails || !evidence.labHash ? "Enter and save Lab Details before verification" : undefined}
          >
            <Shield className="w-4 h-4" />
            Verify Evidence
          </Button>
          <Button variant="outline" onClick={onTransfer} data-testid="button-transfer">
            <ArrowRight className="w-4 h-4" />
            Transfer Custody
          </Button>
          {currentRole === "Lab" && onEditLabDetails && (
            <Button variant="secondary" onClick={onEditLabDetails} data-testid="button-lab-details">
              <FileText className="w-4 h-4" />
              Enter Lab Details
            </Button>
          )}
        </div>

        <Card className="p-6">
          <h2 className="text-lg font-semibold mb-4">Evidence Metadata</h2>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-muted-foreground">Evidence ID</p>
              <p className="font-mono text-sm">{evidence.id}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">File Name</p>
              <p className="text-sm font-medium">{evidence.fileName}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Collected By</p>
              <p className="text-sm font-medium">{evidence.collector}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Collection Date</p>
              <p className="text-sm">{new Date(evidence.collectedDate).toLocaleDateString()}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Current Custodian</p>
              <p className="text-sm font-medium">
                {evidence.currentCustodian} ({evidence.currentRole})
              </p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">File Type</p>
              <p className="text-sm">{evidence.fileType}</p>
            </div>
          </div>
        </Card>

        {evidence.labDetails && (
          <Card className="p-6">
            <h2 className="text-lg font-semibold mb-4">Lab Details</h2>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-muted-foreground">Classification</p>
                <p className="text-sm font-medium">{evidence.labDetails.classification}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Examiner</p>
                <p className="text-sm font-medium">{evidence.labDetails.examiner}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Examination Date</p>
                <p className="text-sm">{new Date(evidence.labDetails.examinationDate).toLocaleDateString()}</p>
              </div>
              <div className="col-span-2">
                <p className="text-sm text-muted-foreground">Notes</p>
                <p className="text-sm">{evidence.labDetails.notes}</p>
              </div>
            </div>
          </Card>
        )}

        <Card className="p-6">
          <h2 className="text-lg font-semibold mb-4">Blockchain Record</h2>
          <div className="space-y-3">
            <div>
              <p className="text-sm text-muted-foreground">Transaction ID</p>
              <p className="font-mono text-sm break-all" data-testid="text-txid">{evidence.txId}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Block Timestamp</p>
              <p className="text-sm">{new Date(evidence.blockTimestamp).toLocaleString()}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">File Hash (SHA-256)</p>
              <p className="font-mono text-sm break-all" data-testid="text-hash">{evidence.fileHash}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">IPFS CID</p>
              <p className="font-mono text-sm break-all">{evidence.cid}</p>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <h2 className="text-lg font-semibold mb-4">Custody History</h2>
          <div className="space-y-6">
            {custodyHistory.length === 0 ? (
              <p className="text-sm text-muted-foreground">No custody transfers yet</p>
            ) : (
              <div className="relative border-l-2 border-muted ml-4 space-y-6">
                {custodyHistory.map((transfer, index) => (
                  <div key={transfer.id} className="relative pl-8">
                    <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-primary border-2 border-background" />
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <ArrowRight className="w-4 h-4 text-muted-foreground" />
                        <span className="text-sm font-medium">
                          {transfer.fromPerson} ({transfer.fromRole})
                        </span>
                        <span className="text-sm text-muted-foreground">→</span>
                        <span className="text-sm font-medium">
                          {transfer.toPerson} ({transfer.toRole})
                        </span>
                      </div>
                      <p className="text-sm text-muted-foreground">{transfer.note}</p>
                      <div className="flex items-center gap-4 text-xs text-muted-foreground">
                        <span className="font-mono">{transfer.txId}</span>
                        <span>{new Date(transfer.timestamp).toLocaleString()}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </Card>
      </div>
    </div>
  );
}
