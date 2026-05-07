import { disorders, Disorder } from "../data/disorders";
import { medications, Medication } from "../data/medications";

export function getMedicationById(id: string): Medication | undefined {
  return medications.find((m) => m.id === id);
}

export function getDisorderById(id: number): Disorder | undefined {
  return disorders.find((d) => d.id === id);
}

export function getMedicationsForDisorder(disorder: Disorder): Medication[] {
  if (!disorder?.medicationIds?.length) return [];
  return disorder.medicationIds
    .map((id) => medications.find((m) => m.id === id))
    .filter((m): m is Medication => m !== undefined);
}

export function getDisordersForMedication(medicationId: string): Disorder[] {
  const med = medications.find((m) => m.id === medicationId);
  if (!med) return [];
  return disorders.filter((d) => med.disorderIds.includes(d.id));
}
