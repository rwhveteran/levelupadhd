export interface Disorder {
  id: number;
  category: string;
  name: string;
  severity: string;
  manageability: number;
  vaFlag?: boolean;
  symptoms: string[];
  treatments: string[];
  meds: string[];
  medicationIds?: string[];
  vaPrograms: string[];
}

export const disorders: Disorder[] = [

  /* ============================= ANXIETY DISORDERS ============================= */
  {
    id: 1, category: "Anxiety Disorders", name: "Generalized Anxiety Disorder",
    severity: "Moderate", manageability: 75, vaFlag: true,
    symptoms: ["Excessive worry", "Restlessness", "Muscle tension", "Fatigue", "Sleep disturbance"],
    treatments: ["CBT", "Relaxation Therapy", "Mindfulness-Based Therapy"],
    meds: ["SSRIs", "SNRIs", "Buspirone"],
    medicationIds: ["sertraline", "escitalopram", "paroxetine", "venlafaxine", "duloxetine", "buspirone"],
    vaPrograms: ["VA Anxiety Clinics", "VA Telehealth Mental Health"]
  },
  {
    id: 2, category: "Anxiety Disorders", name: "Panic Disorder",
    severity: "Moderate", manageability: 78,
    symptoms: ["Panic attacks", "Racing heart", "Chest pain", "Fear of dying", "Derealization"],
    treatments: ["CBT", "Exposure Therapy", "Interoceptive Exposure"],
    meds: ["SSRIs", "SNRIs", "Benzodiazepines (short-term)"],
    medicationIds: ["sertraline", "escitalopram", "paroxetine", "venlafaxine", "clonazepam", "lorazepam", "buspirone"],
    vaPrograms: ["VA Mental Health", "VA Panic Disorder Programs"]
  },
  {
    id: 3, category: "Anxiety Disorders", name: "Social Anxiety Disorder",
    severity: "Moderate", manageability: 72,
    symptoms: ["Fear of judgment", "Avoidance of social situations", "Sweating", "Blushing", "Trembling"],
    treatments: ["CBT", "Group Therapy", "Social Skills Training"],
    meds: ["SSRIs", "Beta-blockers (situational)"],
    medicationIds: ["sertraline", "escitalopram", "paroxetine", "venlafaxine", "buspirone"],
    vaPrograms: ["VA Group Therapy", "VA Community Integration Programs"]
  },
  {
    id: 4, category: "Anxiety Disorders", name: "Specific Phobia",
    severity: "Mild-Moderate", manageability: 85,
    symptoms: ["Intense fear of specific object or situation", "Avoidance", "Panic response"],
    treatments: ["Graduated Exposure Therapy", "CBT", "Systematic Desensitization"],
    meds: ["Beta-blockers (as-needed)", "Benzodiazepines (short-term)"],
    medicationIds: ["clonazepam", "lorazepam", "sertraline"],
    vaPrograms: ["VA Mental Health", "VA Outpatient Therapy"]
  },
  {
    id: 5, category: "Anxiety Disorders", name: "Agoraphobia",
    severity: "Moderate", manageability: 68,
    symptoms: ["Fear of open or public spaces", "Avoidance of leaving home", "Panic in crowds", "Dependency on safe persons"],
    treatments: ["Exposure Therapy", "CBT", "Acceptance and Commitment Therapy"],
    meds: ["SSRIs", "SNRIs"],
    medicationIds: ["sertraline", "escitalopram", "paroxetine", "venlafaxine", "clonazepam"],
    vaPrograms: ["VA Mental Health", "VA Home-Based Primary Care"]
  },

  /* ============================= DEPRESSIVE DISORDERS ============================= */
  {
    id: 6, category: "Depressive Disorders", name: "Major Depressive Disorder",
    severity: "Moderate-Severe", manageability: 68, vaFlag: true,
    symptoms: ["Persistent low mood", "Anhedonia", "Fatigue", "Cognitive impairment", "Suicidal ideation"],
    treatments: ["CBT", "Psychotherapy", "Behavioral Activation", "ECT (severe cases)"],
    meds: ["SSRIs", "SNRIs", "Bupropion", "Mirtazapine"],
    medicationIds: ["sertraline", "escitalopram", "fluoxetine", "paroxetine", "venlafaxine", "duloxetine", "bupropion", "mirtazapine"],
    vaPrograms: ["VA Depression Programs", "VA Suicide Prevention", "Vet Centers"]
  },
  {
    id: 7, category: "Depressive Disorders", name: "Persistent Depressive Disorder (Dysthymia)",
    severity: "Moderate", manageability: 62,
    symptoms: ["Chronic low mood (2+ years)", "Low self-esteem", "Hopelessness", "Low energy"],
    treatments: ["CBT", "Long-term Psychotherapy", "CBASP"],
    meds: ["SSRIs", "SNRIs"],
    medicationIds: ["sertraline", "escitalopram", "fluoxetine", "paroxetine", "venlafaxine", "duloxetine", "mirtazapine"],
    vaPrograms: ["VA Mental Health", "VA Telehealth Mental Health"]
  },
  {
    id: 8, category: "Depressive Disorders", name: "Premenstrual Dysphoric Disorder",
    severity: "Moderate", manageability: 70,
    symptoms: ["Severe mood swings pre-menstruation", "Irritability", "Depression", "Anxiety"],
    treatments: ["CBT", "Lifestyle interventions", "Hormonal therapy"],
    meds: ["SSRIs (cycle-timed)", "Hormonal contraceptives"],
    medicationIds: ["fluoxetine", "sertraline"],
    vaPrograms: ["VA Women's Health Programs"]
  },
  {
    id: 9, category: "Depressive Disorders", name: "Disruptive Mood Dysregulation Disorder",
    severity: "Moderate", manageability: 58,
    symptoms: ["Severe recurrent temper outbursts", "Persistent irritability between outbursts", "Functional impairment"],
    treatments: ["Parent Training", "CBT", "Family Therapy"],
    meds: ["Stimulants", "SSRIs", "Atypical antipsychotics"],
    medicationIds: ["fluoxetine", "sertraline", "aripiprazole"],
    vaPrograms: ["VA Child & Adolescent Programs"]
  },
  {
    id: 10, category: "Depressive Disorders", name: "Seasonal Affective Disorder",
    severity: "Mild-Moderate", manageability: 74,
    symptoms: ["Seasonal depression onset", "Hypersomnia", "Increased appetite", "Low energy in winter"],
    treatments: ["Light Therapy", "CBT-SAD", "Psychotherapy"],
    meds: ["Bupropion (preventive)", "SSRIs"],
    medicationIds: ["bupropion", "fluoxetine", "sertraline"],
    vaPrograms: ["VA Mental Health", "VA Telehealth"]
  },

  /* ============================= TRAUMA & STRESSOR ============================= */
  {
    id: 11, category: "Trauma & Stressor", name: "Post-Traumatic Stress Disorder",
    severity: "Severe", manageability: 72, vaFlag: true,
    symptoms: ["Flashbacks", "Nightmares", "Hypervigilance", "Avoidance", "Emotional numbing"],
    treatments: ["EMDR", "Prolonged Exposure", "CPT", "Trauma-Focused CBT"],
    meds: ["SSRIs", "Prazosin (nightmares)", "SNRIs"],
    medicationIds: ["sertraline", "paroxetine", "venlafaxine", "prazosin", "mirtazapine"],
    vaPrograms: ["VA PTSD Clinics", "Vet Centers", "VA STAR Program"]
  },
  {
    id: 12, category: "Trauma & Stressor", name: "Acute Stress Disorder",
    severity: "Moderate", manageability: 76,
    symptoms: ["Dissociation post-trauma", "Intrusive memories", "Avoidance", "Hyperarousal"],
    treatments: ["CBT", "Stabilization Therapy", "Psychoeducation"],
    meds: ["SSRIs (short-term)", "Sleep aids"],
    medicationIds: ["sertraline", "paroxetine"],
    vaPrograms: ["VA Crisis Support", "VA Mental Health"]
  },
  {
    id: 13, category: "Trauma & Stressor", name: "Adjustment Disorder",
    severity: "Mild-Moderate", manageability: 82,
    symptoms: ["Emotional or behavioral response to stressor", "Anxiety", "Depressed mood", "Work/relationship impairment"],
    treatments: ["Short-term Psychotherapy", "Problem-Solving Therapy", "Supportive Counseling"],
    meds: ["SSRIs (if needed)", "Anxiolytics (short-term)"],
    medicationIds: ["sertraline", "escitalopram", "buspirone"],
    vaPrograms: ["VA Mental Health", "VA Community Support"]
  },
  {
    id: 14, category: "Trauma & Stressor", name: "Reactive Attachment Disorder",
    severity: "Moderate-Severe", manageability: 48,
    symptoms: ["Failure to seek comfort from caregivers", "Emotional withdrawal", "Minimal social responsiveness"],
    treatments: ["Attachment-Based Therapy", "Family Therapy", "Trauma-Informed Care"],
    meds: ["No first-line medication", "Supportive pharmacotherapy"],
    vaPrograms: ["VA Child & Family Services"]
  },
  {
    id: 15, category: "Trauma & Stressor", name: "Complex PTSD (C-PTSD)",
    severity: "Severe", manageability: 58, vaFlag: true,
    symptoms: ["Affect dysregulation", "Distorted self-perception", "Altered consciousness", "Relationship difficulties", "Revictimization patterns"],
    treatments: ["Phase-Based Trauma Therapy", "EMDR", "DBT", "Schema Therapy"],
    meds: ["SSRIs", "Prazosin", "Mood stabilizers"],
    medicationIds: ["sertraline", "paroxetine", "prazosin", "lamotrigine", "valproate"],
    vaPrograms: ["VA PTSD Clinics", "Vet Centers", "VA MST Programs"]
  },

  /* ============================= NEURODEVELOPMENTAL ============================= */
  {
    id: 16, category: "Neurodevelopmental", name: "ADHD — Combined Presentation",
    severity: "Moderate", manageability: 80, vaFlag: true,
    symptoms: ["Inattention", "Hyperactivity", "Impulsivity", "Disorganization", "Emotional dysregulation"],
    treatments: ["Behavioral Therapy", "CBT for ADHD", "Executive Function Coaching"],
    meds: ["Methylphenidate", "Amphetamine salts", "Atomoxetine"],
    medicationIds: ["amphetamine-mixed", "lisdexamfetamine", "methylphenidate", "atomoxetine", "guanfacine"],
    vaPrograms: ["VA ADHD Services", "VA Neuropsychology"]
  },
  {
    id: 17, category: "Neurodevelopmental", name: "ADHD — Predominantly Inattentive",
    severity: "Moderate", manageability: 82,
    symptoms: ["Poor focus", "Forgetfulness", "Losing items", "Difficulty sustaining tasks"],
    treatments: ["CBT", "Academic Accommodations", "Mindfulness"],
    meds: ["Methylphenidate", "Atomoxetine"],
    medicationIds: ["methylphenidate", "atomoxetine", "amphetamine-mixed", "guanfacine"],
    vaPrograms: ["VA ADHD Services", "VA Vocational Rehabilitation"]
  },
  {
    id: 18, category: "Neurodevelopmental", name: "ADHD — Predominantly Hyperactive",
    severity: "Moderate", manageability: 79,
    symptoms: ["Fidgeting", "Excessive talking", "Difficulty waiting", "Running/climbing inappropriately"],
    treatments: ["Behavioral Therapy", "Parent Training", "Physical Exercise Programs"],
    meds: ["Methylphenidate", "Lisdexamfetamine"],
    medicationIds: ["methylphenidate", "lisdexamfetamine", "amphetamine-mixed", "guanfacine"],
    vaPrograms: ["VA ADHD Services"]
  },
  {
    id: 19, category: "Neurodevelopmental", name: "Autism Spectrum Disorder",
    severity: "Moderate-Severe", manageability: 60,
    symptoms: ["Social communication difficulties", "Repetitive behaviors", "Sensory sensitivities", "Restricted interests"],
    treatments: ["ABA Therapy", "Social Skills Training", "Occupational Therapy", "Speech Therapy"],
    meds: ["Risperidone (irritability)", "Aripiprazole", "Supportive only"],
    medicationIds: ["risperidone", "aripiprazole"],
    vaPrograms: ["VA Autism Services", "VA Vocational Rehabilitation"]
  },
  {
    id: 20, category: "Neurodevelopmental", name: "Intellectual Developmental Disorder",
    severity: "Moderate-Severe", manageability: 52,
    symptoms: ["Significant cognitive limitations", "Adaptive functioning deficits", "Communication impairment"],
    treatments: ["Special Education", "Supportive Therapy", "Skills Training"],
    meds: ["Symptomatic only", "Antipsychotics for behavioral issues"],
    vaPrograms: ["VA Disability Benefits", "VA Caregiver Support"]
  },
  {
    id: 21, category: "Neurodevelopmental", name: "Specific Learning Disorder (Dyslexia)",
    severity: "Mild-Moderate", manageability: 74,
    symptoms: ["Reading difficulties", "Spelling errors", "Slow reading pace", "Difficulty decoding words"],
    treatments: ["Structured Literacy Programs", "Educational Accommodations", "Phonics-Based Intervention"],
    meds: ["No primary pharmacotherapy"],
    vaPrograms: ["VA Vocational Rehabilitation", "VA Educational Assistance"]
  },
  {
    id: 22, category: "Neurodevelopmental", name: "Developmental Coordination Disorder",
    severity: "Mild", manageability: 70,
    symptoms: ["Poor motor coordination", "Difficulty with fine/gross motor tasks", "Clumsiness", "Slow skill acquisition"],
    treatments: ["Occupational Therapy", "Physical Therapy", "Motor Skills Training"],
    meds: ["No primary pharmacotherapy"],
    vaPrograms: ["VA Rehabilitation Services"]
  },
  {
    id: 23, category: "Neurodevelopmental", name: "Tourette's Syndrome",
    severity: "Moderate", manageability: 65,
    symptoms: ["Motor tics", "Vocal tics", "Urge to tic", "Waxing/waning course", "Comorbid OCD/ADHD"],
    treatments: ["CBIT (Comprehensive Behavioral Intervention)", "Habit Reversal Training", "Psychoeducation"],
    meds: ["Guanfacine", "Fluphenazine", "Haloperidol", "Aripiprazole"],
    medicationIds: ["guanfacine", "haloperidol", "aripiprazole"],
    vaPrograms: ["VA Neurology", "VA Mental Health"]
  },

  /* ============================= BIPOLAR & RELATED ============================= */
  {
    id: 24, category: "Bipolar & Related", name: "Bipolar I Disorder",
    severity: "Severe", manageability: 58, vaFlag: true,
    symptoms: ["Manic episodes", "Depressive episodes", "Grandiosity", "Decreased need for sleep", "Risky behavior"],
    treatments: ["Mood Stabilization", "Psychoeducation", "CBT", "Family-Focused Therapy"],
    meds: ["Lithium", "Valproate", "Quetiapine", "Aripiprazole"],
    medicationIds: ["lithium", "valproate", "quetiapine", "aripiprazole", "olanzapine"],
    vaPrograms: ["VA Psychiatry", "VA Bipolar Disorder Clinics"]
  },
  {
    id: 25, category: "Bipolar & Related", name: "Bipolar II Disorder",
    severity: "Moderate-Severe", manageability: 62, vaFlag: true,
    symptoms: ["Hypomanic episodes", "Major depressive episodes", "Mood instability", "Impaired functioning"],
    treatments: ["Mood Stabilization", "Interpersonal Therapy", "Psychoeducation"],
    meds: ["Lamotrigine", "Quetiapine", "Lithium"],
    medicationIds: ["lamotrigine", "quetiapine", "lithium", "valproate"],
    vaPrograms: ["VA Psychiatry", "VA Mental Health"]
  },
  {
    id: 26, category: "Bipolar & Related", name: "Cyclothymic Disorder",
    severity: "Moderate", manageability: 65,
    symptoms: ["Numerous periods of hypomanic symptoms", "Numerous periods of depressive symptoms", "Chronic mood instability"],
    treatments: ["Psychotherapy", "Mood Charting", "Lifestyle Regulation"],
    meds: ["Mood stabilizers", "SSRIs (with caution)"],
    medicationIds: ["lamotrigine", "lithium", "valproate"],
    vaPrograms: ["VA Mental Health", "VA Telehealth"]
  },
  {
    id: 27, category: "Bipolar & Related", name: "Rapid Cycling Bipolar",
    severity: "Severe", manageability: 45,
    symptoms: ["4+ mood episodes per year", "Rapid mood shifts", "Poor medication response", "High suicide risk"],
    treatments: ["Complex Mood Stabilization", "Medication Optimization", "Intensive Outpatient Programs"],
    meds: ["Lithium", "Valproate", "Lamotrigine", "Clozapine (refractory)"],
    medicationIds: ["lithium", "valproate", "lamotrigine", "quetiapine"],
    vaPrograms: ["VA Psychiatry", "VA Intensive Outpatient Programs"]
  },

  /* ============================= PSYCHOTIC DISORDERS ============================= */
  {
    id: 28, category: "Psychotic Disorders", name: "Schizophrenia",
    severity: "Severe", manageability: 48, vaFlag: true,
    symptoms: ["Hallucinations", "Delusions", "Disorganized speech", "Negative symptoms", "Cognitive impairment"],
    treatments: ["Antipsychotic Therapy", "Psychosocial Rehabilitation", "Supported Employment"],
    meds: ["Risperidone", "Olanzapine", "Quetiapine", "Clozapine (treatment-resistant)"],
    medicationIds: ["risperidone", "olanzapine", "quetiapine", "aripiprazole", "haloperidol"],
    vaPrograms: ["VA Severe Mental Illness Programs", "VA MOVE!", "VA HUD-VASH"]
  },
  {
    id: 29, category: "Psychotic Disorders", name: "Schizoaffective Disorder",
    severity: "Severe", manageability: 44,
    symptoms: ["Psychotic symptoms + mood episodes", "Hallucinations", "Delusions", "Depressive/manic episodes"],
    treatments: ["Combined Antipsychotic + Mood Treatment", "Psychosocial Rehabilitation"],
    meds: ["Risperidone", "Paliperidone", "Lithium (if bipolar type)"],
    medicationIds: ["risperidone", "quetiapine", "lithium", "valproate"],
    vaPrograms: ["VA Severe Mental Illness Programs", "VA Psychiatry"]
  },
  {
    id: 30, category: "Psychotic Disorders", name: "Schizophreniform Disorder",
    severity: "Severe", manageability: 55,
    symptoms: ["Psychotic symptoms lasting 1–6 months", "Hallucinations", "Delusions", "Disorganized behavior"],
    treatments: ["Antipsychotic Therapy", "Psychoeducation", "Early Intervention Programs"],
    meds: ["Antipsychotics (short-term)"],
    medicationIds: ["quetiapine", "risperidone", "aripiprazole"],
    vaPrograms: ["VA Mental Health", "VA Early Psychosis Programs"]
  },
  {
    id: 31, category: "Psychotic Disorders", name: "Delusional Disorder",
    severity: "Moderate-Severe", manageability: 50,
    symptoms: ["Fixed false beliefs", "Non-bizarre delusions", "Functional preservation outside delusion", "Social impairment"],
    treatments: ["CBT for Psychosis", "Supportive Therapy", "Psychoeducation"],
    meds: ["Antipsychotics", "SSRIs (comorbid anxiety/depression)"],
    medicationIds: ["risperidone", "quetiapine", "sertraline"],
    vaPrograms: ["VA Psychiatry", "VA Mental Health"]
  },
  {
    id: 32, category: "Psychotic Disorders", name: "Brief Psychotic Disorder",
    severity: "Severe", manageability: 62,
    symptoms: ["Sudden onset psychosis", "Duration less than 1 month", "Hallucinations", "Delusions", "Disorganized speech"],
    treatments: ["Short-term Antipsychotic Therapy", "Crisis Intervention", "Psychoeducation"],
    meds: ["Antipsychotics (short-term)"],
    medicationIds: ["quetiapine", "risperidone", "lorazepam"],
    vaPrograms: ["VA Crisis Services", "VA Mental Health"]
  },

  /* ============================= OC & RELATED ============================= */
  {
    id: 33, category: "OC & Related", name: "Obsessive-Compulsive Disorder",
    severity: "Moderate-Severe", manageability: 62,
    symptoms: ["Intrusive obsessions", "Compulsive rituals", "Significant time consumption", "Ego-dystonic thoughts"],
    treatments: ["ERP (Exposure and Response Prevention)", "CBT", "ACT"],
    meds: ["SSRIs (high dose)", "Clomipramine"],
    medicationIds: ["sertraline", "fluoxetine", "fluvoxamine", "paroxetine", "clomipramine"],
    vaPrograms: ["VA OCD Clinics", "VA Mental Health"]
  },
  {
    id: 34, category: "OC & Related", name: "Body Dysmorphic Disorder",
    severity: "Moderate", manageability: 58,
    symptoms: ["Preoccupation with perceived physical defect", "Mirror checking", "Avoidance", "Camouflaging behaviors"],
    treatments: ["CBT", "ERP", "Psychoeducation"],
    meds: ["SSRIs (high dose)", "Clomipramine"],
    medicationIds: ["sertraline", "fluoxetine", "fluvoxamine", "clomipramine"],
    vaPrograms: ["VA Mental Health", "VA Outpatient Therapy"]
  },
  {
    id: 35, category: "OC & Related", name: "Hoarding Disorder",
    severity: "Moderate", manageability: 52,
    symptoms: ["Persistent difficulty discarding possessions", "Cluttered living spaces", "Significant distress or impairment", "Acquisition of unneeded items"],
    treatments: ["CBT for Hoarding", "Motivational Interviewing", "Skills Training"],
    meds: ["SSRIs"],
    medicationIds: ["sertraline", "fluoxetine"],
    vaPrograms: ["VA Mental Health", "VA Social Work Services"]
  },
  {
    id: 36, category: "OC & Related", name: "Trichotillomania",
    severity: "Moderate", manageability: 60,
    symptoms: ["Recurrent hair pulling", "Hair loss", "Attempts to stop pulling", "Significant distress"],
    treatments: ["HRT (Habit Reversal Training)", "CBT", "Acceptance-Based Therapy"],
    meds: ["SSRIs", "N-Acetylcysteine", "Clomipramine"],
    medicationIds: ["clomipramine", "fluoxetine", "sertraline"],
    vaPrograms: ["VA Mental Health", "VA Outpatient Therapy"]
  },
  {
    id: 37, category: "OC & Related", name: "Excoriation Disorder",
    severity: "Mild-Moderate", manageability: 63,
    symptoms: ["Recurrent skin picking", "Skin lesions", "Repeated attempts to stop", "Distress or impairment"],
    treatments: ["HRT", "CBT", "Acceptance-Based Therapy"],
    meds: ["SSRIs", "N-Acetylcysteine"],
    medicationIds: ["fluoxetine", "sertraline"],
    vaPrograms: ["VA Mental Health"]
  },

  /* ============================= PERSONALITY DISORDERS ============================= */
  {
    id: 38, category: "Personality Disorders", name: "Borderline Personality Disorder",
    severity: "Severe", manageability: 38,
    symptoms: ["Emotional dysregulation", "Identity disturbance", "Impulsivity", "Self-harm", "Fear of abandonment", "Unstable relationships"],
    treatments: ["DBT", "Schema Therapy", "MBT", "TFP"],
    meds: ["Mood stabilizers", "Low-dose antipsychotics", "SSRIs"],
    medicationIds: ["lamotrigine", "valproate", "quetiapine", "sertraline", "fluoxetine"],
    vaPrograms: ["VA DBT Programs", "VA Mental Health", "Vet Centers"]
  },
  {
    id: 39, category: "Personality Disorders", name: "Narcissistic Personality Disorder",
    severity: "Moderate", manageability: 35,
    symptoms: ["Grandiosity", "Need for admiration", "Lack of empathy", "Entitlement", "Envy"],
    treatments: ["Psychodynamic Therapy", "CBT", "Schema Therapy"],
    meds: ["SSRIs (comorbid depression/anxiety)", "Mood stabilizers"],
    medicationIds: ["sertraline", "fluoxetine", "lamotrigine"],
    vaPrograms: ["VA Mental Health"]
  },
  {
    id: 40, category: "Personality Disorders", name: "Antisocial Personality Disorder",
    severity: "Severe", manageability: 28,
    symptoms: ["Disregard for others' rights", "Deceitfulness", "Impulsivity", "Aggression", "Irresponsibility", "Lack of remorse"],
    treatments: ["CBT (if motivated)", "Therapeutic Communities", "Contingency Management"],
    meds: ["Mood stabilizers", "Antipsychotics (aggression)", "SSRIs"],
    medicationIds: ["valproate", "lithium", "risperidone", "sertraline"],
    vaPrograms: ["VA Mental Health", "VA Justice Outreach Program"]
  },
  {
    id: 41, category: "Personality Disorders", name: "Avoidant Personality Disorder",
    severity: "Moderate", manageability: 55,
    symptoms: ["Social inhibition", "Feelings of inadequacy", "Hypersensitivity to criticism", "Avoidance of social interactions"],
    treatments: ["CBT", "Schema Therapy", "Group Therapy"],
    meds: ["SSRIs", "MAOIs"],
    medicationIds: ["sertraline", "paroxetine", "escitalopram"],
    vaPrograms: ["VA Mental Health", "VA Group Therapy Programs"]
  },
  {
    id: 42, category: "Personality Disorders", name: "Dependent Personality Disorder",
    severity: "Moderate", manageability: 58,
    symptoms: ["Submissive behavior", "Excessive need to be cared for", "Fear of separation", "Difficulty making decisions"],
    treatments: ["CBT", "Psychodynamic Therapy", "Assertiveness Training"],
    meds: ["SSRIs (comorbid anxiety/depression)"],
    medicationIds: ["sertraline", "escitalopram"],
    vaPrograms: ["VA Mental Health"]
  },
  {
    id: 43, category: "Personality Disorders", name: "Paranoid Personality Disorder",
    severity: "Moderate", manageability: 42,
    symptoms: ["Pervasive distrust and suspicion", "Interpreting benign motives as malicious", "Grudges", "Reluctance to confide"],
    treatments: ["CBT", "Supportive Therapy", "Trust-Building Interventions"],
    meds: ["Low-dose antipsychotics", "SSRIs"],
    medicationIds: ["risperidone", "sertraline"],
    vaPrograms: ["VA Mental Health"]
  },
  {
    id: 44, category: "Personality Disorders", name: "Schizoid Personality Disorder",
    severity: "Moderate", manageability: 45,
    symptoms: ["Emotional detachment", "Preference for solitary activities", "Restricted affect", "Indifference to praise or criticism"],
    treatments: ["Supportive Therapy", "Social Skills Training"],
    meds: ["Low-dose antipsychotics (if needed)"],
    medicationIds: ["risperidone"],
    vaPrograms: ["VA Mental Health"]
  },
  {
    id: 45, category: "Personality Disorders", name: "Obsessive-Compulsive Personality Disorder",
    severity: "Moderate", manageability: 55,
    symptoms: ["Preoccupation with orderliness", "Perfectionism", "Rigidity", "Need for control", "Excessive devotion to work"],
    treatments: ["CBT", "Psychodynamic Therapy", "Relaxation Training"],
    meds: ["SSRIs"],
    medicationIds: ["sertraline", "fluoxetine"],
    vaPrograms: ["VA Mental Health"]
  },

  /* ============================= SUBSTANCE-RELATED ============================= */
  {
    id: 46, category: "Substance-Related", name: "Alcohol Use Disorder",
    severity: "Moderate-Severe", manageability: 55, vaFlag: true,
    symptoms: ["Craving", "Loss of control", "Withdrawal symptoms", "Tolerance", "Continued use despite harm"],
    treatments: ["CBT", "Motivational Enhancement Therapy", "12-Step Programs", "SMART Recovery"],
    meds: ["Naltrexone", "Acamprosate", "Disulfiram", "Benzodiazepines (withdrawal)"],
    medicationIds: ["naltrexone", "acamprosate"],
    vaPrograms: ["VA SATP", "VA Substance Abuse Programs", "Vet Centers"]
  },
  {
    id: 47, category: "Substance-Related", name: "Opioid Use Disorder",
    severity: "Severe", manageability: 48, vaFlag: true,
    symptoms: ["Opioid craving", "Withdrawal", "Needle use or pill misuse", "Social deterioration"],
    treatments: ["MAT (Medication-Assisted Treatment)", "CBT", "Contingency Management"],
    meds: ["Buprenorphine/Naloxone", "Methadone", "Naltrexone (extended-release)"],
    medicationIds: ["buprenorphine", "naltrexone"],
    vaPrograms: ["VA Opioid Safety Initiative", "VA SATP", "VA Pain Management"]
  },
  {
    id: 48, category: "Substance-Related", name: "Stimulant Use Disorder",
    severity: "Moderate-Severe", manageability: 50,
    symptoms: ["Stimulant craving", "Binge use", "Crash cycles", "Paranoia", "Weight loss"],
    treatments: ["CBT", "Contingency Management", "Community Reinforcement Approach"],
    meds: ["No FDA-approved pharmacotherapy", "Bupropion (off-label)"],
    medicationIds: ["bupropion"],
    vaPrograms: ["VA SATP", "VA Mental Health"]
  },
  {
    id: 49, category: "Substance-Related", name: "Cannabis Use Disorder",
    severity: "Moderate", manageability: 60,
    symptoms: ["Cannabis craving", "Withdrawal irritability", "Tolerance", "Impaired motivation"],
    treatments: ["CBT", "Motivational Interviewing", "Contingency Management"],
    meds: ["No FDA-approved pharmacotherapy"],
    vaPrograms: ["VA SATP", "VA Telehealth Mental Health"]
  },
  {
    id: 50, category: "Substance-Related", name: "Sedative Use Disorder",
    severity: "Severe", manageability: 45,
    symptoms: ["Sedative craving", "Dangerous withdrawal (seizures)", "Tolerance", "Continued use despite harm"],
    treatments: ["Medical Detox", "CBT", "Motivational Enhancement Therapy"],
    meds: ["Supervised taper with long-acting benzodiazepines", "Anticonvulsants"],
    vaPrograms: ["VA SATP", "VA Mental Health"]
  },

  /* ============================= EATING DISORDERS ============================= */
  {
    id: 51, category: "Eating Disorders", name: "Anorexia Nervosa",
    severity: "Severe", manageability: 42,
    symptoms: ["Severely restricted eating", "Intense fear of gaining weight", "Distorted body image", "Amenorrhea", "Medical complications"],
    treatments: ["Nutritional Rehabilitation", "FBT (Family-Based Treatment)", "CBT-E", "Medical Monitoring"],
    meds: ["SSRIs (comorbid depression)", "Olanzapine (weight gain support)", "No primary anorexia pharmacotherapy"],
    medicationIds: ["fluoxetine", "olanzapine"],
    vaPrograms: ["VA Nutrition Services", "VA Eating Disorder Programs"]
  },
  {
    id: 52, category: "Eating Disorders", name: "Bulimia Nervosa",
    severity: "Moderate-Severe", manageability: 55,
    symptoms: ["Binge eating", "Purging behaviors", "Shame and secrecy", "Electrolyte imbalances"],
    treatments: ["CBT-BN", "IPT", "DBT"],
    meds: ["SSRIs (fluoxetine — FDA approved)", "Topiramate"],
    medicationIds: ["fluoxetine"],
    vaPrograms: ["VA Eating Disorder Programs", "VA Mental Health"]
  },
  {
    id: 53, category: "Eating Disorders", name: "Binge Eating Disorder",
    severity: "Moderate", manageability: 64,
    symptoms: ["Recurrent binge episodes", "Loss of control eating", "Distress", "No compensatory behaviors"],
    treatments: ["CBT", "DBT", "IPT", "Structured Weight Management"],
    meds: ["Lisdexamfetamine (FDA approved)", "Topiramate", "SSRIs"],
    medicationIds: ["lisdexamfetamine", "fluoxetine", "sertraline"],
    vaPrograms: ["VA Mental Health", "VA MOVE! Weight Management"]
  },
  {
    id: 54, category: "Eating Disorders", name: "Avoidant/Restrictive Food Intake Disorder",
    severity: "Moderate", manageability: 60,
    symptoms: ["Limited food range", "Sensory sensitivity to food", "No body image concerns", "Weight/growth faltering"],
    treatments: ["Exposure-Based Therapy", "CBT", "Occupational Therapy"],
    meds: ["Cyproheptadine (appetite)", "SSRIs (anxiety component)"],
    medicationIds: ["sertraline", "fluoxetine"],
    vaPrograms: ["VA Mental Health", "VA Nutrition Services"]
  },

  /* ============================= DISSOCIATIVE DISORDERS ============================= */
  {
    id: 55, category: "Dissociative Disorders", name: "Dissociative Identity Disorder",
    severity: "Severe", manageability: 46,
    symptoms: ["Multiple identity states", "Amnesia between states", "Depersonalization", "Auditory hallucinations (internal)"],
    treatments: ["Phase-Based Trauma Therapy", "EMDR (adapted)", "Stabilization-First Approach"],
    meds: ["SSRIs (comorbid)", "Mood stabilizers", "No primary DID pharmacotherapy"],
    medicationIds: ["sertraline", "lamotrigine"],
    vaPrograms: ["VA PTSD Clinics", "VA Trauma-Informed Care"]
  },
  {
    id: 56, category: "Dissociative Disorders", name: "Depersonalization/Derealization Disorder",
    severity: "Moderate", manageability: 55,
    symptoms: ["Feeling detached from self", "World feeling unreal or dreamlike", "Intact reality testing", "Chronic course"],
    treatments: ["CBT", "Mindfulness", "Psychoeducation"],
    meds: ["SSRIs (limited evidence)", "Lamotrigine"],
    medicationIds: ["sertraline", "lamotrigine"],
    vaPrograms: ["VA Mental Health"]
  },
  {
    id: 57, category: "Dissociative Disorders", name: "Dissociative Amnesia",
    severity: "Moderate-Severe", manageability: 58,
    symptoms: ["Inability to recall autobiographical information", "Gaps in memory", "Distress or impairment", "Associated with trauma"],
    treatments: ["Trauma-Focused Therapy", "Hypnotherapy", "Stabilization"],
    meds: ["No primary pharmacotherapy"],
    vaPrograms: ["VA PTSD Clinics", "VA Trauma-Informed Care"]
  },

  /* ============================= NEUROCOGNITIVE ============================= */
  {
    id: 58, category: "Neurocognitive", name: "Traumatic Brain Injury (TBI)",
    severity: "Severe", manageability: 54, vaFlag: true,
    symptoms: ["Cognitive impairment", "Headaches", "Mood changes", "Memory deficits", "Sleep disruption", "Irritability"],
    treatments: ["Cognitive Rehabilitation", "Occupational Therapy", "Neuropsychological Support"],
    meds: ["Amantadine (cognition)", "Methylphenidate (attention)", "SSRIs (comorbid mood)"],
    medicationIds: ["amantadine", "methylphenidate", "modafinil", "sertraline"],
    vaPrograms: ["VA TBI Program", "VA Polytrauma Centers", "VA Neuropsychology"]
  },
  {
    id: 59, category: "Neurocognitive", name: "Alzheimer's Disease",
    severity: "Severe", manageability: 40,
    symptoms: ["Progressive memory loss", "Disorientation", "Language difficulties", "Behavioral changes", "Loss of ADLs"],
    treatments: ["Cognitive Stimulation Therapy", "Caregiver Support", "Structured Daily Routine"],
    meds: ["Donepezil", "Memantine", "Rivastigmine"],
    medicationIds: ["donepezil", "memantine"],
    vaPrograms: ["VA Geriatrics", "VA Caregiver Support Program", "VA Memory Clinics"]
  },
  {
    id: 60, category: "Neurocognitive", name: "Vascular Dementia",
    severity: "Severe", manageability: 42,
    symptoms: ["Stepwise cognitive decline", "Executive function impairment", "Confusion", "Gait problems"],
    treatments: ["Vascular Risk Factor Management", "Cognitive Rehabilitation", "Supportive Care"],
    meds: ["Cholinesterase inhibitors (limited)", "Blood pressure management"],
    medicationIds: ["donepezil", "memantine"],
    vaPrograms: ["VA Geriatrics", "VA Memory Clinics"]
  },
  {
    id: 61, category: "Neurocognitive", name: "Frontotemporal Dementia",
    severity: "Severe", manageability: 35,
    symptoms: ["Personality changes", "Disinhibition", "Apathy", "Language decline", "Preserved memory early"],
    treatments: ["Behavioral Management", "Caregiver Support", "Occupational Therapy"],
    meds: ["SSRIs (behavioral symptoms)", "No disease-modifying therapy"],
    medicationIds: ["sertraline", "fluoxetine"],
    vaPrograms: ["VA Geriatrics", "VA Caregiver Support Program"]
  },
  {
    id: 62, category: "Neurocognitive", name: "Mild Cognitive Impairment",
    severity: "Mild-Moderate", manageability: 62,
    symptoms: ["Memory complaints beyond normal aging", "Intact daily functioning", "Increased dementia risk"],
    treatments: ["Cognitive Training", "Physical Exercise", "Mediterranean Diet", "Monitoring"],
    meds: ["No FDA-approved pharmacotherapy"],
    vaPrograms: ["VA Geriatrics", "VA MOVE! Program", "VA Memory Clinics"]
  },

  /* ============================= SOMATIC SYMPTOM ============================= */
  {
    id: 63, category: "Somatic Symptom", name: "Somatic Symptom Disorder",
    severity: "Moderate", manageability: 52,
    symptoms: ["Distressing physical symptoms", "Excessive health preoccupation", "Persistent worry about illness"],
    treatments: ["CBT", "Mindfulness", "Psychoeducation", "Regular GP Reviews"],
    meds: ["SSRIs (comorbid anxiety/depression)"],
    medicationIds: ["sertraline", "escitalopram"],
    vaPrograms: ["VA Primary Care Mental Health", "VA Mental Health"]
  },
  {
    id: 64, category: "Somatic Symptom", name: "Illness Anxiety Disorder",
    severity: "Moderate", manageability: 60,
    symptoms: ["Fear of having serious illness despite minimal symptoms", "Frequent medical consultations", "Health reassurance-seeking"],
    treatments: ["CBT", "ERP", "Mindfulness"],
    meds: ["SSRIs"],
    medicationIds: ["sertraline", "escitalopram", "fluoxetine"],
    vaPrograms: ["VA Primary Care Mental Health"]
  },
  {
    id: 65, category: "Somatic Symptom", name: "Conversion Disorder",
    severity: "Moderate", manageability: 55,
    symptoms: ["Neurological symptoms without neurological cause", "Weakness/paralysis", "Seizure-like episodes", "Sensory loss"],
    treatments: ["Physical Therapy", "Psychotherapy", "Psychoeducation"],
    meds: ["SSRIs (comorbid anxiety/depression)"],
    medicationIds: ["sertraline", "escitalopram"],
    vaPrograms: ["VA Neurology", "VA Mental Health"]
  },

  /* ============================= SLEEP-WAKE ============================= */
  {
    id: 66, category: "Sleep-Wake", name: "Insomnia Disorder",
    severity: "Moderate", manageability: 72,
    symptoms: ["Difficulty initiating sleep", "Difficulty maintaining sleep", "Early morning awakening", "Daytime impairment"],
    treatments: ["CBT-I (Cognitive Behavioral Therapy for Insomnia)", "Sleep Restriction", "Stimulus Control"],
    meds: ["Melatonin receptor agonists", "Z-drugs (short-term)", "Trazodone (low-dose)"],
    medicationIds: ["mirtazapine"],
    vaPrograms: ["VA Sleep Clinics", "VA Telehealth Mental Health"]
  },
  {
    id: 67, category: "Sleep-Wake", name: "Narcolepsy",
    severity: "Moderate-Severe", manageability: 58,
    symptoms: ["Excessive daytime sleepiness", "Cataplexy", "Sleep paralysis", "Hypnagogic hallucinations"],
    treatments: ["Structured Sleep Scheduling", "Napping Strategies", "Psychoeducation"],
    meds: ["Modafinil", "Sodium oxybate", "Venlafaxine (cataplexy)"],
    medicationIds: ["modafinil", "venlafaxine"],
    vaPrograms: ["VA Sleep Clinics", "VA Neurology"]
  },
  {
    id: 68, category: "Sleep-Wake", name: "Sleep Apnea (Obstructive)",
    severity: "Moderate", manageability: 78,
    symptoms: ["Loud snoring", "Witnessed apneas", "Daytime sleepiness", "Morning headaches", "Cognitive impairment"],
    treatments: ["CPAP Therapy", "Weight Management", "Positional Therapy"],
    meds: ["No primary pharmacotherapy"],
    vaPrograms: ["VA Sleep Clinics", "VA MOVE! Program"]
  },
  {
    id: 69, category: "Sleep-Wake", name: "REM Sleep Behavior Disorder",
    severity: "Moderate", manageability: 65,
    symptoms: ["Acting out dreams during REM sleep", "Vocalizations", "Limb movements", "Potential injury"],
    treatments: ["Sleep Environment Safety", "Stress Management"],
    meds: ["Clonazepam", "Melatonin (high dose)"],
    medicationIds: ["clonazepam"],
    vaPrograms: ["VA Sleep Clinics", "VA Neurology"]
  },
  {
    id: 70, category: "Sleep-Wake", name: "Restless Legs Syndrome",
    severity: "Moderate", manageability: 70,
    symptoms: ["Uncomfortable sensations in legs", "Urge to move legs", "Worse at rest and evenings", "Sleep disruption"],
    treatments: ["Iron supplementation (if deficient)", "Lifestyle modifications", "Exercise"],
    meds: ["Pramipexole", "Ropinirole", "Gabapentin enacarbil"],
    vaPrograms: ["VA Sleep Clinics", "VA Neurology"]
  },

  /* ============================= IMPULSE-CONTROL ============================= */
  {
    id: 71, category: "Impulse-Control", name: "Intermittent Explosive Disorder",
    severity: "Moderate", manageability: 50, vaFlag: true,
    symptoms: ["Recurrent explosive outbursts", "Aggressive behavior out of proportion to provocation", "Anger dysregulation"],
    treatments: ["CBT for Anger", "DBT", "Relaxation Training", "Assertiveness Training"],
    meds: ["SSRIs", "Mood stabilizers", "Beta-blockers"],
    medicationIds: ["sertraline", "valproate", "lithium"],
    vaPrograms: ["VA Anger Management Programs", "VA Mental Health"]
  },
  {
    id: 72, category: "Impulse-Control", name: "Kleptomania",
    severity: "Moderate", manageability: 52,
    symptoms: ["Recurrent failure to resist impulse to steal", "Tension before stealing", "Pleasure/relief during theft"],
    treatments: ["CBT", "Behavioral Therapy", "Covert Sensitization"],
    meds: ["SSRIs", "Naltrexone", "Lithium"],
    medicationIds: ["sertraline", "naltrexone", "lithium"],
    vaPrograms: ["VA Mental Health"]
  },
  {
    id: 73, category: "Impulse-Control", name: "Pyromania",
    severity: "Moderate-Severe", manageability: 40,
    symptoms: ["Deliberate fire setting", "Fascination with fire", "Tension before setting fire", "Pleasure from fires"],
    treatments: ["CBT", "Social Skills Training", "Cognitive Restructuring"],
    meds: ["SSRIs", "Mood stabilizers"],
    medicationIds: ["sertraline", "valproate"],
    vaPrograms: ["VA Mental Health", "VA Justice Outreach"]
  },
  {
    id: 74, category: "Impulse-Control", name: "Pathological Gambling",
    severity: "Moderate-Severe", manageability: 48,
    symptoms: ["Persistent gambling despite losses", "Preoccupation with gambling", "Chasing losses", "Deception about gambling"],
    treatments: ["CBT", "Gamblers Anonymous", "Motivational Interviewing"],
    meds: ["Naltrexone", "SSRIs", "Lithium"],
    medicationIds: ["naltrexone", "sertraline", "lithium"],
    vaPrograms: ["VA Gambling Programs", "VA SATP"]
  },

  /* ============================= SEXUAL DISORDERS ============================= */
  {
    id: 75, category: "Sexual Disorders", name: "Gender Dysphoria",
    severity: "Moderate", manageability: 65,
    symptoms: ["Distress due to incongruence between gender identity and assigned sex", "Strong desire to be another gender", "Significant functional impairment"],
    treatments: ["Gender-Affirming Therapy", "Hormone Therapy", "Surgical Options (if desired)"],
    meds: ["GnRH agonists (puberty blockers)", "Cross-sex hormones"],
    medicationIds: [],
    vaPrograms: ["VA Transgender Care", "VA Gender Affirming Health Program"]
  },
  {
    id: 76, category: "Sexual Disorders", name: "Erectile Dysfunction (Psychogenic)",
    severity: "Mild-Moderate", manageability: 75,
    symptoms: ["Inability to achieve or maintain erection", "Performance anxiety", "Relationship distress"],
    treatments: ["Sex Therapy", "CBT", "Sensate Focus"],
    meds: ["PDE5 inhibitors (Sildenafil, Tadalafil)"],
    medicationIds: [],
    vaPrograms: ["VA Primary Care", "VA Mental Health"]
  },
  {
    id: 77, category: "Sexual Disorders", name: "Female Sexual Interest/Arousal Disorder",
    severity: "Mild-Moderate", manageability: 68,
    symptoms: ["Absent or reduced sexual interest", "Reduced arousal", "No initiation of sexual activity", "Reduced pleasure"],
    treatments: ["Sex Therapy", "CBT", "Couples Therapy", "Mindfulness"],
    meds: ["Flibanserin (Addyi)", "Hormone therapy (if menopausal)"],
    medicationIds: [],
    vaPrograms: ["VA Women's Health Programs"]
  },
  {
    id: 78, category: "Sexual Disorders", name: "Paraphilic Disorders (aggregate)",
    severity: "Moderate-Severe", manageability: 38,
    symptoms: ["Intense sexual arousal to atypical objects/situations", "Distress or acting on urges causing harm"],
    treatments: ["CBT", "Relapse Prevention", "Sex Offender Treatment Programs"],
    meds: ["Anti-androgens", "SSRIs", "MPA"],
    medicationIds: ["sertraline", "fluoxetine"],
    vaPrograms: ["VA Mental Health", "VA Sex Offender Treatment Programs"]
  },

  /* ============================= ELIMINATION DISORDERS ============================= */
  {
    id: 79, category: "Elimination Disorders", name: "Enuresis (Functional)",
    severity: "Mild", manageability: 82,
    symptoms: ["Involuntary urination after bladder control age", "Nocturnal bedwetting", "Social embarrassment"],
    treatments: ["Enuresis Alarm", "Behavioral Interventions", "Bladder Training"],
    meds: ["Desmopressin", "Imipramine"],
    medicationIds: [],
    vaPrograms: ["VA Primary Care"]
  },
  {
    id: 80, category: "Elimination Disorders", name: "Encopresis (Functional)",
    severity: "Mild-Moderate", manageability: 74,
    symptoms: ["Repeated fecal soiling", "Constipation (retentive type)", "Social embarrassment", "Avoidance of bowel movements"],
    treatments: ["Bowel Management Program", "Behavioral Interventions", "Parent Training"],
    meds: ["Laxatives (disimpaction)", "Mineral oil"],
    medicationIds: [],
    vaPrograms: ["VA Primary Care", "VA Pediatric Services"]
  },

  /* ============================= FEEDING & CHILDHOOD ============================= */
  {
    id: 81, category: "Feeding & Childhood", name: "Pica",
    severity: "Moderate", manageability: 65,
    symptoms: ["Persistent eating of non-nutritive substances", "Iron deficiency complication", "Lead poisoning risk"],
    treatments: ["Behavioral Intervention", "Environmental Safety", "Nutritional Counseling"],
    meds: ["Iron supplementation", "Zinc supplementation"],
    medicationIds: [],
    vaPrograms: ["VA Mental Health", "VA Primary Care"]
  },
  {
    id: 82, category: "Feeding & Childhood", name: "Rumination Disorder",
    severity: "Moderate", manageability: 60,
    symptoms: ["Repeated regurgitation of food", "Re-chewing and re-swallowing", "Malnutrition risk", "Social impairment"],
    treatments: ["Behavioral Therapy", "Diaphragmatic Breathing Training", "Habit Reversal"],
    meds: ["No primary pharmacotherapy"],
    medicationIds: [],
    vaPrograms: ["VA Mental Health", "VA Nutrition Services"]
  },
  {
    id: 83, category: "Feeding & Childhood", name: "Selective Mutism",
    severity: "Moderate", manageability: 70,
    symptoms: ["Consistent failure to speak in specific social situations", "Speaks normally in other settings", "Anxiety-driven"],
    treatments: ["CBT", "Behavioral Shaping", "Family Therapy", "School-Based Interventions"],
    meds: ["SSRIs (fluoxetine)"],
    medicationIds: ["fluoxetine"],
    vaPrograms: ["VA Child & Adolescent Programs"]
  },
  {
    id: 84, category: "Feeding & Childhood", name: "Separation Anxiety Disorder",
    severity: "Mild-Moderate", manageability: 75,
    symptoms: ["Excessive fear of separation from attachment figures", "Worry about harm to loved ones", "Refusal to leave home", "Physical complaints"],
    treatments: ["CBT", "Family Therapy", "Graduated Exposure"],
    meds: ["SSRIs", "SNRIs"],
    medicationIds: ["sertraline", "fluoxetine", "venlafaxine"],
    vaPrograms: ["VA Child & Adolescent Programs"]
  },
  {
    id: 85, category: "Feeding & Childhood", name: "Oppositional Defiant Disorder",
    severity: "Moderate", manageability: 55,
    symptoms: ["Persistent pattern of defiant behavior", "Anger and irritability", "Argumentativeness", "Vindictiveness"],
    treatments: ["Parent Management Training", "CBT", "Collaborative Problem Solving"],
    meds: ["No primary pharmacotherapy", "Stimulants (comorbid ADHD)"],
    medicationIds: ["amphetamine-mixed", "methylphenidate"],
    vaPrograms: ["VA Child & Family Services"]
  },
  {
    id: 86, category: "Feeding & Childhood", name: "Conduct Disorder",
    severity: "Moderate-Severe", manageability: 42,
    symptoms: ["Aggression to people/animals", "Property destruction", "Deceitfulness", "Rule violations", "Callous unemotional traits"],
    treatments: ["Multisystemic Therapy (MST)", "CBT", "Family Therapy", "Community Programs"],
    meds: ["Risperidone (aggression)", "Mood stabilizers"],
    medicationIds: ["risperidone", "aripiprazole", "valproate"],
    vaPrograms: ["VA Justice Outreach", "VA Child & Family Services"]
  },

  /* ============================= MEDICATION-INDUCED ============================= */
  {
    id: 87, category: "Medication-Induced", name: "Tardive Dyskinesia",
    severity: "Moderate-Severe", manageability: 45,
    symptoms: ["Involuntary repetitive body movements", "Facial grimacing", "Lip smacking", "Tongue thrusting"],
    treatments: ["Medication Review", "VMAT2 Inhibitor Therapy", "Switching Antipsychotics"],
    meds: ["Valbenazine (Ingrezza)", "Deutetrabenazine (Austedo)", "Clonazepam"],
    medicationIds: ["clonazepam"],
    vaPrograms: ["VA Psychiatry", "VA Neurology"]
  },
  {
    id: 88, category: "Medication-Induced", name: "Neuroleptic Malignant Syndrome",
    severity: "Severe", manageability: 30,
    symptoms: ["Hyperthermia", "Muscle rigidity", "Autonomic instability", "Altered consciousness"],
    treatments: ["Immediate Medication Discontinuation", "Intensive Medical Care", "Cooling Measures"],
    meds: ["Bromocriptine", "Dantrolene", "Supportive care"],
    medicationIds: [],
    vaPrograms: ["VA Emergency Services", "VA Psychiatry"]
  },
  {
    id: 89, category: "Medication-Induced", name: "Serotonin Syndrome",
    severity: "Severe", manageability: 55,
    symptoms: ["Agitation", "Rapid heart rate", "Dilated pupils", "Muscle twitching", "Diarrhea", "High temperature"],
    treatments: ["Medication Discontinuation", "Supportive Care", "Cyproheptadine"],
    meds: ["Cyproheptadine (antidote)", "Benzodiazepines (agitation)", "Supportive care"],
    medicationIds: ["lorazepam"],
    vaPrograms: ["VA Emergency Services", "VA Psychiatry"]
  },
  {
    id: 90, category: "Medication-Induced", name: "Stimulant-Induced Mania",
    severity: "Moderate-Severe", manageability: 60,
    symptoms: ["Manic episode following stimulant use", "Elevated mood", "Decreased sleep need", "Grandiosity", "Risky behavior"],
    treatments: ["Stimulant Discontinuation", "Mood Stabilization", "Monitoring"],
    meds: ["Lithium", "Valproate", "Antipsychotics (acute mania)"],
    medicationIds: ["lithium", "valproate", "olanzapine", "quetiapine"],
    vaPrograms: ["VA Psychiatry", "VA SATP"]
  },

  /* ============================= COMORBID MILITARY ============================= */
  {
    id: 91, category: "Comorbid Military", name: "Moral Injury Syndrome",
    severity: "Severe", manageability: 50, vaFlag: true,
    symptoms: ["Deep guilt and shame from combat actions", "Loss of meaning", "Spiritual crisis", "Social withdrawal", "Self-condemnation"],
    treatments: ["Adaptive Disclosure Therapy", "Narrative Exposure Therapy", "Spiritual Care"],
    meds: ["SSRIs (comorbid depression)", "No primary pharmacotherapy"],
    medicationIds: ["sertraline", "fluoxetine"],
    vaPrograms: ["VA Chaplain Services", "Vet Centers", "VA PTSD Clinics"]
  },
  {
    id: 92, category: "Comorbid Military", name: "Military Sexual Trauma (MST)",
    severity: "Severe", manageability: 52, vaFlag: true,
    symptoms: ["PTSD symptoms post-MST", "Shame", "Depression", "Distrust of authority", "Substance misuse"],
    treatments: ["Trauma-Focused Therapy", "EMDR", "Prolonged Exposure", "Survivor Groups"],
    meds: ["SSRIs", "Prazosin (nightmares)"],
    medicationIds: ["sertraline", "paroxetine", "prazosin"],
    vaPrograms: ["VA MST Support Teams", "VA Mental Health", "Vet Centers"]
  },
  {
    id: 93, category: "Comorbid Military", name: "Chronic Pain + MH Comorbidity",
    severity: "Severe", manageability: 44, vaFlag: true,
    symptoms: ["Persistent pain plus depression/anxiety", "Opioid misuse risk", "Sleep impairment", "Functional decline"],
    treatments: ["Interdisciplinary Pain Programs", "CBT for Chronic Pain", "Physical Rehabilitation"],
    meds: ["Duloxetine (dual action)", "Gabapentin", "Careful opioid management"],
    medicationIds: ["duloxetine", "venlafaxine"],
    vaPrograms: ["VA Pain Management", "VA CARA Opioid Safety", "VA Polytrauma Centers"]
  },
  {
    id: 94, category: "Comorbid Military", name: "Suicidal Ideation — Veteran",
    severity: "Severe", manageability: 48, vaFlag: true,
    symptoms: ["Suicidal thoughts", "Planning", "Access to firearms", "Hopelessness", "Social isolation"],
    treatments: ["Safety Planning", "Collaborative Assessment and Management of Suicidality (CAMS)", "Crisis Intervention"],
    meds: ["Clozapine (proven antisuicidal)", "Lithium (reduces suicide risk)", "SSRIs"],
    medicationIds: ["lithium", "sertraline", "fluoxetine"],
    vaPrograms: ["VA Suicide Prevention Program", "Veterans Crisis Line", "VA SAVE Training"]
  },
  {
    id: 95, category: "Comorbid Military", name: "Combat Operational Stress Reaction",
    severity: "Moderate-Severe", manageability: 60, vaFlag: true,
    symptoms: ["Acute stress response to combat exposure", "Hypervigilance", "Emotional numbing", "Aggression"],
    treatments: ["Psychological First Aid", "BATTLEMIND Debriefing", "Peer Support"],
    meds: ["SSRIs (if PTSD develops)", "Prazosin"],
    medicationIds: ["sertraline", "paroxetine", "prazosin"],
    vaPrograms: ["Vet Centers", "VA PTSD Clinics", "VA Combat Veteran Programs"]
  },

  /* ============================= EMERGING / RESEARCH ============================= */
  {
    id: 96, category: "Emerging/Research", name: "Internet Gaming Disorder",
    severity: "Moderate", manageability: 58,
    symptoms: ["Preoccupation with gaming", "Withdrawal when unable to game", "Loss of other interests", "Continued gaming despite problems"],
    treatments: ["CBT", "Motivational Interviewing", "Family Therapy"],
    meds: ["SSRIs (comorbid depression)", "Bupropion (off-label)"],
    medicationIds: ["sertraline", "bupropion"],
    vaPrograms: ["VA Mental Health", "VA Telehealth"]
  },
  {
    id: 97, category: "Emerging/Research", name: "Prolonged Grief Disorder",
    severity: "Moderate-Severe", manageability: 62,
    symptoms: ["Intense yearning for deceased", "Difficulty accepting death", "Bitterness", "Feeling that life is meaningless", "Complicated bereavement"],
    treatments: ["Complicated Grief Treatment (CGT)", "IPT", "CBT"],
    meds: ["SSRIs (comorbid depression)"],
    medicationIds: ["sertraline", "escitalopram"],
    vaPrograms: ["VA Bereavement Services", "Vet Centers"]
  },
  {
    id: 98, category: "Emerging/Research", name: "Non-Suicidal Self-Injury Disorder",
    severity: "Moderate-Severe", manageability: 55,
    symptoms: ["Deliberate self-injury without suicidal intent", "Cutting, burning, hitting", "Emotional relief function", "Shame"],
    treatments: ["DBT", "EMDR", "CBT", "Functional Analytic Therapy"],
    meds: ["SSRIs", "Mood stabilizers (emotion dysregulation)"],
    vaPrograms: ["VA Mental Health", "VA Suicide Prevention Programs"]
  },
  {
    id: 99, category: "Emerging/Research", name: "Caffeine Use Disorder",
    severity: "Mild", manageability: 80,
    symptoms: ["Dependence on caffeine", "Withdrawal headaches", "Tolerance", "Difficulty reducing intake"],
    treatments: ["Gradual Reduction Protocol", "Psychoeducation", "Behavioral Interventions"],
    meds: ["No pharmacotherapy required"],
    vaPrograms: ["VA Primary Care", "VA Health Coaching"]
  },
  {
    id: 100, category: "Emerging/Research", name: "Climate / Eco-Anxiety Disorder",
    severity: "Mild-Moderate", manageability: 70,
    symptoms: ["Persistent anxiety about climate change", "Feelings of helplessness", "Intrusive thoughts about environmental collapse", "Grief for ecological loss"],
    treatments: ["ACT", "Ecotherapy", "Group Advocacy Therapy", "CBT"],
    meds: ["SSRIs (if clinical threshold met)"],
    vaPrograms: ["VA Mental Health", "VA Telehealth"]
  },
];
