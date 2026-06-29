import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp, integer, boolean, jsonb } from "drizzle-orm/pg-core";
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

export const instructionSets = pgTable("instruction_sets", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  functionKey: varchar("function_key", { length: 100 }).notNull().unique(),
  instructions: text("instructions").notNull().default(""),
  examples: text("examples").notNull().default(""),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const insertInstructionSetSchema = createInsertSchema(instructionSets).pick({
  functionKey: true,
  instructions: true,
  examples: true,
});

export type InsertInstructionSet = z.infer<typeof insertInstructionSetSchema>;
export type InstructionSet = typeof instructionSets.$inferSelect;

// Cross-Chunk Coherence (CC) Tables
export const mtJobs = pgTable("mt_jobs", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: text("user_id"),
  functionType: text("function_type").notNull(),
  subfunction: text("subfunction"),
  inputText: text("input_text").notNull(),
  inputBoxB: text("input_box_b"),
  skeleton: jsonb("skeleton"),
  isBatch: boolean("is_batch").default(false),
  batchDomains: text("batch_domains").array(),
  status: text("status").default("pending"),
  chunksTotal: integer("chunks_total"),
  chunksCompleted: integer("chunks_completed").default(0),
  finalOutput: text("final_output"),
  violationsFound: jsonb("violations_found"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const insertMtJobSchema = createInsertSchema(mtJobs).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export type InsertMtJob = z.infer<typeof insertMtJobSchema>;
export type MtJob = typeof mtJobs.$inferSelect;

export const mtChunks = pgTable("mt_chunks", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  jobId: varchar("job_id").notNull(),
  chunkIndex: integer("chunk_index").notNull(),
  domain: text("domain"),
  chunkInput: text("chunk_input"),
  chunkOutput: text("chunk_output"),
  mappingsAdded: jsonb("mappings_added"),
  axiomsAddressed: integer("axioms_addressed").array(),
  definitionsAdded: jsonb("definitions_added"),
  warnings: text("warnings").array(),
  status: text("status").default("pending"),
  retryCount: integer("retry_count").default(0),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertMtChunkSchema = createInsertSchema(mtChunks).omit({
  id: true,
  createdAt: true,
});

export type InsertMtChunk = z.infer<typeof insertMtChunkSchema>;
export type MtChunk = typeof mtChunks.$inferSelect;

export const mtInterpretations = pgTable("mt_interpretations", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  jobId: varchar("job_id").notNull(),
  domain: text("domain").notNull(),
  universeDescription: text("universe_description"),
  symbolMappings: jsonb("symbol_mappings"),
  axiomVerifications: jsonb("axiom_verifications"),
  interpretationSummary: text("interpretation_summary"),
  allPrimitivesMapped: boolean("all_primitives_mapped"),
  allAxiomsVerified: boolean("all_axioms_verified"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertMtInterpretationSchema = createInsertSchema(mtInterpretations).omit({
  id: true,
  createdAt: true,
});

export type InsertMtInterpretation = z.infer<typeof insertMtInterpretationSchema>;
export type MtInterpretation = typeof mtInterpretations.$inferSelect;
