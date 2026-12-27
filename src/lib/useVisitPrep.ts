import { useCallback, useMemo, useState } from 'react';
import type { VisitPrepInput } from '../types';
import { buildVisitSummary, summaryToMarkdown, summaryToText, type VisitSummary } from './visitSummary';

export interface VisitPrepState {
  selectedSymptoms: string[];
  customSymptoms: string;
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
  patientName: string;
}

const INITIAL: VisitPrepState = {
  selectedSymptoms: [],
  customSymptoms: '',
  duration: '',
  onset: '',
  severity: 5,
  triggers: [],
  helps: '',
  worsens: '',
  medications: '',
  allergies: '',
  otherConditions: '',
  questions: '',
  patientName: '',
};

export function useVisitPrep() {
  const [state, setState] = useState<VisitPrepState>(INITIAL);

  const setField = useCallback(<K extends keyof VisitPrepState>(key: K, value: VisitPrepState[K]) => {
    setState((s) => ({ ...s, [key]: value }));
  }, []);

  const toggleSymptom = useCallback((title: string) => {
    setState((s) => ({
      ...s,
      selectedSymptoms: s.selectedSymptoms.includes(title)
        ? s.selectedSymptoms.filter((x) => x !== title)
        : [...s.selectedSymptoms, title],
    }));
  }, []);

  const addSymptom = useCallback((title: string) => {
    setState((s) => (s.selectedSymptoms.includes(title) ? s : { ...s, selectedSymptoms: [...s.selectedSymptoms, title] }));
  }, []);

  const toggleTrigger = useCallback((t: string) => {
    setState((s) => ({ ...s, triggers: s.triggers.includes(t) ? s.triggers.filter((x) => x !== t) : [...s.triggers, t] }));
  }, []);

  const clearAll = useCallback(() => setState(INITIAL), []);

  const input: VisitPrepInput = useMemo(
    () => ({
      selectedSymptoms: state.selectedSymptoms,
      customSymptoms: state.customSymptoms,
      duration: state.duration,
      onset: state.onset,
      severity: state.severity,
      triggers: state.triggers,
      helps: state.helps,
      worsens: state.worsens,
      medications: state.medications,
      allergies: state.allergies,
      otherConditions: state.otherConditions,
      questions: state.questions,
      patientName: state.patientName,
    }),
    [state],
  );

  const summary: VisitSummary = useMemo(() => buildVisitSummary(input), [input]);
  const text = useMemo(() => summaryToText(summary), [summary]);
  const markdown = useMemo(() => summaryToMarkdown(summary), [summary]);

  return {
    state, setField, toggleSymptom, addSymptom, toggleTrigger, clearAll,
    input, summary, text, markdown,
  };
}

export type VisitPrep = ReturnType<typeof useVisitPrep>;
