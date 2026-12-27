import type { VisitPrepInput } from '../types';
import { MEDICAL_DISCLAIMER } from './disclaimer';

export interface VisitSummary {
  title: string;
  generatedFor: string;
  date: string;
  symptoms: string[];
  duration: string;
  onset: string;
  severity: number;
  triggers: string[];
  helps: string;
  worsens: string;
  medications: string;
  allergies: string;
  otherConditions: string;
  questions: string;
  disclaimer: string;
}

export function cleanList(v: string | string[]): string[] {
  if (Array.isArray(v)) return v.map((s) => s.trim()).filter(Boolean);
  return v.split(/[\n,;]/).map((s) => s.trim()).filter(Boolean);
}

export function buildVisitSummary(input: VisitPrepInput): VisitSummary {
  const custom = cleanList(input.customSymptoms);
  const symptoms = [...input.selectedSymptoms, ...custom];
  const defaults = 'Not specified — please ask me to fill this in.';
  return {
    title: 'Doctor Visit Summary Sheet — ClearSymptom',
    generatedFor: input.patientName?.trim() || 'Patient (name not provided)',
    date: input.visitDate?.trim() || new Date().toISOString().slice(0, 10),
    symptoms: symptoms.length ? symptoms : ['No symptom selected yet'],
    duration: input.duration.trim() || defaults,
    onset: input.onset.trim() || defaults,
    severity: input.severity,
    triggers: input.triggers.length ? input.triggers : [],
    helps: input.helps.trim() || defaults,
    worsens: input.worsens.trim() || defaults,
    medications: input.medications.trim() || 'None reported / not specified',
    allergies: input.allergies.trim() || 'None reported / not specified',
    otherConditions: input.otherConditions.trim() || 'None reported / not specified',
    questions: input.questions.trim() || defaults,
    disclaimer: MEDICAL_DISCLAIMER,
  };
}

export function summaryToText(s: VisitSummary): string {
  const lines: string[] = [
    s.title,
    '='.repeat(s.title.length),
    `Prepared for: ${s.generatedFor}`,
    `Visit date: ${s.date}`,
    '',
    'MEDICAL DISCLAIMER (please read):',
    s.disclaimer,
    '',
    '1. WHAT BROUGHT ME IN — MY SYMPTOMS',
    ...s.symptoms.map((x) => `  - ${x}`),
    '',
    '2. TIMELINE',
    `  When did it start (onset): ${s.onset}`,
    `  How long has it lasted (duration): ${s.duration}`,
    '',
    `3. SEVERITY RIGHT NOW: ${s.severity} / 10`,
    `   (1 = barely noticeable, 10 = worst imaginable)`,
    '',
    '4. TRIGGERS / PATTERNS I NOTICED',
    ...(s.triggers.length ? s.triggers.map((t) => `  - ${t}`) : ['  - Not specified']),
    '',
    `5. WHAT HELPS: ${s.helps}`,
    `   WHAT MAKES IT WORSE: ${s.worsens}`,
    '',
    '6. CURRENT MEDICATIONS (including over-the-counter, vitamins, herbals)',
    `  ${s.medications}`,
    '',
    '7. ALLERGIES',
    `  ${s.allergies}`,
    '',
    '8. OTHER HEALTH CONDITIONS',
    `  ${s.otherConditions}`,
    '',
    '9. QUESTIONS I WANT TO ASK',
    `  ${s.questions}`,
    '',
    '---',
    s.disclaimer,
    '',
    'Generated with ClearSymptom — educational / visit-preparation aid only. Zero login, created on your device.',
  ];
  return lines.join('\n');
}

export function summaryToMarkdown(s: VisitSummary): string {
  return `# ${s.title}

**Prepared for:** ${s.generatedFor}  
**Visit date:** ${s.date}

> **${s.disclaimer}**

## 1. What brought me in — my symptoms
${s.symptoms.map((x) => `- ${x}`).join('\n')}

## 2. Timeline
- **When did it start (onset):** ${s.onset}
- **How long has it lasted (duration):** ${s.duration}

## 3. Severity
**${s.severity} / 10** (1 = barely noticeable, 10 = worst imaginable)

## 4. Triggers / patterns I noticed
${s.triggers.length ? s.triggers.map((t) => `- ${t}`).join('\n') : '- Not specified'}

## 5. What helps / what makes it worse
- **Helps:** ${s.helps}
- **Makes it worse:** ${s.worsens}

## 6. Current medications
${s.medications}

## 7. Allergies
${s.allergies}

## 8. Other health conditions
${s.otherConditions}

## 9. Questions I want to ask
${s.questions}

---

**${s.disclaimer}**

_Generated with ClearSymptom — educational / visit-preparation aid only._
`;
}

export function downloadText(filename: string, content: string, mime = 'text/plain;charset=utf-8') {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}
