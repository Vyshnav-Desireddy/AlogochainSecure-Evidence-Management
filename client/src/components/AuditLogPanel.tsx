import { ScrollArea } from "@/components/ui/scroll-area";
import { Shield, ArrowRight, CheckCircle, AlertTriangle } from "lucide-react";
import type { AuditEvent } from "@shared/schema";

interface AuditLogPanelProps {
  events: AuditEvent[];
}

export default function AuditLogPanel({ events }: AuditLogPanelProps) {
  const getEventIcon = (type: AuditEvent["type"]) => {
    switch (type) {
      case "added":
        return Shield;
      case "transferred":
        return ArrowRight;
      case "verified":
        return CheckCircle;
      case "tampered":
        return AlertTriangle;
    }
  };

  const getEventColor = (type: AuditEvent["type"]) => {
    switch (type) {
      case "added":
        return "border-blue-500";
      case "transferred":
        return "border-purple-500";
      case "verified":
        return "border-green-500";
      case "tampered":
        return "border-red-500";
    }
  };

  return (
    <div className="w-80 border-l bg-card h-full flex flex-col">
      <div className="p-4 border-b">
        <h2 className="text-lg font-semibold">Live Audit Log</h2>
        <p className="text-xs text-muted-foreground">Real-time blockchain events</p>
      </div>
      
      <ScrollArea className="flex-1">
        <div className="p-4 space-y-3">
          {events.length === 0 ? (
            <div className="text-center py-8 text-sm text-muted-foreground">
              No audit events yet
            </div>
          ) : (
            events.map((event) => {
              const Icon = getEventIcon(event.type);
              const borderColor = getEventColor(event.type);
              
              return (
                <div
                  key={event.id}
                  className={`p-3 rounded-lg border-l-4 bg-muted/30 ${borderColor}`}
                  data-testid={`audit-event-${event.id}`}
                >
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-full bg-background flex items-center justify-center flex-shrink-0">
                      <Icon className="w-4 h-4" />
                    </div>
                    
                    <div className="flex-1 min-w-0 space-y-1">
                      <p className="text-sm font-medium capitalize">{event.type}</p>
                      <p className="text-xs text-muted-foreground line-clamp-2">
                        {event.note}
                      </p>
                      <div className="flex items-center justify-between gap-2 text-xs">
                        <span className="font-medium">{event.person} ({event.role})</span>
                        <span className="font-mono text-muted-foreground">
                          {new Date(event.timestamp).toLocaleTimeString()}
                        </span>
                      </div>
                      <p className="text-xs font-mono text-muted-foreground truncate">
                        {event.txId}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </ScrollArea>
    </div>
  );
}
