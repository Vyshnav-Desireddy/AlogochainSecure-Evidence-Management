import EvidenceList from '../EvidenceList';

export default function EvidenceListExample() {
  const evidence = [
    {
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
    },
    {
      id: "ev-002",
      caseId: "CASE-2025-002",
      description: "Fingerprint evidence from crime scene",
      collector: "Officer Sarah Johnson",
      collectedDate: "2025-10-29",
      fileHash: "b4c6d8e0f1a2...",
      cid: "QmY6l9k0...",
      fileName: "fingerprints.pdf",
      fileType: "application/pdf",
      txId: "ALGO-TX-1730371490456-def789",
      blockTimestamp: "2025-10-29T10:15:00Z",
      currentCustodian: "Mike Chen",
      currentRole: "Lab" as const,
      status: "Pending" as const,
    },
  ];

  return (
    <div className="h-screen bg-background">
      <EvidenceList
        evidence={evidence}
        onSelectEvidence={(ev) => console.log('Selected:', ev)}
      />
    </div>
  );
}
