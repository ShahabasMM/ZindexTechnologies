import express from 'express';
import { config as loadEnv } from 'dotenv';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  generateReferenceId,
  validateContactForm,
  validateDemoForm,
  type ContactFormInput,
  type DemoFormInput,
} from './src/utils/enquiryValidation.ts';
import { sendContactEmail, sendDemoEmail } from './src/server/resendEmail.ts';

// Load server-side secrets from .env.local first, then .env.
loadEnv({ path: ['.env.local', '.env'], quiet: true });

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DATA_DIR = path.join(__dirname, '.data');
const ENQUIRIES_FILE = path.join(DATA_DIR, 'enquiries.json');

interface StoredEnquiry {
  id: string;
  type: 'contact' | 'demo';
  submittedAt: string;
  payload: ContactFormInput | DemoFormInput;
}

const memoryFallback: StoredEnquiry[] = [];

async function persistEnquiry(entry: StoredEnquiry): Promise<void> {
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
    // Keeps in-memory record if filesystem is read-only
  }
}

async function createServer() {
  const app = express();
  app.use(express.json({ limit: '64kb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true, service: 'zindex-technologies-api' });
  });

  app.post('/api/contact', async (req, res) => {
    const body = req.body as Partial<ContactFormInput>;
    const input: ContactFormInput = {
      name: String(body?.name ?? ''),
      email: String(body?.email ?? ''),
      company: String(body?.company ?? ''),
      subject: String(body?.subject ?? ''),
      message: String(body?.message ?? ''),
    };

    const validation = validateContactForm(input);
    if (!validation.valid) {
      res.status(400).json({
        ok: false,
        message: 'Please correct the highlighted fields.',
        errors: validation.errors,
      });
      return;
    }

    const referenceId = generateReferenceId('CON');
    const record: StoredEnquiry = {
      id: referenceId,
      type: 'contact',
      submittedAt: new Date().toISOString(),
      payload: {
        name: input.name.trim(),
        email: input.email.trim(),
        company: input.company.trim(),
        subject: input.subject.trim(),
        message: input.message.trim(),
      },
    };

    await persistEnquiry(record);
    const emailResult = await sendContactEmail(
      referenceId,
      record.submittedAt,
      record.payload as ContactFormInput
    );
    res.status(201).json({
      ok: true,
      referenceId,
      submittedAt: record.submittedAt,
      emailSent: emailResult.sent,
      message: 'Your inquiry has been received by the Zindex Technologies engineering desk.',
    });
  });

  app.post('/api/demo', async (req, res) => {
    const body = req.body as Partial<DemoFormInput>;
    const input: DemoFormInput = {
      fullName: String(body?.fullName ?? ''),
      workEmail: String(body?.workEmail ?? ''),
      organization: String(body?.organization ?? ''),
      phoneNumber: String(body?.phoneNumber ?? ''),
      product: String(body?.product ?? ''),
      preferredDate: String(body?.preferredDate ?? ''),
      additionalInfo: String(body?.additionalInfo ?? ''),
    };

    const validation = validateDemoForm(input);
    if (!validation.valid) {
      res.status(400).json({
        ok: false,
        message: 'Please complete all required demo scheduling fields.',
        errors: validation.errors,
      });
      return;
    }

    const referenceId = generateReferenceId('DEM');
    const record: StoredEnquiry = {
      id: referenceId,
      type: 'demo',
      submittedAt: new Date().toISOString(),
      payload: {
        fullName: input.fullName.trim(),
        workEmail: input.workEmail.trim(),
        organization: input.organization.trim(),
        phoneNumber: input.phoneNumber.trim(),
        product: input.product.trim(),
        preferredDate: input.preferredDate.trim(),
        additionalInfo: input.additionalInfo.trim(),
      },
    };

    await persistEnquiry(record);
    const emailResult = await sendDemoEmail(
      referenceId,
      record.submittedAt,
      record.payload as DemoFormInput
    );
    res.status(201).json({
      ok: true,
      referenceId,
      submittedAt: record.submittedAt,
      emailSent: emailResult.sent,
      booking: record.payload,
      message: 'Your demo request is confirmed. Our product engineering team will reach out with session details.',
    });
  });

  if (process.env.NODE_ENV === 'production') {
    const distDir = path.join(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  } else {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  const port = Number(process.env.PORT) || 3000;
  app.listen(port, '0.0.0.0', () => {
    console.log(`Zindex Technologies server listening on http://localhost:${port}`);
  });
}

createServer();
