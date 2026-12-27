import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MODULES, moduleById } from '../data/modules';
import { MEDICAL_DISCLAIMER } from './disclaimer';
import { buildVisitSummary, summaryToMarkdown, summaryToText } from './visitSummary';
import { lookupResearch, parsePubMedSummary, parseFdaLabels, OFFLINE_MESSAGE } from './research';
import { ModuleDetail } from '../components/ModuleDetail';
import { DisclaimerBanner } from '../components/Disclaimer';
import App from '../App';

const baseInput = {
  selectedSymptoms: ['Unexplained dizziness or lightheadedness'],
  customSymptoms: 'Ringing in left ear',
  duration: 'About a week',
  onset: 'Last Tuesday, suddenly on standing',
  severity: 7,
  triggers: ['On standing up', 'Missed meals'],
  helps: 'Sitting down',
  worsens: 'Standing quickly',
  medications: 'Metformin twice daily',
  allergies: 'Penicillin (rash)',
  otherConditions: 'Type 2 diabetes',
  questions: 'What tests would help?',
};

describe('24 symptom modules', () => {
  it('ships exactly 24 modules with complete fields', () => {
    expect(MODULES).toHaveLength(24);
    for (const m of MODULES) {
      expect(m.title).toBeTruthy();
      expect(m.myth).toBeTruthy();
      expect(m.reality).toBeTruthy();
      expect(m.patientSummary.length).toBeGreaterThan(80);
      expect(m.safeHomeCare.length).toBeGreaterThanOrEqual(3);
      expect(m.avoid.length).toBeGreaterThanOrEqual(2);
      expect(m.redFlags.length).toBeGreaterThanOrEqual(3);
      expect(m.student.oldcarts.onset).toBeTruthy();
      expect(m.student.oldcarts.location).toBeTruthy();
      expect(m.student.oldcarts.duration).toBeTruthy();
      expect(m.student.oldcarts.character).toBeTruthy();
      expect(m.student.oldcarts.aggravatingRelieving).toBeTruthy();
      expect(m.student.oldcarts.timing).toBeTruthy();
      expect(m.student.oldcarts.severity).toBeTruthy();
      expect(m.student.differentials.length).toBeGreaterThanOrEqual(3);
      expect(['debunked', 'context', 'backed']).toContain(m.verdict);
    }
  });

  it('includes required exemplar topics', () => {
    const titles = MODULES.map((m) => m.title).join(' ');
    expect(titles).toMatch(/dizziness/i);
    expect(titles).toMatch(/night sweats/i);
    expect(titles).toMatch(/chest/i);
    expect(titles).toMatch(/headache/i);
    expect(titles).toMatch(/Burn first aid/i);
    expect(titles).toMatch(/Antibiotics for a viral sore throat/i);
    expect(titles).toMatch(/Nosebleed/i);
    expect(titles).toMatch(/Dehydration/i);
  });

  it('ids are unique', () => {
    expect(new Set(MODULES.map((m) => m.id)).size).toBe(24);
  });
});

describe('mandatory medical disclaimer', () => {
  it('contains the mandated wording', () => {
    expect(MEDICAL_DISCLAIMER).toContain('educational and visit-preparation purposes only');
    expect(MEDICAL_DISCLAIMER).toContain('NOT a medical diagnosis');
    expect(MEDICAL_DISCLAIMER).toContain('Always contact a doctor');
    expect(MEDICAL_DISCLAIMER).toContain('seek emergency medical care immediately for severe warning signs');
  });

  it('appears in the persistent banner', () => {
    render(<DisclaimerBanner />);
    expect(screen.getByText(new RegExp('NOT a medical diagnosis', 'i'))).toBeInTheDocument();
  });

  it('appears in App chrome (top banner + footer)', () => {
    render(<App />);
    expect(screen.getAllByText(/NOT a medical diagnosis/i).length).toBeGreaterThanOrEqual(2);
  });

  it('appears inside every module detail view (patient mode)', () => {
    const m = moduleById('burn-first-aid')!;
    render(<ModuleDetail module={m} mode="patient" onClose={() => {}} onResearch={() => {}} onAddToPrep={() => {}} />);
    expect(screen.getAllByText(/Medical Disclaimer/i).length).toBeGreaterThanOrEqual(1);
    expect(screen.getByText(/NOT a medical diagnosis/i)).toBeInTheDocument();
  });
});

