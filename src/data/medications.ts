export interface Medication {
  id: string;
  name: string;
  brand: string;
  class: string;
  schedule: string;
  vaAvailable: boolean;
  moa: string;
  uses: string[];
  notes: string;
  disorderIds: number[];
}

export const medications: Medication[] = [
  {
    id: "amphetamine-mixed",
    name: "Amphetamine Mixed Salts",
    brand: "Adderall",
    class: "Stimulant",
    schedule: "CII",
    vaAvailable: true,
    moa: "Releases dopamine & norepinephrine",
    uses: ["ADHD"],
    notes: "Widely used stimulant for ADHD symptom control.",
    disorderIds: [16, 17, 18]
  },
  {
    id: "lisdexamfetamine",
    name: "Lisdexamfetamine",
    brand: "Vyvanse",
    class: "Stimulant",
    schedule: "CII",
    vaAvailable: true,
    moa: "Prodrug converted to D-amphetamine",
    uses: ["ADHD", "Binge Eating Disorder"],
    notes: "Prodrug stimulant; also FDA-approved for binge eating disorder.",
    disorderIds: [16, 17, 18, 53]
  },
  {
    id: "methylphenidate",
    name: "Methylphenidate",
    brand: "Ritalin / Concerta",
    class: "Stimulant",
    schedule: "CII",
    vaAvailable: true,
    moa: "Blocks DAT/NET reuptake",
    uses: ["ADHD", "TBI Fatigue"],
    notes: "Common first-line stimulant for ADHD; also used in TBI cognitive support.",
    disorderIds: [16, 17, 18, 58]
  },
  {
    id: "atomoxetine",
    name: "Atomoxetine",
    brand: "Strattera",
    class: "NRI",
    schedule: "Non-scheduled",
    vaAvailable: true,
    moa: "Selective norepinephrine reuptake inhibitor",
    uses: ["ADHD"],
    notes: "Non-stimulant ADHD option; preferred when stimulants are contraindicated.",
    disorderIds: [16, 17]
  },
  {
    id: "guanfacine",
    name: "Guanfacine",
    brand: "Intuniv",
    class: "Alpha-2 Agonist",
    schedule: "Non-scheduled",
    vaAvailable: false,
    moa: "Alpha-2A agonist — prefrontal cortex signaling",
    uses: ["ADHD", "Tourette's"],
    notes: "Non-stimulant; used for ADHD and tic reduction in Tourette's.",
    disorderIds: [16, 17, 18, 23]
  },
  {
    id: "sertraline",
    name: "Sertraline",
    brand: "Zoloft",
    class: "SSRI",
    schedule: "Non-scheduled",
    vaAvailable: true,
    moa: "Serotonin reuptake inhibition",
    uses: ["Depression", "Anxiety", "PTSD", "OCD"],
    notes: "FDA-approved for depression, anxiety, PTSD, OCD, and panic disorder.",
    disorderIds: [1, 2, 3, 4, 5, 6, 7, 11, 12, 13, 33, 34, 35, 36, 37, 63, 64, 65, 71, 91, 92, 95]
  },
  {
    id: "fluoxetine",
    name: "Fluoxetine",
    brand: "Prozac",
    class: "SSRI",
    schedule: "Non-scheduled",
    vaAvailable: true,
    moa: "Serotonin reuptake inhibition",
    uses: ["Depression", "OCD", "Bulimia", "Anxiety"],
    notes: "FDA-approved for depression, OCD, and bulimia nervosa.",
    disorderIds: [6, 7, 8, 9, 10, 33, 34, 51, 52, 83, 84]
  },
  {
    id: "escitalopram",
    name: "Escitalopram",
    brand: "Lexapro",
    class: "SSRI",
    schedule: "Non-scheduled",
    vaAvailable: true,
    moa: "Highly selective SERT inhibitor",
    uses: ["Anxiety", "Depression"],
    notes: "Well-tolerated SSRI; frequently used for anxiety and depressive conditions.",
    disorderIds: [1, 2, 3, 4, 5, 6, 7]
  },
  {
    id: "paroxetine",
    name: "Paroxetine",
    brand: "Paxil",
    class: "SSRI",
    schedule: "Non-scheduled",
    vaAvailable: true,
    moa: "SSRI with anticholinergic properties",
    uses: ["Depression", "Anxiety", "PTSD", "Social Anxiety"],
    notes: "FDA-approved for PTSD, social anxiety disorder, and panic disorder.",
    disorderIds: [1, 2, 3, 4, 5, 6, 7, 11, 12, 92]
  },
  {
    id: "fluvoxamine",
    name: "Fluvoxamine",
    brand: "Luvox",
    class: "SSRI",
    schedule: "Non-scheduled",
    vaAvailable: false,
    moa: "Strongest sigma-1 receptor activity among SSRIs",
    uses: ["OCD"],
    notes: "Considered especially effective for OCD.",
    disorderIds: [33, 34]
  },
  {
    id: "bupropion",
    name: "Bupropion",
    brand: "Wellbutrin",
    class: "NDRI",
    schedule: "Non-scheduled",
    vaAvailable: true,
    moa: "Inhibits norepinephrine & dopamine reuptake",
    uses: ["Depression", "Smoking Cessation", "ADHD (off-label)"],
    notes: "Also used off-label for ADHD and stimulant use disorder.",
    disorderIds: [6, 7, 10, 48, 96]
  },
  {
    id: "venlafaxine",
    name: "Venlafaxine",
    brand: "Effexor",
    class: "SNRI",
    schedule: "Non-scheduled",
    vaAvailable: true,
    moa: "Serotonin + norepinephrine reuptake inhibitor",
    uses: ["Depression", "Anxiety", "PTSD"],
    notes: "Effective for both anxiety and depression; used in PTSD treatment.",
    disorderIds: [1, 2, 3, 4, 5, 6, 7, 11, 12, 67]
  },
  {
    id: "duloxetine",
    name: "Duloxetine",
    brand: "Cymbalta",
    class: "SNRI",
    schedule: "Non-scheduled",
    vaAvailable: true,
    moa: "Dual serotonin/norepinephrine reuptake + pain modulation",
    uses: ["Depression", "Anxiety", "Chronic Pain"],
    notes: "Used for comorbid chronic pain and depression in veterans.",
    disorderIds: [1, 2, 3, 6, 7, 93]
  },
  {
    id: "mirtazapine",
    name: "Mirtazapine",
    brand: "Remeron",
    class: "NaSSA",
    schedule: "Non-scheduled",
    vaAvailable: true,
    moa: "H1 + alpha-2 antagonist — enhances norepinephrine and serotonin",
    uses: ["Depression", "Insomnia", "PTSD"],
    notes: "Sedating properties make it useful for insomnia and PTSD comorbidity.",
    disorderIds: [6, 7, 11, 66]
  },
  {
    id: "lithium",
    name: "Lithium",
    brand: "Lithobid",
    class: "Mood Stabilizer",
    schedule: "Non-scheduled",
    vaAvailable: true,
    moa: "Modulates inositol signaling cascade",
    uses: ["Bipolar I", "Bipolar II", "Rapid Cycling", "Suicide Prevention"],
    notes: "Gold-standard mood stabilizer; also reduces suicide risk.",
    disorderIds: [24, 25, 26, 27, 72, 74, 90, 94]
  },
  {
    id: "valproate",
    name: "Valproate",
    brand: "Depakote",
    class: "Mood Stabilizer",
    schedule: "Non-scheduled",
    vaAvailable: true,
    moa: "GABA enhancement + sodium channel modulation",
    uses: ["Bipolar", "Mood Instability", "Seizures"],
    notes: "Broad mood stabilization; used in rapid cycling bipolar.",
    disorderIds: [24, 25, 26, 27, 40, 73, 90]
  },
  {
    id: "lamotrigine",
    name: "Lamotrigine",
    brand: "Lamictal",
    class: "Mood Stabilizer",
    schedule: "Non-scheduled",
    vaAvailable: true,
    moa: "Sodium channel blockade reducing glutamate release",
    uses: ["Bipolar Depression", "Seizures"],
    notes: "Particularly effective for bipolar depression; also used in OCD augmentation.",
    disorderIds: [24, 25, 26, 27, 33, 56]
  },
  {
    id: "aripiprazole",
    name: "Aripiprazole",
    brand: "Abilify",
    class: "Atypical Antipsychotic",
    schedule: "Non-scheduled",
    vaAvailable: true,
    moa: "D2 partial agonist + 5-HT1A agonist",
    uses: ["Bipolar", "Schizophrenia", "Augmentation", "Autism Irritability"],
    notes: "FDA-approved for autism-related irritability and bipolar mania.",
    disorderIds: [19, 23, 24, 25, 26, 27, 28, 29, 86]
  },
  {
    id: "quetiapine",
    name: "Quetiapine",
    brand: "Seroquel",
    class: "Atypical Antipsychotic",
    schedule: "Non-scheduled",
    vaAvailable: true,
    moa: "D2 + H1 + 5-HT2A antagonist",
    uses: ["Bipolar", "Schizophrenia", "Insomnia (low dose)"],
    notes: "Widely used across bipolar spectrum and psychotic disorders.",
    disorderIds: [24, 25, 26, 27, 28, 29, 30, 31, 32]
  },
  {
    id: "risperidone",
    name: "Risperidone",
    brand: "Risperdal",
    class: "Atypical Antipsychotic",
    schedule: "Non-scheduled",
    vaAvailable: true,
    moa: "D2 + 5-HT2A antagonist",
    uses: ["Schizophrenia", "Bipolar", "Autism Irritability"],
    notes: "FDA-approved for autism-related irritability and schizophrenia.",
    disorderIds: [19, 28, 29, 30, 31, 33, 43, 44, 86]
  },
  {
    id: "olanzapine",
    name: "Olanzapine",
    brand: "Zyprexa",
    class: "Atypical Antipsychotic",
    schedule: "Non-scheduled",
    vaAvailable: true,
    moa: "Broad receptor antagonist — D2, H1, 5-HT2A, M1",
    uses: ["Schizophrenia", "Bipolar"],
    notes: "Effective for psychosis and acute mania; weight gain is a common side effect.",
    disorderIds: [24, 28, 29, 30, 51, 90]
  },
  {
    id: "haloperidol",
    name: "Haloperidol",
    brand: "Haldol",
    class: "Typical Antipsychotic",
    schedule: "Non-scheduled",
    vaAvailable: true,
    moa: "Strong D2 antagonist",
    uses: ["Schizophrenia", "Acute Psychosis", "Tourette's"],
    notes: "High-potency antipsychotic; used for acute agitation and tics.",
    disorderIds: [23, 28, 29, 30, 31, 32, 33]
  },
  {
    id: "clonazepam",
    name: "Clonazepam",
    brand: "Klonopin",
    class: "Benzodiazepine",
    schedule: "CIV",
    vaAvailable: false,
    moa: "Long-acting GABA-A potentiator",
    uses: ["Anxiety", "Seizures", "Panic"],
    notes: "Long-acting benzodiazepine; used short-term for panic and REM sleep disorder.",
    disorderIds: [2, 3, 4, 5, 69, 87]
  },
  {
    id: "lorazepam",
    name: "Lorazepam",
    brand: "Ativan",
    class: "Benzodiazepine",
    schedule: "CIV",
    vaAvailable: true,
    moa: "Medium-acting GABA-A potentiator",
    uses: ["Anxiety", "Acute Agitation", "Panic"],
    notes: "Used for acute agitation, anxiety crises, and short-term panic management.",
    disorderIds: [2, 4, 5, 32]
  },
  {
    id: "buspirone",
    name: "Buspirone",
    brand: "Buspar",
    class: "Azapirone",
    schedule: "Non-scheduled",
    vaAvailable: true,
    moa: "5-HT1A partial agonist — non-sedating anxiolytic",
    uses: ["Generalized Anxiety"],
    notes: "Non-habit-forming anxiolytic; best for chronic GAD management.",
    disorderIds: [1, 2, 3]
  },
  {
    id: "prazosin",
    name: "Prazosin",
    brand: "Minipress",
    class: "Alpha-1 Blocker",
    schedule: "Non-scheduled",
    vaAvailable: true,
    moa: "Alpha-1 adrenergic blockade — reduces noradrenergic surges",
    uses: ["PTSD Nightmares"],
    notes: "Off-label use for trauma-related nightmares; commonly prescribed in VA.",
    disorderIds: [11, 15, 92, 95]
  },
  {
    id: "naltrexone",
    name: "Naltrexone",
    brand: "Vivitrol / ReVia",
    class: "Opioid Antagonist",
    schedule: "Non-scheduled",
    vaAvailable: true,
    moa: "Blocks mu-opioid receptor reward pathway",
    uses: ["Alcohol Use Disorder", "Opioid Use Disorder"],
    notes: "Reduces cravings and relapse rates in alcohol and opioid use disorders.",
    disorderIds: [46, 47, 72, 74]
  },
  {
    id: "buprenorphine",
    name: "Buprenorphine / Naloxone",
    brand: "Suboxone",
    class: "Opioid Partial Agonist",
    schedule: "CIII",
    vaAvailable: true,
    moa: "Partial mu-opioid agonist + naloxone deterrent",
    uses: ["Opioid Use Disorder"],
    notes: "Cornerstone of MAT for opioid use disorder.",
    disorderIds: [47]
  },
  {
    id: "acamprosate",
    name: "Acamprosate",
    brand: "Campral",
    class: "GABA/NMDA Modulator",
    schedule: "Non-scheduled",
    vaAvailable: true,
    moa: "Restores glutamate/GABA balance post-alcohol withdrawal",
    uses: ["Alcohol Use Disorder"],
    notes: "Helps maintain abstinence by reducing protracted withdrawal symptoms.",
    disorderIds: [46]
  },
  {
    id: "donepezil",
    name: "Donepezil",
    brand: "Aricept",
    class: "AChE Inhibitor",
    schedule: "Non-scheduled",
    vaAvailable: true,
    moa: "Acetylcholinesterase inhibition — increases cholinergic transmission",
    uses: ["Alzheimer's Disease", "Dementia"],
    notes: "First-line for Alzheimer's and vascular dementia.",
    disorderIds: [59, 60, 62]
  },
  {
    id: "memantine",
    name: "Memantine",
    brand: "Namenda",
    class: "NMDA Antagonist",
    schedule: "Non-scheduled",
    vaAvailable: true,
    moa: "Glutamate receptor modulation — neuroprotective",
    uses: ["Moderate-Severe Alzheimer's"],
    notes: "Used for moderate-to-severe Alzheimer's; often combined with donepezil.",
    disorderIds: [59, 60]
  },
  {
    id: "amantadine",
    name: "Amantadine",
    brand: "Symmetrel",
    class: "NMDA Antagonist",
    schedule: "Non-scheduled",
    vaAvailable: true,
    moa: "Dopaminergic enhancement + NMDA antagonism",
    uses: ["TBI Cognitive Recovery", "Parkinson's"],
    notes: "Improves cognitive recovery post-TBI; used in VA polytrauma programs.",
    disorderIds: [58]
  },
  {
    id: "modafinil",
    name: "Modafinil",
    brand: "Provigil",
    class: "Wakefulness Agent",
    schedule: "CIV",
    vaAvailable: true,
    moa: "Orexin system activation + DAT inhibition",
    uses: ["Narcolepsy", "TBI Fatigue", "ADHD (off-label)"],
    notes: "Used in narcolepsy and TBI-related fatigue in veteran populations.",
    disorderIds: [58, 67]
  },
  {
    id: "clomipramine",
    name: "Clomipramine",
    brand: "Anafranil",
    class: "TCA",
    schedule: "Non-scheduled",
    vaAvailable: true,
    moa: "Potent serotonin reuptake inhibitor — TCA",
    uses: ["OCD"],
    notes: "Considered the most effective medication for OCD; used when SSRIs fail.",
    disorderIds: [33, 34, 36, 37]
  }
];
