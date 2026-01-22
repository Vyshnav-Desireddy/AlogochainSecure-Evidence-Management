import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Upload, CheckCircle } from "lucide-react";
import { useState } from "react";

interface AddEvidenceModalProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (data: {
    caseId: string;
    description: string;
    collector: string;
    collectedDate: string;
    file: File | null;
    fileHash?: string;
    fileName?: string;
    fileType?: string;
  }) => void;
}

export default function AddEvidenceModal({ open, onClose, onSubmit }: AddEvidenceModalProps) {
  const [step, setStep] = useState<1 | 2>(1);
  const [file, setFile] = useState<File | null>(null);
  const [fileHash, setFileHash] = useState<string>("");
  const [formData, setFormData] = useState({
    caseId: "",
    description: "",
    collector: "",
    collectedDate: new Date().toISOString().split('T')[0],
  });

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (!selectedFile) return;

    setFile(selectedFile);

    const arrayBuffer = await selectedFile.arrayBuffer();
    const hashBuffer = await crypto.subtle.digest('SHA-256', arrayBuffer);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    const hashHex = hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
    setFileHash(hashHex);
    setStep(2);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({ 
      ...formData, 
      file, 
      fileHash, 
      fileName: file?.name, 
      fileType: file?.type 
    });
    handleClose();
  };

  const handleClose = () => {
    setStep(1);
    setFile(null);
    setFileHash("");
    setFormData({
      caseId: "",
      description: "",
      collector: "",
      collectedDate: new Date().toISOString().split('T')[0],
    });
    onClose();
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Add Evidence to Blockchain</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          {step === 1 ? (
            <div className="space-y-4">
              <Label htmlFor="file-upload" className="block">
                <div className="h-48 border-2 border-dashed rounded-lg flex flex-col items-center justify-center gap-3 cursor-pointer hover-elevate active-elevate-2 transition-all">
                  <Upload className="w-12 h-12 text-muted-foreground" />
                  <div className="text-center">
                    <p className="text-sm font-medium">Click to upload evidence file</p>
                    <p className="text-xs text-muted-foreground mt-1">
                      All file types supported
                    </p>
                  </div>
                </div>
                <Input
                  id="file-upload"
                  type="file"
                  className="hidden"
                  onChange={handleFileChange}
                  data-testid="input-file"
                />
              </Label>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="p-4 rounded-lg bg-green-500/10 border border-green-500/20">
                <div className="flex items-center gap-2 mb-2">
                  <CheckCircle className="w-5 h-5 text-green-600 dark:text-green-400" />
                  <p className="text-sm font-medium">File Hash Computed</p>
                </div>
                <p className="text-xs text-muted-foreground mb-2">
                  SHA-256: <span className="font-mono" data-testid="text-computed-hash">{fileHash}</span>
                </p>
                <p className="text-xs text-muted-foreground">
                  File: {file?.name}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="caseId">Case ID *</Label>
                  <Input
                    id="caseId"
                    value={formData.caseId}
                    onChange={(e) => setFormData({ ...formData, caseId: e.target.value })}
                    placeholder="CASE-2025-001"
                    required
                    data-testid="input-case-id"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="collector">Collector Name *</Label>
                  <Input
                    id="collector"
                    value={formData.collector}
                    onChange={(e) => setFormData({ ...formData, collector: e.target.value })}
                    placeholder="Officer John Doe"
                    required
                    data-testid="input-collector"
                  />
                </div>

                <div className="space-y-2 col-span-2">
                  <Label htmlFor="description">Description *</Label>
                  <Textarea
                    id="description"
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    placeholder="Describe the evidence..."
                    required
                    data-testid="input-description"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="collectedDate">Collection Date *</Label>
                  <Input
                    id="collectedDate"
                    type="date"
                    value={formData.collectedDate}
                    onChange={(e) => setFormData({ ...formData, collectedDate: e.target.value })}
                    required
                    data-testid="input-date"
                  />
                </div>
              </div>
            </div>
          )}

          <DialogFooter>
            <Button type="button" variant="outline" onClick={handleClose} data-testid="button-cancel">
              Cancel
            </Button>
            {step === 2 && (
              <Button type="submit" data-testid="button-submit">
                Submit to Blockchain
              </Button>
            )}
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
