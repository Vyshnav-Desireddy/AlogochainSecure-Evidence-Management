import { useEffect, useState } from "react";
import TopNavBar from "@/components/TopNavBar";
import Sidebar from "@/components/Sidebar";
import EvidenceList from "@/components/EvidenceList";
import EvidenceDetail from "@/components/EvidenceDetail";
import LabDetailsModal from "@/components/LabDetailsModal";
import AuditLogPanel from "@/components/AuditLogPanel";
import AddEvidenceModal from "@/components/AddEvidenceModal";
import TransferCustodyModal from "@/components/TransferCustodyModal";
import VerificationDisplay from "@/components/VerificationDisplay";
import type { Role, Evidence, AuditEvent, CustodyTransfer } from "@shared/schema";
import { apiRequest } from "@/lib/queryClient";

export default function Home() {
  const [currentRole, setCurrentRole] = useState<Role>("Officer");
  const [selectedEvidence, setSelectedEvidence] = useState<Evidence | null>(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showTransferModal, setShowTransferModal] = useState(false);
  const [showLabDetailsModal, setShowLabDetailsModal] = useState(false);
  const [verificationResult, setVerificationResult] = useState<any>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [filters, setFilters] = useState<{ roles: Role[]; statuses: string[] }>({
    roles: [],
    statuses: [],
  });

  // todo: remove mock functionality - Sample seed data for demo
  const [evidenceList, setEvidenceList] = useState<Evidence[]>([
    {
      id: "ev-001",
      caseId: "CASE-2025-001",
      description: "Security camera footage from incident",
      collector: "Officer John Smith",
      collectedDate: "2025-10-30",
      fileHash: "a3b5c8d9e1f2a7b4c6d8e0f1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1",
      cid: "QmX5k8j9h2g1f0e9d8c7b6a5z4y3x2w1v0u9t8s7r6q5p4o3n2m1",
      fileName: "evidence.mp4",
      fileType: "video/mp4",
      txId: "ALGO-TX-1730457890123-abc123def456",
      blockTimestamp: "2025-10-30T14:30:00Z",
      currentCustodian: "Jane Wilson",
      currentRole: "Lab",
      status: "Verified",
    },
    {
      id: "ev-002",
      caseId: "CASE-2025-002",
      description: "Fingerprint evidence from crime scene",
      collector: "Officer Sarah Johnson",
      collectedDate: "2025-10-29",
      fileHash: "b4c6d8e0f1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8",
      cid: "QmY6l9k0i8h7g6f5e4d3c2b1a0z9y8x7w6v5u4t3s2r1q0p9o8n7m6l5k4j3i2h1",
      fileName: "fingerprints.pdf",
      fileType: "application/pdf",
      txId: "ALGO-TX-1730371490456-def789ghi012",
      blockTimestamp: "2025-10-29T10:15:00Z",
      currentCustodian: "Mike Chen",
      currentRole: "Lab",
      status: "Pending",
    },
    {
      id: "ev-003",
      caseId: "CASE-2025-003",
      description: "Digital forensics report and analysis",
      collector: "Tech Specialist Amy Lee",
      collectedDate: "2025-10-28",
      fileHash: "c5d7e9f0a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8",
      cid: "QmZ7m0l9k8j7i6h5g4f3e2d1c0b9a8z7y6x5w4v3u2t1s0r9q8p7o6n5m4l3k2j1",
      fileName: "forensics.pdf",
      fileType: "application/pdf",
      txId: "ALGO-TX-1730285090789-jkl345mno678",
      blockTimestamp: "2025-10-28T08:45:00Z",
      currentCustodian: "Judge Roberts",
      currentRole: "Court",
      status: "Transferred",
    },
  ]);

  // todo: remove mock functionality
  const [auditEvents, setAuditEvents] = useState<AuditEvent[]>([
    {
      id: "ae-001",
      evidenceId: "ev-001",
      caseId: "CASE-2025-001",
      type: "added",
      role: "Officer",
      person: "John Smith",
      note: "Security camera footage from incident collected and recorded",
      txId: "ALGO-TX-1730457890123-abc123",
      timestamp: "2025-10-30T14:30:00Z",
    },
    {
      id: "ae-002",
      evidenceId: "ev-001",
      caseId: "CASE-2025-001",
      type: "transferred",
      role: "Officer",
      person: "John Smith",
      note: "Evidence transferred to Lab for analysis",
      txId: "ALGO-TX-1730458123456-def456",
      timestamp: "2025-10-30T15:45:00Z",
    },
    {
      id: "ae-003",
      evidenceId: "ev-001",
      caseId: "CASE-2025-001",
      type: "verified",
      role: "Lab",
      person: "Jane Wilson",
      note: "Evidence integrity verified successfully",
      txId: "ALGO-TX-1730459000000-ghi789",
      timestamp: "2025-10-30T16:20:00Z",
    },
    {
      id: "ae-004",
      evidenceId: "ev-002",
      caseId: "CASE-2025-002",
      type: "added",
      role: "Officer",
      person: "Sarah Johnson",
      note: "Fingerprint evidence collected from crime scene",
      txId: "ALGO-TX-1730371490456-def789",
      timestamp: "2025-10-29T10:15:00Z",
    },
    {
      id: "ae-005",
      evidenceId: "ev-003",
      caseId: "CASE-2025-003",
      type: "transferred",
      role: "Lab",
      person: "Mike Chen",
      note: "Analysis complete, forwarded to Court",
      txId: "ALGO-TX-1730285090789-jkl345",
      timestamp: "2025-10-28T14:30:00Z",
    },
    {
      id: "ae-006",
      evidenceId: "ev-003",
      caseId: "CASE-2025-003",
      type: "added",
      role: "Officer",
      person: "Amy Lee",
      note: "Digital forensics report prepared",
      txId: "ALGO-TX-1730285090789-jkl345",
      timestamp: "2025-10-28T08:45:00Z",
    },
  ]);

  useEffect(() => {
    (async () => {
      try {
        const evRes = await fetch("/api/evidence", { credentials: "include" });
        if (evRes.ok) {
          const items = await evRes.json();
          if (Array.isArray(items) && items.length > 0) {
            setEvidenceList(items);
          }
        }
        const auRes = await fetch("/api/audits", { credentials: "include" });
        if (auRes.ok) {
          const logs = await auRes.json();
          if (Array.isArray(logs)) setAuditEvents(logs);
        }
      } catch {}
    })();
  }, []);

  // todo: remove mock functionality
  const [custodyHistory] = useState<CustodyTransfer[]>([
    {
      id: "ct-001",
      evidenceId: "ev-001",
      fromRole: "Officer",
      fromPerson: "John Smith",
      toRole: "Lab",
      toPerson: "Jane Wilson",
      note: "Evidence transferred to Lab for forensic analysis",
      txId: "ALGO-TX-1730458123456-def456",
      timestamp: "2025-10-30T15:45:00Z",
    },
  ]);


  const handleAddEvidence = async (data: any) => {
    console.log("Adding evidence:", data);
    try {
      const res = await apiRequest("POST", "/api/evidence", {
        caseId: data.caseId,
        description: data.description,
        collector: data.collector,
        collectedDate: data.collectedDate,
        fileHash: data.fileHash,
        cid: "",
        fileName: data.fileName,
        fileType: data.fileType,
      });
      const created: Evidence = await res.json();
      setEvidenceList([created, ...evidenceList]);
      // refresh audits list
      const auRes = await fetch("/api/audits", { credentials: "include" });
      if (auRes.ok) setAuditEvents(await auRes.json());
    } catch (e) {
      console.error(e);
    }
  };

  const handleTransferCustody = async (data: { toRole: Role; toPerson: string; note: string }) => {
    if (!selectedEvidence) return;

    console.log("Transferring custody:", data);

    try {
      const res = await apiRequest("POST", "/api/transfers", {
        evidenceId: selectedEvidence.id,
        toRole: data.toRole,
        toPerson: data.toPerson,
        note: data.note,
      });
      const payload = await res.json();
      const updated: Evidence = payload.evidence;
      setEvidenceList(evidenceList.map(ev => ev.id === updated.id ? updated : ev));
      setSelectedEvidence(updated);
      const auRes = await fetch("/api/audits?evidenceId=" + encodeURIComponent(updated.id), { credentials: "include" });
      if (auRes.ok) setAuditEvents(await auRes.json());
    } catch (e) {
      console.error(e);
    }
  };

  async function computeSHA256(input: string): Promise<string> {
    const enc = new TextEncoder();
    const bytes = enc.encode(input);
    const digest = await crypto.subtle.digest("SHA-256", bytes);
    const hex = Array.from(new Uint8Array(digest)).map(b => b.toString(16).padStart(2, "0")).join("");
    return hex;
  }

  const handleVerify = async () => {
    if (!selectedEvidence) return;

    try {
      const res = await apiRequest("POST", `/api/evidence/${selectedEvidence.id}/verify`);
      const payload = await res.json();
      const updated: Evidence = payload.evidence;
      const verified: boolean = payload.verified;
      setEvidenceList(evidenceList.map(ev => ev.id === updated.id ? updated : ev));
      setSelectedEvidence(updated);

      // refresh audits for this evidence
      const auRes = await fetch("/api/audits?evidenceId=" + encodeURIComponent(updated.id), { credentials: "include" });
      if (auRes.ok) setAuditEvents(await auRes.json());

      setVerificationResult({
        verified,
        proof: {
          txId: updated.txId,
          timestamp: updated.blockTimestamp,
          storedHash: updated.labHash || updated.fileHash,
          computedHash: payload.detailsHash || updated.fileHash,
          cid: updated.cid,
        },
      });
    } catch (e) {
      console.error(e);
    }
  };

  const handleSaveLabDetails = async (details: any) => {
    if (!selectedEvidence) return;
    // Compute integrity hash of lab details
    const labHash = await computeSHA256(JSON.stringify(details));
    try {
      const res = await apiRequest("POST", `/api/evidence/${selectedEvidence.id}/lab-details`, {
        details,
        labHash,
      });
      const updated: Evidence = await res.json();
      setEvidenceList(evidenceList.map(ev => ev.id === updated.id ? updated : ev));
      setSelectedEvidence(updated);
      const auRes = await fetch("/api/audits?evidenceId=" + encodeURIComponent(updated.id), { credentials: "include" });
      if (auRes.ok) setAuditEvents(await auRes.json());
    } catch (e) {
      console.error(e);
    }
  };

  const filteredEvidence = evidenceList.filter((ev) => {
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      if (
        !ev.caseId.toLowerCase().includes(query) &&
        !ev.txId.toLowerCase().includes(query) &&
        !ev.fileHash.toLowerCase().includes(query) &&
        !ev.description.toLowerCase().includes(query)
      ) {
        return false;
      }
    }

    if (filters.roles.length > 0 && !filters.roles.includes(ev.currentRole)) {
      return false;
    }

    if (filters.statuses.length > 0 && !filters.statuses.includes(ev.status)) {
      return false;
    }

    return true;
  });

  return (
    <div className="h-screen flex flex-col">
      <TopNavBar
        currentRole={currentRole}
        onRoleChange={setCurrentRole}
        onAddEvidence={() => setShowAddModal(true)}
      />

      <div className="flex-1 flex overflow-hidden">
        <Sidebar onSearchChange={setSearchQuery} onFilterChange={setFilters} />

        <main className="flex-1 overflow-hidden">
          {selectedEvidence ? (
            <EvidenceDetail
              evidence={selectedEvidence}
              custodyHistory={custodyHistory.filter(
                (ct) => ct.evidenceId === selectedEvidence.id
              )}
              onVerify={handleVerify}
              onTransfer={() => setShowTransferModal(true)}
              onBack={() => setSelectedEvidence(null)}
              currentRole={currentRole}
              onEditLabDetails={() => setShowLabDetailsModal(true)}
            />
          ) : (
            <EvidenceList
              evidence={filteredEvidence}
              onSelectEvidence={setSelectedEvidence}
            />
          )}
        </main>

        <AuditLogPanel events={auditEvents} />
      </div>

      <AddEvidenceModal
        open={showAddModal}
        onClose={() => setShowAddModal(false)}
        onSubmit={handleAddEvidence}
      />

      <TransferCustodyModal
        open={showTransferModal}
        onClose={() => setShowTransferModal(false)}
        evidence={selectedEvidence}
        currentRole={currentRole}
        onSubmit={handleTransferCustody}
      />

      <VerificationDisplay
        open={!!verificationResult}
        onClose={() => setVerificationResult(null)}
        result={verificationResult}
      />

      <LabDetailsModal
        open={showLabDetailsModal && !!selectedEvidence && currentRole === "Lab"}
        onClose={() => setShowLabDetailsModal(false)}
        onSubmit={handleSaveLabDetails}
      />
    </div>
  );
}
