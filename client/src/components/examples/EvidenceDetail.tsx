import EvidenceDetail from '../EvidenceDetail';

export default function EvidenceDetailExample() {
  const evidence = {
    id: "ev-001",
    caseId: "CASE-2025-001",
    description: "Security camera footage from incident",
    collector: "Officer John Smith",
    collectedDate: "2025-10-30",
    fileHash: "a3b5c8d9e1f2a7b4c6d8e0f1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1",
    cid: "QmX5k8j9h2g1f0e9d8c7b6a5z4y3x2w1v0u9t8s7r6q5p4o3n2m1",
    fileName: "evidence.mp4",
    fileType: "video/mp4",
    txId: "ALGO-TX-1730457890123-abc123def456ghi789jkl012mno345pqr678stu901",
    blockTimestamp: "2025-10-30T14:30:00Z",
    currentCustodian: "Jane Wilson",
    currentRole: "Lab" as const,
    status: "Verified" as const,
  };

  const custodyHistory = [
    {
      id: "ct-001",
      evidenceId: "ev-001",
      fromRole: "Officer" as const,
      fromPerson: "John Smith",
      toRole: "Lab" as const,
      toPerson: "Jane Wilson",
      note: "Evidence transferred to Lab for forensic analysis",
      txId: "ALGO-TX-1730458123456-def456",
      timestamp: "2025-10-30T15:45:00Z",
    },
  ];

  return (
    <div className="h-screen bg-background">
      <EvidenceDetail
        evidence={evidence}
        custodyHistory={custodyHistory}
        onVerify={() => console.log('Verify clicked')}
        onTransfer={() => console.log('Transfer clicked')}
        onTamper={() => console.log('Tamper clicked')}
      />
    </div>
  );
}
