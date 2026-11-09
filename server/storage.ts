import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import { eq } from "drizzle-orm";
import { getDatabaseUrl } from "./database-url";
import { 
  users, 
  instructionSets,
  mtJobs,
  mtChunks,
  mtInterpretations,
  type User, 
  type InsertUser,
  type InstructionSet,
  type InsertInstructionSet,
  type MtJob,
  type InsertMtJob,
  type MtChunk,
  type InsertMtChunk,
  type MtInterpretation,
  type InsertMtInterpretation
} from "@shared/schema";

const pool = new Pool({
  connectionString: getDatabaseUrl(),
});

const db = drizzle(pool);

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  getInstructionSet(functionKey: string): Promise<InstructionSet | undefined>;
  upsertInstructionSet(data: InsertInstructionSet): Promise<InstructionSet>;
  listInstructionSets(): Promise<InstructionSet[]>;
  
  // CC Job methods
  createMtJob(job: InsertMtJob): Promise<MtJob>;
  getMtJob(id: string): Promise<MtJob | undefined>;
  updateMtJob(id: string, updates: Partial<MtJob>): Promise<MtJob | undefined>;
  
  // CC Chunk methods
  createMtChunk(chunk: InsertMtChunk): Promise<MtChunk>;
  getMtChunk(id: string): Promise<MtChunk | undefined>;
  getMtChunksByJob(jobId: string): Promise<MtChunk[]>;
  updateMtChunk(id: string, updates: Partial<MtChunk>): Promise<MtChunk | undefined>;
  
  // CC Interpretation methods
  createMtInterpretation(interp: InsertMtInterpretation): Promise<MtInterpretation>;
  getMtInterpretationsByJob(jobId: string): Promise<MtInterpretation[]>;
}

export class DatabaseStorage implements IStorage {
  async getUser(id: string): Promise<User | undefined> {
    const result = await db.select().from(users).where(eq(users.id, id));
    return result[0];
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const result = await db.select().from(users).where(eq(users.username, username));
    return result[0];
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const result = await db.insert(users).values(insertUser).returning();
    return result[0];
  }

  async getInstructionSet(functionKey: string): Promise<InstructionSet | undefined> {
    const result = await db.select().from(instructionSets).where(eq(instructionSets.functionKey, functionKey));
    if (result[0]) return result[0];

    const legacyKey = functionKey.includes("-")
      ? functionKey.replace(/-/g, "_")
      : functionKey.replace(/_/g, "-");
    if (legacyKey === functionKey) return undefined;

    const legacyResult = await db
      .select()
      .from(instructionSets)
      .where(eq(instructionSets.functionKey, legacyKey));
    return legacyResult[0];
  }

  async upsertInstructionSet(data: InsertInstructionSet): Promise<InstructionSet> {
    const existing = await this.getInstructionSet(data.functionKey);
    
    if (existing) {
      const result = await db
        .update(instructionSets)
        .set({ 
          instructions: data.instructions, 
          examples: data.examples,
          updatedAt: new Date()
        })
        .where(eq(instructionSets.functionKey, existing.functionKey))
        .returning();
      return result[0];
    } else {
      const result = await db.insert(instructionSets).values(data).returning();
      return result[0];
    }
  }

  async listInstructionSets(): Promise<InstructionSet[]> {
    return await db.select().from(instructionSets);
  }

  // CC Job methods
  async createMtJob(job: InsertMtJob): Promise<MtJob> {
    const result = await db.insert(mtJobs).values(job).returning();
    return result[0];
  }

  async getMtJob(id: string): Promise<MtJob | undefined> {
    const result = await db.select().from(mtJobs).where(eq(mtJobs.id, id));
    return result[0];
  }

  async updateMtJob(id: string, updates: Partial<MtJob>): Promise<MtJob | undefined> {
    const result = await db
      .update(mtJobs)
      .set({ ...updates, updatedAt: new Date() })
      .where(eq(mtJobs.id, id))
      .returning();
    return result[0];
  }

  // CC Chunk methods
  async createMtChunk(chunk: InsertMtChunk): Promise<MtChunk> {
    const result = await db.insert(mtChunks).values(chunk).returning();
    return result[0];
  }

  async getMtChunk(id: string): Promise<MtChunk | undefined> {
    const result = await db.select().from(mtChunks).where(eq(mtChunks.id, id));
    return result[0];
  }

  async getMtChunksByJob(jobId: string): Promise<MtChunk[]> {
    return await db.select().from(mtChunks).where(eq(mtChunks.jobId, jobId));
  }

  async updateMtChunk(id: string, updates: Partial<MtChunk>): Promise<MtChunk | undefined> {
    const result = await db
      .update(mtChunks)
      .set(updates)
      .where(eq(mtChunks.id, id))
      .returning();
    return result[0];
  }

  // CC Interpretation methods
  async createMtInterpretation(interp: InsertMtInterpretation): Promise<MtInterpretation> {
    const result = await db.insert(mtInterpretations).values(interp).returning();
    return result[0];
  }

  async getMtInterpretationsByJob(jobId: string): Promise<MtInterpretation[]> {
    return await db.select().from(mtInterpretations).where(eq(mtInterpretations.jobId, jobId));
  }
}

export const storage = new DatabaseStorage();
