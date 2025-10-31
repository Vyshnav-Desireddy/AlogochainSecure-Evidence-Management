import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Shield, Plus } from "lucide-react";
import type { Role } from "@shared/schema";

interface TopNavBarProps {
  currentRole: Role;
  onRoleChange: (role: Role) => void;
  onAddEvidence: () => void;
}

export default function TopNavBar({ currentRole, onRoleChange, onAddEvidence }: TopNavBarProps) {
  return (
    <div className="h-16 border-b bg-card px-8 flex items-center justify-between gap-4">
      <div className="flex items-center gap-3">
        <Shield className="w-8 h-8 text-primary" />
        <div>
          <h1 className="text-xl font-semibold tracking-tight">AlgoChain</h1>
          <p className="text-xs text-muted-foreground">Secure Chain of Custody</p>
        </div>
      </div>
      
      <div className="flex items-center gap-4">
        <Select value={currentRole} onValueChange={(value) => onRoleChange(value as Role)}>
          <SelectTrigger className="w-40" data-testid="select-role">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="Officer" data-testid="role-officer">Officer</SelectItem>
            <SelectItem value="Lab" data-testid="role-lab">Lab</SelectItem>
            <SelectItem value="Court" data-testid="role-court">Court</SelectItem>
          </SelectContent>
        </Select>
        
        <Button onClick={onAddEvidence} data-testid="button-add-evidence">
          <Plus className="w-4 h-4" />
          Add Evidence
        </Button>
      </div>
    </div>
  );
}
