import AuditLogPanel from '../AuditLogPanel';

export default function AuditLogPanelExample() {
  const events = [
    {
      id: "ae-001",
      evidenceId: "ev-001",
      caseId: "CASE-2025-001",
      type: "added" as const,
      role: "Officer" as const,
      person: "John Smith",
      note: "Security camera footage from incident collected and recorded",
      txId: "ALGO-TX-1730457890123-abc123",
      timestamp: "2025-10-30T14:30:00Z",
    },
    {
      id: "ae-002",
      evidenceId: "ev-001",
      caseId: "CASE-2025-001",
      type: "transferred" as const,
      role: "Officer" as const,
      person: "John Smith",
      note: "Evidence transferred to Lab for analysis",
      txId: "ALGO-TX-1730458123456-def456",
      timestamp: "2025-10-30T15:45:00Z",
    },
    {
      id: "ae-003",
      evidenceId: "ev-001",
      caseId: "CASE-2025-001",
      type: "verified" as const,
      role: "Lab" as const,
      person: "Jane Wilson",
      note: "Evidence integrity verified successfully",
      txId: "ALGO-TX-1730459000000-ghi789",
      timestamp: "2025-10-30T16:20:00Z",
    },
  ];

  return (
    <div className="h-screen">
      <AuditLogPanel events={events} />
    </div>
  );
}
