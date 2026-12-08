import type { DemoFormInput } from './enquiryValidation';

export const CONFIRMATION_STORAGE_KEY = 'zindex:confirmation';

export interface ConfirmationPayload {
  type: 'contact' | 'demo';
  referenceId: string;
  message?: string;
  submittedName?: string;
  booking?: DemoFormInput;
}

export function saveConfirmation(payload: ConfirmationPayload): void {
  if (typeof window === 'undefined') return;
  try {
    window.sessionStorage.setItem(CONFIRMATION_STORAGE_KEY, JSON.stringify(payload));
  } catch {
    // Storage can be unavailable in private modes — the URL still carries the ref.
  }
}

export function readConfirmation(): ConfirmationPayload | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.sessionStorage.getItem(CONFIRMATION_STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as ConfirmationPayload;
  } catch {
    return null;
  }
}
