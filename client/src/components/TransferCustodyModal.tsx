import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Card } from "@/components/ui/card";
import { useState } from "react";
import type { Evidence, Role } from "@shared/schema";

interface TransferCustodyModalProps {
  open: boolean;
  onClose: () => void;
  evidence: Evidence | null;
  currentRole: Role;
  onSubmit: (data: { toRole: Role; toPerson: string; note: string }) => void;
}

export default function TransferCustodyModal({
  open,
  onClose,
  evidence,
  currentRole,
  onSubmit,
}: TransferCustodyModalProps) {
  const [toRole, setToRole] = useState<Role>("Lab");
  const [toPerson, setToPerson] = useState("");
  const [note, setNote] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({ toRole, toPerson, note });
    handleClose();
  };

  const handleClose = () => {
    setToRole("Lab");
    setToPerson("");
    setNote("");
    onClose();
  };

  if (!evidence) return null;

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle>Transfer Custody</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          <Card className="p-4 bg-muted/30">
            <p className="text-sm text-muted-foreground">Evidence</p>
            <p className="font-medium">{evidence.description}</p>
            <p className="text-xs text-muted-foreground mt-1">Case {evidence.caseId}</p>
          </Card>

          <div className="space-y-3">
            <Label>Transfer to Role *</Label>
            <RadioGroup value={toRole} onValueChange={(value) => setToRole(value as Role)}>
              {(["Officer", "Lab", "Court"] as Role[]).map((role) => (
                <div key={role} className="flex items-center space-x-2 p-4 rounded-lg border hover-elevate cursor-pointer">
                  <RadioGroupItem value={role} id={`role-${role}`} data-testid={`radio-role-${role.toLowerCase()}`} />
                  <Label htmlFor={`role-${role}`} className="flex-1 cursor-pointer">
                    {role}
                  </Label>
                </div>
              ))}
            </RadioGroup>
          </div>

          <div className="space-y-2">
            <Label htmlFor="toPerson">Recipient Name *</Label>
            <Input
              id="toPerson"
              value={toPerson}
              onChange={(e) => setToPerson(e.target.value)}
              placeholder="Enter recipient name"
              required
              data-testid="input-recipient"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="note">Transfer Note *</Label>
            <Textarea
              id="note"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Reason for transfer..."
              className="h-24"
              required
              data-testid="input-note"
            />
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={handleClose} data-testid="button-cancel">
              Cancel
            </Button>
            <Button type="submit" data-testid="button-submit">
              Transfer Custody
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
