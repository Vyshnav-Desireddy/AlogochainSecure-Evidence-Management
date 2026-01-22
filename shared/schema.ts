import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

export type Role = "Officer" | "Lab" | "Court";

export type LabClassification = "Murder" | "Suicide" | "Accident" | "Natural" | "Undetermined";

export type LabDetails = {
  classification: LabClassification;
  examiner: string;
  examinationDate: string;
  notes: string;
};

export type Evidence = {
  id: string;
  caseId: string;
  description: string;
  collector: string;
  collectedDate: string;
  fileHash: string;
  cid: string;
  fileName: string;
  fileType: string;
  txId: string;
  blockTimestamp: string;
  currentCustodian: string;
  currentRole: Role;
  status: "Verified" | "Pending" | "Transferred" | "Tampered";
  labDetails?: LabDetails;
  labHash?: string;
};

export type CustodyTransfer = {
  id: string;
  evidenceId: string;
  fromRole: Role;
  fromPerson: string;
  toRole: Role;
  toPerson: string;
  note: string;
  txId: string;
  timestamp: string;
};

export type AuditEvent = {
  id: string;
  evidenceId: string;
  caseId: string;
  type: "added" | "transferred" | "verified" | "tampered";
  role: Role;
  person: string;
  note: string;
  txId: string;
  timestamp: string;
};

export const insertEvidenceSchema = z.object({
  caseId: z.string().min(1, "Case ID is required"),
  description: z.string().min(1, "Description is required"),
  collector: z.string().min(1, "Collector name is required"),
  collectedDate: z.string().min(1, "Collection date is required"),
  file: z.instanceof(File).optional(),
});

export type InsertEvidence = z.infer<typeof insertEvidenceSchema>;

export const transferCustodySchema = z.object({
  evidenceId: z.string(),
  toRole: z.enum(["Officer", "Lab", "Court"]),
  toPerson: z.string().min(1, "Recipient name is required"),
  note: z.string().min(1, "Note is required"),
});

export type TransferCustody = z.infer<typeof transferCustodySchema>;
