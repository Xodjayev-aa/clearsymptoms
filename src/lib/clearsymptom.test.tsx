import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { readFileSync, existsSync, readdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { MODULES, moduleById } from '../data/modules';
import { MEDICAL_DISCLAIMER } from './disclaimer';
import { buildVisitSummary, summaryToMarkdown, summaryToText } from './visitSummary';
import { lookupResearch, parsePubMedSummary, parseFdaLabels, OFFLINE_MESSAGE } from './research';
import { ModuleDetail } from '../components/ModuleDetail';
import { MythBusterCard } from '../components/MythBusterCard';
import { BODY_REGIONS, SYSTEM_CATEGORIES } from '../data/modules';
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
    expect(screen.getByText(/WHAT PEOPLE SAY/i)).toBeInTheDocument();
    // Myth Buster: verdict hidden until the user guesses
    expect(screen.getByText(/What Do You Think\? True or Myth\?/i)).toBeInTheDocument();
    expect(screen.queryByText(/What Clinical Evidence Says/i)).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /MYTH — debunk it/i }));
    expect(screen.getByText(/What Clinical Evidence Says/i)).toBeInTheDocument();
    expect(screen.getByText(/When to Seek Immediate Care/i)).toBeInTheDocument();
    expect(screen.getByText(/Safe Home Care/i)).toBeInTheDocument();
    expect(screen.queryByText(/OLDCARTS — Structured/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/Key Differential Categories/i)).not.toBeInTheDocument();
    // student hint is shown instead
    expect(screen.getByText(/Med students: switch to/i)).toBeInTheDocument();
  });

  it('Student mode: reveals OLDCARTS, differentials, clinical reasoning', () => {
    render(<ModuleDetail module={m} mode="student" onClose={() => {}} onResearch={() => {}} onAddToPrep={() => {}} />);
    fireEvent.click(screen.getByRole('button', { name: /True — it is real/i }));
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

describe('Visual overhaul: favicon, fonts & taxonomy', () => {
  it('ships public/favicon.svg shield+pulse and links it in index.html', () => {
    const favPath = resolve(process.cwd(), 'public/favicon.svg');
    expect(existsSync(favPath)).toBe(true);
    const svg = readFileSync(favPath, 'utf8');
    expect(svg).toContain('<svg');
    expect(svg).toContain('#0d9488');
    expect(svg).toContain('polyline'); // ECG pulse line
    const html = readFileSync(resolve(process.cwd(), 'index.html'), 'utf8');
    expect(html).toContain('<link rel="icon" type="image/svg+xml" href="/favicon.svg" />');
    expect(html).toContain('Fraunces');
    expect(html).toContain('Inter');
    expect(html).toContain('JetBrains+Mono');
  });

  it('every module has a valid system category + body region, all groups represented', () => {
    const cats = SYSTEM_CATEGORIES.map((c) => c.id);
    const regions = BODY_REGIONS.map((r) => r.id);
    expect(cats).toEqual(['Neurological', 'Cardio & Chest', 'First Aid & Myths', 'General & Fatigue', 'Infectious & ENT']);
    expect(regions).toEqual(['Head & Neuro', 'Chest & Breathing', 'Digestive', 'Skin & First Aid', 'Whole Body']);
    for (const m of MODULES) {
      expect(cats).toContain(m.systemCategory);
      expect(regions).toContain(m.bodyRegion);
    }
    for (const c of cats) expect(MODULES.filter((m) => m.systemCategory === c).length).toBeGreaterThanOrEqual(3);
    for (const r of regions) expect(MODULES.filter((m) => m.bodyRegion === r).length).toBeGreaterThanOrEqual(3);
  });
});

describe('Myth Buster interactive reveal', () => {
  it('hides verdict until guess, then shows badge, confidence bar & citations', () => {
    const m = moduleById('burn-first-aid')!;
    render(<MythBusterCard module={m} onResearch={() => {}} />);
    expect(screen.getByText(/What Do You Think\? True or Myth\?/i)).toBeInTheDocument();
    expect(screen.queryByText('Debunked Myth')).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /MYTH — debunk it/i }));

    expect(screen.getByText('Debunked Myth')).toBeInTheDocument();
    expect(screen.getByText(/You called it/i)).toBeInTheDocument();
    const bar = screen.getByRole('progressbar');
    expect(bar).toHaveAttribute('aria-valuenow', '92');
    const pubmed = screen.getByRole('link', { name: /PubMed/i });
    expect(pubmed).toHaveAttribute('href', expect.stringContaining('pubmed.ncbi.nlm.nih.gov'));
    const fda = screen.getByRole('link', { name: /OpenFDA label/i });
    expect(fda).toHaveAttribute('href', expect.stringContaining('api.fda.gov/drug/label.json'));
    expect(screen.getByText(/What Clinical Evidence Says/i)).toBeInTheDocument();
  });

  it('evidence-backed claim rewards a TRUE guess', () => {
    const m = moduleById('dehydration-ors')!;
    render(<MythBusterCard module={m} />);
    fireEvent.click(screen.getByRole('button', { name: /True — it is real/i }));
    expect(screen.getByText('Evidence-Backed')).toBeInTheDocument();
    expect(screen.getByText(/You called it/i)).toBeInTheDocument();
  });
});

