import type { Express, Request, Response } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { transferCustodySchema, type LabDetails } from "@shared/schema";
import { z } from "zod";
import crypto from "crypto";

export async function registerRoutes(app: Express): Promise<Server> {
  // put application routes here
  // prefix all routes with /api

  // use storage to perform CRUD operations on the storage interface
  // e.g. storage.insertUser(user) or storage.getUserByUsername(username)
  app.get("/api/health", (_req, res) => res.json({ ok: true }));

  // Evidence
  app.get("/api/evidence", async (_req, res) => {
    const items = await storage.listEvidence();
    res.json(items);
  });

  app.get("/api/evidence/:id", async (req, res) => {
    const ev = await storage.getEvidence(req.params.id);
    if (!ev) return res.status(404).json({ message: "Not found" });
    res.json(ev);
  });

  const serverInsertEvidenceSchema = z.object({
    caseId: z.string().min(1),
    description: z.string().min(1),
    collector: z.string().min(1),
    collectedDate: z.string().min(1),
    fileHash: z.string().optional(),
    cid: z.string().optional(),
    fileName: z.string().optional(),
    fileType: z.string().optional(),
  });

  app.post("/api/evidence", async (req: Request, res: Response) => {
    const parsed = serverInsertEvidenceSchema.safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ message: parsed.error.message });
    const { caseId, description, collector, collectedDate } = parsed.data;
    const evidence = await storage.createEvidence({
      caseId,
      description,
      collector,
      collectedDate,
      fileHash: req.body.fileHash || "",
      cid: req.body.cid || "",
      fileName: req.body.fileName || "unknown",
      fileType: req.body.fileType || "application/octet-stream",
      currentCustodian: collector,
      currentRole: "Officer",
    } as any);
    await storage.addAudit({
      evidenceId: evidence.id,
      caseId: evidence.caseId,
      type: "added",
      role: "Officer",
      person: collector,
      note: `Evidence added: ${description}`,
    });
    res.status(201).json(evidence);
  });

  // Lab details
  app.post("/api/evidence/:id/lab-details", async (req: Request, res: Response) => {
    const { id } = req.params;
    const details = req.body.details as LabDetails;
    if (!details) return res.status(400).json({ message: "details required" });
    const ev = await storage.getEvidence(id);
    if (!ev) return res.status(404).json({ message: "Not found" });

    // Compute integrity hash on server to avoid trusting client
    const computedHash = crypto.createHash("sha256").update(JSON.stringify(details)).digest("hex");

    let updated;
    if (ev.status === "Verified") {
      // Post-verification change: treat as tamper; keep old labHash so mismatch occurs
      updated = await storage.updateEvidence(id, { labDetails: details, status: "Tampered" });
      await storage.addAudit({
        evidenceId: id,
        caseId: ev.caseId,
        type: "tampered",
        role: ev.currentRole,
        person: ev.currentCustodian,
        note: "Lab details modified after verification",
      });
    } else {
      // Before verification: set/update hash with details
      updated = await storage.setLabDetails(id, details, computedHash);
      await storage.addAudit({
        evidenceId: id,
        caseId: ev.caseId,
        type: "added",
        role: "Lab",
        person: details.examiner,
        note: `Lab details recorded (${details.classification})`,
      });
    }

    res.json(updated);
  });

  // Transfers
  app.post("/api/transfers", async (req: Request, res: Response) => {
    const parsed = transferCustodySchema.safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ message: parsed.error.message });
    const { evidenceId, toRole, toPerson, note } = parsed.data;
    const ev = await storage.getEvidence(evidenceId);
    if (!ev) return res.status(404).json({ message: "Evidence not found" });
    const transfer = await storage.addTransfer({
      evidenceId,
      fromRole: ev.currentRole,
      fromPerson: ev.currentCustodian,
      toRole,
      toPerson,
      note,
    });
    await storage.addAudit({
      evidenceId,
      caseId: ev.caseId,
      type: "transferred",
      role: ev.currentRole,
      person: ev.currentCustodian,
      note,
    });
    const updatedEv = await storage.getEvidence(evidenceId);
    res.status(201).json({ transfer, evidence: updatedEv });
  });

  // Audits
  app.get("/api/audits", async (req, res) => {
    const list = await storage.listAudits(req.query.evidenceId as string | undefined);
    res.json(list);
  });

  // Verification - server side
  app.post("/api/evidence/:id/verify", async (req: Request, res: Response) => {
    const { id } = req.params;
    const ev = await storage.getEvidence(id);
    if (!ev) return res.status(404).json({ verified: false, message: "Evidence not found" });

    let verified = true;
    let reason = "ok";
    let currentLabHash: string | undefined = undefined;
    if (ev.labDetails && ev.labHash) {
      const computed = crypto.createHash("sha256").update(JSON.stringify(ev.labDetails)).digest("hex");
      currentLabHash = computed;
      if (computed !== ev.labHash) {
        verified = false;
        reason = "lab_details_hash_mismatch";
      }
    } else {
      // Require lab details to verify
      verified = false;
      reason = "missing_lab_details";
    }

    if (verified) {
      await storage.updateEvidence(ev.id, { status: "Verified" });
      await storage.addAudit({
        evidenceId: ev.id,
        caseId: ev.caseId,
        type: "verified",
        role: ev.currentRole,
        person: ev.currentCustodian,
        note: "Evidence integrity verified successfully",
        txId: ev.txId,
      });
    } else if (reason === "lab_details_hash_mismatch") {
      // Only mark tampered on integrity mismatch
      await storage.updateEvidence(ev.id, { status: "Tampered" });
      await storage.addAudit({
        evidenceId: ev.id,
        caseId: ev.caseId,
        type: "tampered",
        role: ev.currentRole,
        person: ev.currentCustodian,
        note: "Verification failed: lab details integrity mismatch",
      });
    }

    const updated = await storage.getEvidence(ev.id);
    return res.json({ verified, reason, evidence: updated, detailsHash: currentLabHash });
  });

  const httpServer = createServer(app);

  return httpServer;
}
