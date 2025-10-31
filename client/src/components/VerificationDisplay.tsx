import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Card } from "@/components/ui/card";
import { CheckCircle, XCircle, Shield } from "lucide-react";

interface VerificationDisplayProps {
  open: boolean;
  onClose: () => void;
  result: {
    verified: boolean;
    proof: {
      txId: string;
      timestamp: string;
      storedHash: string;
      computedHash: string;
      cid: string;
    };
  } | null;
}

export default function VerificationDisplay({ open, onClose, result }: VerificationDisplayProps) {
  if (!result) return null;

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Evidence Verification Result</DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          <div className="flex flex-col items-center justify-center py-8">
            {result.verified ? (
              <>
                <div className="w-32 h-32 rounded-full bg-green-500/10 flex items-center justify-center mb-4">
                  <CheckCircle className="w-20 h-20 text-green-600 dark:text-green-400" />
                </div>
                <h2 className="text-2xl font-semibold text-green-700 dark:text-green-400">
                  Verification Successful
                </h2>
                <p className="text-sm text-muted-foreground mt-2">
                  Evidence integrity confirmed. File hash matches blockchain record.
                </p>
              </>
            ) : (
              <>
                <div className="w-32 h-32 rounded-full bg-red-500/10 flex items-center justify-center mb-4">
                  <XCircle className="w-20 h-20 text-red-600 dark:text-red-400" />
                </div>
                <h2 className="text-2xl font-semibold text-red-700 dark:text-red-400">
                  Verification Failed
                </h2>
                <p className="text-sm text-muted-foreground mt-2">
                  Evidence may have been tampered with. File hash does not match blockchain record.
                </p>
              </>
            )}
          </div>

          <Card className="p-6">
            <div className="flex items-center gap-2 mb-4">
              <Shield className="w-5 h-5" />
              <h3 className="text-lg font-semibold">Verification Proof</h3>
            </div>
            
            <div className="space-y-4">
              <div>
                <p className="text-sm text-muted-foreground">Blockchain Transaction ID</p>
                <p className="font-mono text-sm break-all" data-testid="text-proof-txid">{result.proof.txId}</p>
              </div>
              
              <div>
                <p className="text-sm text-muted-foreground">Block Timestamp</p>
                <p className="text-sm">{new Date(result.proof.timestamp).toLocaleString()}</p>
              </div>
              
              <div>
                <p className="text-sm text-muted-foreground">Stored Hash (Blockchain)</p>
                <p className="font-mono text-sm break-all" data-testid="text-stored-hash">{result.proof.storedHash}</p>
              </div>
              
              <div>
                <p className="text-sm text-muted-foreground">Computed Hash (Current File)</p>
                <p className={`font-mono text-sm break-all ${
                  result.verified 
                    ? "text-green-600 dark:text-green-400" 
                    : "text-red-600 dark:text-red-400"
                }`} data-testid="text-computed-hash">
                  {result.proof.computedHash}
                </p>
              </div>
              
              <div>
                <p className="text-sm text-muted-foreground">IPFS CID</p>
                <p className="font-mono text-sm break-all">{result.proof.cid}</p>
              </div>
            </div>
          </Card>
        </div>
      </DialogContent>
    </Dialog>
  );
}