describe('Body-region selector, category pills & "/" search shortcut', () => {
  it('Skin & First Aid region tile filters to matching modules only', () => {
    render(<App />);
    // Card titles are exact-name buttons (drawer candidates carry an icon prefix)
    expect(screen.getByRole('button', { name: 'Unexplained dizziness or lightheadedness' })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Skin & First Aid/i }));
    expect(screen.getByRole('button', { name: 'Burn first aid — the butter and ice myth' })).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Unexplained dizziness or lightheadedness' })).not.toBeInTheDocument();
  });

  it('Cardio & Chest category pill filters modules', () => {
    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: /Cardio & Chest/i }));
    expect(screen.getByRole('button', { name: 'Sharp chest or rib-wall pain vs. cardiac warning signs' })).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Burn first aid — the butter and ice myth' })).not.toBeInTheDocument();
  });

  it('pressing "/" focuses the instant search box', async () => {
    render(<App />);
    const input = screen.getByPlaceholderText(/Search a symptom/i);
    fireEvent.keyDown(document, { key: '/' });
    await new Promise((r) => setTimeout(r, 140));
    expect(input).toHaveFocus();
  });
});

describe('Live Doctor Visit Sheet drawer', () => {
  it('updates in real time when adding a symptom and moving severity slider', () => {
    render(<App />);
    const preview = () => screen.getByTestId('drawer-preview');
    expect(preview().textContent).toContain('No symptom selected');

    // Add first symptom via its card button
    fireEvent.click(screen.getAllByRole('button', { name: /Add .* to sheet/i })[0]);
    expect(preview().textContent).toContain('Unexplained dizziness');
    expect(preview().textContent).not.toContain('No symptom selected');
    // Sheet is NOT forced on screen: adding from a card leaves the drawer closed, header badge counts it
    expect(screen.getByTestId('prep-drawer')).toHaveAttribute('data-open', 'false');
    expect(screen.getAllByText('1').length).toBeGreaterThanOrEqual(1);

    const slider = screen.getByLabelText(/Severity 1 to 10/i);
    fireEvent.change(slider, { target: { value: '8' } });
    expect(preview().textContent).toContain('8 / 10');

    // Export controls present in drawer
    expect(screen.getByRole('button', { name: /Export PDF/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Copy Summary/i })).toBeInTheDocument();
    // Disclaimer inside the sheet preview/export text
    expect(preview().textContent).toContain('NOT a medical diagnosis');
  });
});

describe('Luxury redesign: zero emojis, theme toggle & clinical modal', () => {
  it('no emoji or pictograph symbols remain in production source', () => {
    const root = resolve(process.cwd(), 'src');
    const files: string[] = [];
    const collect = (d: string) => {
      for (const e of readdirSync(d, { withFileTypes: true })) {
        const full = `${d}/${e.name}`;
        if (e.isDirectory()) collect(full);
        else if (/\.(ts|tsx)$/.test(e.name) && !e.name.includes('.test.')) files.push(full);
      }
    };
    collect(root);
    expect(files.length).toBeGreaterThan(10);
    const pictographs = /[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{2300}-\u{23FF}\u{2500}-\u{25FF}\u{2190}-\u{21FF}\u{00D7}\u{00B7}]/u;
    for (const f of files) {
      expect(readFileSync(f, 'utf8'), f).not.toMatch(pictographs);
    }
    const html = readFileSync(resolve(process.cwd(), 'index.html'), 'utf8');
    expect(html).toContain('data-theme="dark"');
  });

  it('dark obsidian default with working light-mode toggle', async () => {
    render(<App />);
    expect(document.documentElement.dataset.theme).toBe('dark');
    fireEvent.click(screen.getByRole('button', { name: /Switch to light mode/i }));
    expect(document.documentElement.dataset.theme).toBe('light');
    fireEvent.click(screen.getByRole('button', { name: /Switch to dark mode/i }));
    expect(document.documentElement.dataset.theme).toBe('dark');
  });

  it('header exposes the 3-tab navigation + segment toggle', () => {
    render(<App />);
    expect(screen.getAllByRole('button', { name: 'Explore Symptoms' }).length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByRole('button', { name: 'Visit Prep Builder' }).length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByRole('button', { name: 'PubMed & FDA Lookup' }).length).toBeGreaterThanOrEqual(1);
    expect(screen.getByRole('button', { name: /Patient \/ Everyday Care/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Medical Student Study Mode \(OLDCARTS\)/i })).toBeInTheDocument();
  });

  it('clicking a symptom card opens the Clinical Breakdown modal; Escape closes it', () => {
    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: 'Burn first aid — the butter and ice myth' }));
    expect(screen.getByRole('dialog')).toBeInTheDocument();
    expect(screen.getByText(/Red-Flag Doctor Warning Signs/i)).toBeInTheDocument();
    expect(screen.getByText(/Safe Home Care/i)).toBeInTheDocument();
    expect(screen.getByText(/Add to Doctor Visit Sheet/i)).toBeInTheDocument();
    fireEvent.keyDown(document, { key: 'Escape' });
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });
});

describe('Prep Sheet as an on-demand drawer (not a persistent column)', () => {
  it('stays off-screen until opened from the header; Escape closes it', () => {
    render(<App />);
    const drawer = screen.getByTestId('prep-drawer');
    expect(drawer).toHaveAttribute('data-open', 'false');
    fireEvent.click(screen.getByRole('button', { name: /Open doctor visit sheet/i }));
    expect(drawer).toHaveAttribute('data-open', 'true');
    fireEvent.keyDown(document, { key: 'Escape' });
    expect(drawer).toHaveAttribute('data-open', 'false');
  });
});
