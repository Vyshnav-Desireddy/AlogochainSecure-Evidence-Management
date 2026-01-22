import { type User, type InsertUser, type Evidence, type AuditEvent, type CustodyTransfer, type LabDetails } from "@shared/schema";
import { randomUUID } from "crypto";

// modify the interface with any CRUD methods
// you might need

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  // Evidence
  listEvidence(): Promise<Evidence[]>;
  getEvidence(id: string): Promise<Evidence | undefined>;
  createEvidence(e: Omit<Evidence, "id" | "txId" | "blockTimestamp"> & Partial<Pick<Evidence, "txId" | "blockTimestamp" | "status">>): Promise<Evidence>;
  updateEvidence(id: string, updates: Partial<Evidence>): Promise<Evidence | undefined>;
  setLabDetails(id: string, details: LabDetails, labHash: string): Promise<Evidence | undefined>;
  // Transfers
  addTransfer(t: Omit<CustodyTransfer, "id" | "txId" | "timestamp"> & Partial<Pick<CustodyTransfer, "txId" | "timestamp">>): Promise<CustodyTransfer>;
  listTransfers(evidenceId?: string): Promise<CustodyTransfer[]>;
  // Audit
  addAudit(a: Omit<AuditEvent, "id" | "timestamp" | "txId"> & Partial<Pick<AuditEvent, "timestamp" | "txId">>): Promise<AuditEvent>;
  listAudits(evidenceId?: string): Promise<AuditEvent[]>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private evidences: Map<string, Evidence>;
  private audits: AuditEvent[];
  private transfers: CustodyTransfer[];

  constructor() {
    this.users = new Map();
    this.evidences = new Map();
    this.audits = [];
    this.transfers = [];
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async listEvidence(): Promise<Evidence[]> {
    return Array.from(this.evidences.values());
  }

  async getEvidence(id: string): Promise<Evidence | undefined> {
    return this.evidences.get(id);
  }

  async createEvidence(e: Omit<Evidence, "id" | "txId" | "blockTimestamp"> & Partial<Pick<Evidence, "txId" | "blockTimestamp" | "status">>): Promise<Evidence> {
    const id = `ev-${Date.now()}-${Math.random().toString(36).slice(2,8)}`;
    const txId = e.txId ?? `ALGO-TX-${Date.now()}-${Math.random().toString(36).slice(2,8)}`;
    const blockTimestamp = e.blockTimestamp ?? new Date().toISOString();
    const status = e.status ?? "Pending";
    const evidence: Evidence = { ...e, id, txId, blockTimestamp, status } as Evidence;
    this.evidences.set(id, evidence);
    return evidence;
  }

  async updateEvidence(id: string, updates: Partial<Evidence>): Promise<Evidence | undefined> {
    const current = this.evidences.get(id);
    if (!current) return undefined;
    const updated = { ...current, ...updates } as Evidence;
    this.evidences.set(id, updated);
    return updated;
  }

  async setLabDetails(id: string, details: LabDetails, labHash: string): Promise<Evidence | undefined> {
    return this.updateEvidence(id, { labDetails: details, labHash });
  }

  async addTransfer(t: Omit<CustodyTransfer, "id" | "txId" | "timestamp"> & Partial<Pick<CustodyTransfer, "txId" | "timestamp">>): Promise<CustodyTransfer> {
    const id = `ct-${Date.now()}-${Math.random().toString(36).slice(2,6)}`;
    const txId = t.txId ?? `ALGO-TX-${Date.now()}-${Math.random().toString(36).slice(2,8)}`;
    const timestamp = t.timestamp ?? new Date().toISOString();
    const transfer: CustodyTransfer = { id, txId, timestamp, ...t } as CustodyTransfer;
    this.transfers.push(transfer);
    // also update evidence custodian/role/status
    const ev = await this.getEvidence(transfer.evidenceId);
    if (ev) {
      await this.updateEvidence(ev.id, { currentCustodian: transfer.toPerson, currentRole: transfer.toRole, status: "Transferred" });
    }
    return transfer;
  }

  async listTransfers(evidenceId?: string): Promise<CustodyTransfer[]> {
    return evidenceId ? this.transfers.filter(t => t.evidenceId === evidenceId) : this.transfers;
  }

  async addAudit(a: Omit<AuditEvent, "id" | "timestamp" | "txId"> & Partial<Pick<AuditEvent, "timestamp" | "txId">>): Promise<AuditEvent> {
    const id = `ae-${Date.now()}-${Math.random().toString(36).slice(2,6)}`;
    const txId = a.txId ?? `ALGO-TX-${Date.now()}-${Math.random().toString(36).slice(2,8)}`;
    const timestamp = a.timestamp ?? new Date().toISOString();
    const audit: AuditEvent = { id, txId, timestamp, ...a } as AuditEvent;
    this.audits.unshift(audit);
    return audit;
  }

  async listAudits(evidenceId?: string): Promise<AuditEvent[]> {
    return evidenceId ? this.audits.filter(a => a.evidenceId === evidenceId) : this.audits;
  }
}

export const storage = new MemStorage();
