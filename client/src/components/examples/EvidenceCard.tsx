import EvidenceCard from '../EvidenceCard';

export default function EvidenceCardExample() {
  const evidence = {
    id: "ev-001",
    caseId: "CASE-2025-001",
    description: "Security camera footage from incident",
    collector: "Officer John Smith",
    collectedDate: "2025-10-30",
    fileHash: "a3b5c8d9e1f2...",
    cid: "QmX5k8j9...",
    fileName: "evidence.mp4",
    fileType: "video/mp4",
    txId: "ALGO-TX-1730457890123-abc123",
    blockTimestamp: "2025-10-30T14:30:00Z",
    currentCustodian: "Jane Wilson",
    currentRole: "Lab" as const,
    status: "Verified" as const,
  };

  return (
    <div className="p-8 max-w-2xl">
      <EvidenceCard
        evidence={evidence}
        onClick={() => console.log('Card clicked')}
      />
    </div>
  );
}
