import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useState } from "react";
import type { LabClassification, LabDetails } from "@shared/schema";

interface LabDetailsModalProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (details: LabDetails) => void;
}

export default function LabDetailsModal({ open, onClose, onSubmit }: LabDetailsModalProps) {
  const [form, setForm] = useState<LabDetails>({
    classification: "Murder",
    examiner: "",
    examinationDate: new Date().toISOString().split("T")[0],
    notes: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(form);
    handleClose();
  };

  const handleClose = () => {
    setForm({
      classification: "Murder",
      examiner: "",
      examinationDate: new Date().toISOString().split("T")[0],
      notes: "",
    });
    onClose();
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Lab Case Details</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Classification *</Label>
              <Select value={form.classification} onValueChange={(v: LabClassification) => setForm({ ...form, classification: v })}>
                <SelectTrigger>
                  <SelectValue placeholder="Select classification" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Murder">Murder</SelectItem>
                  <SelectItem value="Suicide">Suicide</SelectItem>
                  <SelectItem value="Accident">Accident</SelectItem>
                  <SelectItem value="Natural">Natural</SelectItem>
                  <SelectItem value="Undetermined">Undetermined</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Examiner Name *</Label>
              <Input
                value={form.examiner}
                onChange={(e) => setForm({ ...form, examiner: e.target.value })}
                placeholder="Dr. Jane Doe"
                required
              />
            </div>

            <div className="space-y-2">
              <Label>Examination Date *</Label>
              <Input
                type="date"
                value={form.examinationDate}
                onChange={(e) => setForm({ ...form, examinationDate: e.target.value })}
                required
              />
            </div>

            <div className="space-y-2 col-span-2">
              <Label>Notes *</Label>
              <Textarea
                value={form.notes}
                onChange={(e) => setForm({ ...form, notes: e.target.value })}
                placeholder="Observations and findings..."
                required
              />
            </div>
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={handleClose}>Cancel</Button>
            <Button type="submit">Save</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
