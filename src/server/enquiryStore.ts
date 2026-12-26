import fs from 'node:fs/promises';
import path from 'node:path';
import type { ContactFormInput, DemoFormInput } from '../utils/enquiryValidation';

export interface StoredEnquiry {
  id: string;
  type: 'contact' | 'demo';
  submittedAt: string;
  payload: ContactFormInput | DemoFormInput;
}

const DATA_DIR = path.join(process.cwd(), '.data');
const ENQUIRIES_FILE = path.join(DATA_DIR, 'enquiries.json');

const memoryFallback: StoredEnquiry[] = [];

export async function persistEnquiry(entry: StoredEnquiry): Promise<void> {
  memoryFallback.push(entry);
  try {
    await fs.mkdir(DATA_DIR, { recursive: true });
    let existing: StoredEnquiry[] = [];
    try {
      const raw = await fs.readFile(ENQUIRIES_FILE, 'utf8');
      existing = JSON.parse(raw) as StoredEnquiry[];
    } catch {
      existing = [];
    }
    existing.push(entry);
    await fs.writeFile(ENQUIRIES_FILE, JSON.stringify(existing, null, 2), 'utf8');
  } catch {
    // Keeps the in-memory record if the filesystem is read-only (e.g. serverless).
  }
}

export async function listEnquiries() {
  let stored: StoredEnquiry[] = [];
  try { stored = JSON.parse(await fs.readFile(ENQUIRIES_FILE, 'utf8')); }
  catch (error) { if ((error as NodeJS.ErrnoException).code !== 'ENOENT') throw error; }
  return Array.from(new Map([...stored, ...memoryFallback].map(item => [item.id, item])).values())
    .sort((a,b) => b.submittedAt.localeCompare(a.submittedAt));
}