describe('Patient vs Medical Student mode rendering', () => {
  const m = moduleById('dizziness')!;

  it('Patient mode: plain language + myth/reality + red flags, NO OLDCARTS table', () => {
    render(<ModuleDetail module={m} mode="patient" onClose={() => {}} onResearch={() => {}} onAddToPrep={() => {}} />);
    expect(screen.getByText(/What People Say/i)).toBeInTheDocument();
    expect(screen.getByText(/What Clinical Evidence Says/i)).toBeInTheDocument();
    expect(screen.getByText(/When to Seek Immediate Care/i)).toBeInTheDocument();
    expect(screen.getByText(/Safe At-Home Care/i)).toBeInTheDocument();
    expect(screen.queryByText(/OLDCARTS — Structured/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/Key Differential Categories/i)).not.toBeInTheDocument();
    // student hint is shown instead
    expect(screen.getByText(/Medical students: switch to/i)).toBeInTheDocument();
  });

  it('Student mode: reveals OLDCARTS, differentials, clinical reasoning', () => {
    render(<ModuleDetail module={m} mode="student" onClose={() => {}} onResearch={() => {}} onAddToPrep={() => {}} />);
    expect(screen.getByText(/OLDCARTS — Structured History-Taking Prompts/i)).toBeInTheDocument();
    expect(screen.getByText('O — Onset')).toBeInTheDocument();
    expect(screen.getByText('L — Location')).toBeInTheDocument();
    expect(screen.getByText('S — Severity')).toBeInTheDocument();
    expect(screen.getByText(/Key Differential Categories to Ask About/i)).toBeInTheDocument();
    expect(screen.getByText(/Clinical Red-Flag Reasoning/i)).toBeInTheDocument();
    // patient safety content still present
    expect(screen.getByText(/When to Seek Immediate Care/i)).toBeInTheDocument();
    expect(screen.getByText(/NOT a medical diagnosis/i)).toBeInTheDocument();
  });

  it('App toggle switches modes', async () => {
    const { default: AppComp } = await import('../App');
    render(<AppComp />);
    expect(screen.getByRole('button', { name: /Patient \/ Everyday Care/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Medical Student/i })).toBeInTheDocument();
  });
});

describe('Doctor Visit Summary generation', () => {
  it('builds structured summary merging selected + custom symptoms', () => {
    const s = buildVisitSummary(baseInput);
    expect(s.symptoms).toContain('Unexplained dizziness or lightheadedness');
    expect(s.symptoms).toContain('Ringing in left ear');
    expect(s.severity).toBe(7);
    expect(s.triggers).toEqual(['On standing up', 'Missed meals']);
    expect(s.medications).toContain('Metformin');
    expect(s.allergies).toContain('Penicillin');
  });

  it('text export contains disclaimer (twice) + all sections', () => {
    const txt = summaryToText(buildVisitSummary(baseInput));
    expect(txt.split(MEDICAL_DISCLAIMER).length - 1).toBeGreaterThanOrEqual(2);
    expect(txt).toContain('SEVERITY RIGHT NOW: 7 / 10');
    expect(txt).toContain('CURRENT MEDICATIONS');
    expect(txt).toContain('ALLERGIES');
    expect(txt).toContain('Ringing in left ear');
  });

  it('markdown export contains disclaimer + headings', () => {
    const md = summaryToMarkdown(buildVisitSummary(baseInput));
    expect(md).toContain(MEDICAL_DISCLAIMER);
    expect(md).toContain('# Doctor Visit Summary Sheet');
    expect(md).toContain('**7 / 10**');
  });

  it('handles empty input gracefully with defaults + disclaimer', () => {
    const s = buildVisitSummary({
      selectedSymptoms: [], customSymptoms: '', duration: '', onset: '', severity: 5,
      triggers: [], helps: '', worsens: '', medications: '', allergies: '', otherConditions: '', questions: '',
    });
    expect(s.symptoms[0]).toMatch(/No symptom selected/);
    expect(summaryToText(s)).toContain(MEDICAL_DISCLAIMER);
  });

  it('PDF generation runs and embeds disclaimer text (jsPDF)', async () => {
    const { generateVisitPdf } = await import('./pdf');
    const doc: any = generateVisitPdf(buildVisitSummary(baseInput));
    const raw = doc.output() as string; // uncompressed content stream contains Tj text
    expect(raw).toContain('ClearSymptom');
    expect(raw).toContain('NOT a medical diagnosis');
    expect(raw).toContain('7 / 10');
    expect(raw).toContain('Penicillin');
    expect(doc.internal.pages.length).toBeGreaterThanOrEqual(1);
  });
});

