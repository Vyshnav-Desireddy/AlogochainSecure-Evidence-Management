import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Search, Filter } from "lucide-react";
import { useState } from "react";
import type { Role } from "@shared/schema";

interface SidebarProps {
  onSearchChange: (query: string) => void;
  onFilterChange: (filters: { roles: Role[]; statuses: string[] }) => void;
}

export default function Sidebar({ onSearchChange, onFilterChange }: SidebarProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedRoles, setSelectedRoles] = useState<Role[]>([]);
  const [selectedStatuses, setSelectedStatuses] = useState<string[]>([]);

  const handleSearchChange = (value: string) => {
    setSearchQuery(value);
    onSearchChange(value);
  };

  const handleRoleToggle = (role: Role, checked: boolean) => {
    const newRoles = checked
      ? [...selectedRoles, role]
      : selectedRoles.filter((r) => r !== role);
    setSelectedRoles(newRoles);
    onFilterChange({ roles: newRoles, statuses: selectedStatuses });
  };

  const handleStatusToggle = (status: string, checked: boolean) => {
    const newStatuses = checked
      ? [...selectedStatuses, status]
      : selectedStatuses.filter((s) => s !== status);
    setSelectedStatuses(newStatuses);
    onFilterChange({ roles: selectedRoles, statuses: newStatuses });
  };

  return (
    <div className="w-64 border-r bg-card h-full overflow-y-auto">
      <div className="p-4 space-y-6">
        <div className="space-y-2">
          <Label className="text-sm font-medium">Search Evidence</Label>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Case ID, TX ID, Hash..."
              value={searchQuery}
              onChange={(e) => handleSearchChange(e.target.value)}
              className="pl-10"
              data-testid="input-search"
            />
          </div>
        </div>

        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-muted-foreground" />
            <Label className="text-sm font-medium">Filter by Role</Label>
          </div>
          <div className="space-y-2">
            {(["Officer", "Lab", "Court"] as Role[]).map((role) => (
              <div key={role} className="flex items-center space-x-2">
                <Checkbox
                  id={`role-${role}`}
                  checked={selectedRoles.includes(role)}
                  onCheckedChange={(checked) => handleRoleToggle(role, checked as boolean)}
                  data-testid={`filter-role-${role.toLowerCase()}`}
                />
                <label
                  htmlFor={`role-${role}`}
                  className="text-sm cursor-pointer"
                >
                  {role}
                </label>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          <Label className="text-sm font-medium">Filter by Status</Label>
          <div className="space-y-2">
            {["Verified", "Pending", "Transferred", "Tampered"].map((status) => (
              <div key={status} className="flex items-center space-x-2">
                <Checkbox
                  id={`status-${status}`}
                  checked={selectedStatuses.includes(status)}
                  onCheckedChange={(checked) => handleStatusToggle(status, checked as boolean)}
                  data-testid={`filter-status-${status.toLowerCase()}`}
                />
                <label
                  htmlFor={`status-${status}`}
                  className="text-sm cursor-pointer"
                >
                  {status}
                </label>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