describe('PubMed / OpenFDA parsing + offline fallback', () => {
  it('parses PubMed esummary shape', () => {
    const arts = parsePubMedSummary({
      result: {
        uids: ['123'],
        '123': { uid: '123', title: 'Dizziness eval', fulljournalname: 'JAMA', pubdate: '2024 Jan', authors: [{ name: 'Doe J' }] },
      },
    });
    expect(arts).toHaveLength(1);
    expect(arts[0].title).toBe('Dizziness eval');
    expect(arts[0].url).toContain('123');
  });

  it('parses OpenFDA label shape', () => {
    const labels = parseFdaLabels({
      results: [{
        openfda: { brand_name: ['ADVIL'], generic_name: ['ibuprofen'] },
        purpose: ['Pain reliever'],
        warnings: ['Do not use more than directed'],
      }],
    });
    expect(labels[0].brandName).toBe('ADVIL');
    expect(labels[0].warnings).toContain('Do not use more');
  });

  it('falls back offline silently when fetch rejects (never throws)', async () => {
    const failing = vi.fn(async () => { throw new Error('network down'); }) as unknown as typeof fetch;
    const r = await lookupResearch('dizziness', failing);
    expect(r.status).toBe('offline');
    expect(r.message).toBe(OFFLINE_MESSAGE);
    expect(r.pubmed).toEqual([]);
  });

  it('falls back offline on HTTP 429 rate-limit responses', async () => {
    const limited = vi.fn(async () => ({ ok: false, status: 429, json: async () => ({}) })) as unknown as typeof fetch;
    const r = await lookupResearch('ibuprofen', limited);
    expect(r.status).toBe('offline');
  });

  it('returns live results when PubMed + OpenFDA respond', async () => {
    const mockFetch = vi.fn(async (url: string) => {
      if (String(url).includes('esearch')) {
        return { ok: true, status: 200, json: async () => ({ esearchresult: { idlist: ['999'] } }) };
      }
      if (String(url).includes('esummary')) {
        return { ok: true, status: 200, json: async () => ({ result: { uids: ['999'], '999': { uid: '999', title: 'Vertigo review', fulljournalname: 'BMJ', pubdate: '2025', authors: [{ name: 'Smith A' }] } } }) };
      }
      // openFDA
      return { ok: true, status: 200, json: async () => ({ results: [{ openfda: { brand_name: ['ADVIL'], generic_name: ['ibuprofen'] }, purpose: ['Pain reliever'], warnings: ['Keep out of reach of children'] }] }) };
    }) as unknown as typeof fetch;
    const r = await lookupResearch('ibuprofen', mockFetch);
    expect(r.status).toBe('ok');
    expect(r.pubmed[0].title).toBe('Vertigo review');
    expect(r.fda[0].brandName).toBe('ADVIL');
  });

  it('empty query returns empty status without fetching', async () => {
    const spy = vi.fn() as unknown as typeof fetch;
    const r = await lookupResearch('   ', spy);
    expect(r.status).toBe('empty');
    expect(spy).not.toHaveBeenCalled();
  });
});
