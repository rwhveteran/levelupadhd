import { useState } from "react";

interface AccordionSection {
  id: string;
  title: string;
  category: "Talking Therapies" | "Psychiatric Medication" | "Other Treatments" | "Lifestyle & Support";
  summary: string;
  badge?: string;
  content: {
    heading: string;
    body: string;
    bullets?: string[];
  }[];
}

const ACCORDIONS: AccordionSection[] = [
  {
    id: "cbt",
    title: "Cognitive Behavioural Therapy (CBT)",
    category: "Talking Therapies",
    badge: "FIRST-LINE",
    summary: "A structured, short-term therapy that helps you identify and change negative thought patterns and behaviours.",
    content: [
      {
        heading: "What is CBT?",
        body: "Cognitive behavioural therapy (CBT) is one of the most widely practised forms of talking therapy. It is based on the idea that how we think about a situation affects the way we feel and behave. For example, if you interpret a situation negatively, you might experience negative emotions as a result — and those feelings can then drive unhelpful behaviours.",
      },
      {
        heading: "What does CBT treat?",
        body: "CBT is a common treatment for many mental health problems and experiences.",
        bullets: [
          "Anxiety and panic attacks",
          "Depression",
          "OCD and related disorders",
          "PTSD and trauma-related conditions",
          "Bipolar disorder",
          "Eating disorders",
          "Phobias and stress",
          "Sleep problems and self-harm",
        ],
      },
      {
        heading: "What are CBT sessions like?",
        body: "In CBT you work with a therapist to identify and challenge negative thought patterns and behaviour. Sessions are typically weekly and time-limited — often 6 to 20 sessions. You will be given 'homework' exercises to complete between sessions, such as thought diaries, worksheets, or behavioural experiments. CBT focuses on the present — what is happening in your life right now — rather than deeply exploring the past.",
      },
      {
        heading: "Can I do CBT by myself?",
        body: "You may be able to try self-directed CBT using books, worksheets or apps — particularly useful if you are on a waiting list. Your GP may be able to recommend specific Reading Well books or structured online CBT programmes. However, some complex presentations are best treated with a trained therapist rather than self-help alone.",
      },
      {
        heading: "What if CBT doesn't work for me?",
        body: "CBT is not the right fit for everyone. If it has not helped, other evidence-based therapies such as DBT, ACT, EMDR, or schema therapy may be more effective. Speak to your GP or therapist about trying a different approach or a different therapist.",
      },
    ],
  },
  {
    id: "dbt",
    title: "Dialectical Behaviour Therapy (DBT)",
    category: "Talking Therapies",
    badge: "BPD SPECIALIST",
    summary: "A structured therapy combining CBT with mindfulness to help manage intense emotions, self-harm, and suicidal thoughts.",
    content: [
      {
        heading: "What is DBT?",
        body: "DBT was originally developed by Marsha Linehan for people with borderline personality disorder (BPD). It combines cognitive-behavioural techniques with acceptance and mindfulness strategies. The core assumption is that people can accept who they are, while simultaneously working to change unhelpful behaviours.",
      },
      {
        heading: "What does DBT treat?",
        body: "DBT is now used for a wide range of presentations beyond its original BPD focus.",
        bullets: [
          "Borderline Personality Disorder (BPD)",
          "Chronic suicidal ideation and self-harm",
          "Eating disorders (especially BED and bulimia)",
          "PTSD and complex trauma",
          "Substance misuse disorders",
          "Emotion dysregulation disorders",
        ],
      },
      {
        heading: "The four DBT skill modules",
        body: "Full DBT programmes typically teach four core skill sets over group and individual sessions.",
        bullets: [
          "Mindfulness — staying present and aware without judgement",
          "Distress Tolerance — tolerating crises without making them worse",
          "Emotion Regulation — understanding and managing intense emotions",
          "Interpersonal Effectiveness — navigating relationships and asserting needs",
        ],
      },
      {
        heading: "What are DBT sessions like?",
        body: "Standard DBT involves weekly individual therapy sessions combined with weekly skills training groups. Phone coaching with your therapist between sessions is also typically included. The programme usually runs for 6–12 months. Some services offer shorter DBT-informed programmes rather than full DBT.",
      },
    ],
  },
  {
    id: "emdr",
    title: "Eye Movement Desensitisation and Reprocessing (EMDR)",
    category: "Talking Therapies",
    badge: "TRAUMA",
    summary: "A structured trauma therapy that uses guided eye movements to help the brain reprocess distressing memories.",
    content: [
      {
        heading: "What is EMDR?",
        body: "EMDR was developed by Francine Shapiro in the late 1980s. It is based on the theory that traumatic memories can become 'stuck' and are not processed in the same way as other memories. During EMDR, you briefly revisit traumatic memories while simultaneously following a repetitive bilateral stimulus — such as side-to-side eye movements, taps, or tones — which is thought to help the brain reprocess those memories into a less distressing form.",
      },
      {
        heading: "What does EMDR treat?",
        body: "EMDR is recommended by NICE (National Institute for Health and Care Excellence) as a first-line treatment for PTSD in adults and children.",
        bullets: [
          "Post-Traumatic Stress Disorder (PTSD)",
          "Complex PTSD (C-PTSD)",
          "Phobias and panic disorder",
          "Depression linked to traumatic events",
          "Grief and loss",
          "Anxiety disorders with traumatic roots",
        ],
      },
      {
        heading: "What are EMDR sessions like?",
        body: "EMDR is structured into eight phases: history-taking, preparation, assessment, desensitisation, installation of positive beliefs, body scan, closure, and re-evaluation. Sessions typically last 60–90 minutes. The number of sessions needed varies significantly — some people see improvement in a few sessions, while complex trauma may require many months of treatment.",
      },
    ],
  },
  {
    id: "psychodynamic",
    title: "Psychodynamic / Psychoanalytic Therapy",
    category: "Talking Therapies",
    summary: "A depth-oriented therapy that explores how unconscious thoughts, early experiences and relationships shape your present emotional life.",
    content: [
      {
        heading: "What is psychodynamic therapy?",
        body: "Psychodynamic therapy is rooted in the theories of Freud and later psychoanalytic thinkers. It focuses on how unconscious processes, early childhood experiences, and the patterns of relating to others influence your current emotional and psychological state. The goal is to develop insight into these patterns so they can be understood and changed.",
      },
      {
        heading: "What does it treat?",
        body: "Psychodynamic therapy is often used for more deep-rooted or longstanding difficulties.",
        bullets: [
          "Chronic depression with unclear origins",
          "Personality disorders",
          "Relational and attachment difficulties",
          "Grief and unresolved loss",
          "Low self-esteem and identity problems",
          "Unexplained physical symptoms with emotional roots",
        ],
      },
      {
        heading: "Short-term vs long-term",
        body: "Short-term psychodynamic therapy (STPP) typically runs for 16–30 sessions and focuses on a specific core conflict. Long-term psychoanalytic therapy can last years and explores a broader range of psychological issues. The relationship between you and your therapist is considered a central vehicle for change in this approach.",
      },
    ],
  },
  {
    id: "act",
    title: "Acceptance and Commitment Therapy (ACT)",
    category: "Talking Therapies",
    summary: "A mindfulness-based therapy that focuses on accepting difficult thoughts and feelings rather than fighting them, and committing to value-driven action.",
    content: [
      {
        heading: "What is ACT?",
        body: "ACT (pronounced 'act') is a form of cognitive behavioural therapy developed by Steven Hayes. Rather than trying to eliminate painful thoughts or feelings, ACT teaches you to accept them as a natural part of life. The focus then shifts toward identifying your core values and committing to behaviour that aligns with those values — even in the presence of discomfort.",
      },
      {
        heading: "What does ACT treat?",
        body: "ACT is used across a wide range of mental health and physical health conditions.",
        bullets: [
          "Anxiety and GAD",
          "Depression",
          "OCD",
          "Chronic pain management",
          "Stress",
          "Substance misuse",
          "Work-related burnout",
        ],
      },
      {
        heading: "Core ACT processes",
        body: "ACT works through six core psychological processes collectively called 'psychological flexibility'.",
        bullets: [
          "Acceptance — allowing difficult thoughts and feelings without unnecessary struggle",
          "Cognitive Defusion — seeing thoughts as just thoughts, not facts",
          "Being Present — mindful contact with the current moment",
          "Self-as-Context — the 'observing self' beyond your thoughts",
          "Values Clarification — identifying what truly matters to you",
          "Committed Action — taking steps toward your values",
        ],
      },
    ],
  },
  {
    id: "schema",
    title: "Schema Therapy",
    category: "Talking Therapies",
    summary: "An integrative therapy that identifies deeply held life patterns ('schemas') formed in childhood and works to heal them.",
    content: [
      {
        heading: "What is schema therapy?",
        body: "Schema therapy was developed by Jeffrey Young as an extension of CBT to address more deeply ingrained emotional and interpersonal patterns. 'Schemas' are core beliefs and feelings about yourself and the world — such as 'I am unlovable' or 'I am powerless' — that typically develop in childhood as adaptations to unmet emotional needs. Schema therapy uses cognitive, experiential and behavioural techniques to identify and heal these schemas.",
      },
      {
        heading: "What does schema therapy treat?",
        body: "Schema therapy is particularly effective for personality disorders and chronic presentations that have not responded to shorter-term CBT.",
        bullets: [
          "Borderline Personality Disorder (BPD)",
          "Narcissistic Personality Disorder",
          "Avoidant Personality Disorder",
          "Chronic depression",
          "Eating disorders with schema-driven patterns",
          "Relationship difficulties",
        ],
      },
      {
        heading: "What are sessions like?",
        body: "Schema therapy integrates experiential techniques (such as imagery rescripting and chair work) alongside cognitive challenging and behavioural change strategies. It is typically long-term, running for one to several years. The therapeutic relationship is considered a powerful mechanism for change through what is called 'limited reparenting'.",
      },
    ],
  },
  {
    id: "interpersonal",
    title: "Interpersonal Therapy (IPT)",
    category: "Talking Therapies",
    summary: "A structured, time-limited therapy focused on improving interpersonal relationships and communication to relieve mental health symptoms.",
    content: [
      {
        heading: "What is IPT?",
        body: "Interpersonal therapy (IPT) is a structured, time-limited therapy developed in the 1970s. It is based on the idea that psychological symptoms — particularly depression — are closely linked to difficulties in your personal relationships and social roles. By improving how you communicate and relate to others, IPT aims to relieve mental health symptoms.",
      },
      {
        heading: "What does IPT treat?",
        body: "IPT is recommended by NICE for depression and has evidence for other conditions.",
        bullets: [
          "Major Depressive Disorder",
          "Postnatal depression",
          "Bipolar disorder (maintenance)",
          "Eating disorders",
          "Grief and bereavement",
          "Role transitions and social isolation",
        ],
      },
      {
        heading: "What are sessions like?",
        body: "IPT typically consists of 12–20 weekly sessions. The early phase focuses on identifying the key interpersonal problem area linked to your current difficulties — which is usually one of four: grief, role disputes, role transitions, or interpersonal deficits. The middle phase works on that area directly. The final phase focuses on consolidating progress and relapse prevention.",
      },
    ],
  },
  {
    id: "mbt",
    title: "Mentalisation-Based Treatment (MBT)",
    category: "Talking Therapies",
    badge: "BPD / TRAUMA",
    summary: "A therapy that develops your ability to understand your own and others' mental states — thoughts, feelings, wishes and intentions.",
    content: [
      {
        heading: "What is MBT?",
        body: "Mentalisation-Based Treatment (MBT) was developed by Peter Fonagy and Anthony Bateman specifically for borderline personality disorder, though it is now used more broadly. Mentalisation refers to the ability to understand and interpret your own and other people's behaviour in terms of underlying mental states — thoughts, feelings, intentions and desires. Difficulties in this capacity are thought to underlie many emotional and relationship problems.",
      },
      {
        heading: "What does MBT treat?",
        body: "MBT is particularly effective for people with attachment difficulties and complex relational trauma.",
        bullets: [
          "Borderline Personality Disorder (BPD)",
          "Antisocial Personality Disorder",
          "Eating disorders",
          "Depression with interpersonal difficulties",
          "Adolescent self-harm",
        ],
      },
      {
        heading: "What are sessions like?",
        body: "MBT is delivered over 12–18 months, combining weekly individual therapy with weekly group therapy. The sessions have a here-and-now focus and the therapist actively marks when mentalisation breaks down — for example during moments of emotional activation — and works to restore it collaboratively.",
      },
    ],
  },
  {
    id: "humanistic",
    title: "Humanistic & Person-Centred Therapy",
    category: "Talking Therapies",
    summary: "A non-directive, empathic approach focused on your innate capacity for growth and self-understanding, with unconditional positive regard at its core.",
    content: [
      {
        heading: "What is person-centred therapy?",
        body: "Developed by Carl Rogers, person-centred (or Rogerian) therapy is based on the belief that every person has the innate capacity for growth, self-healing and self-understanding given the right conditions. The therapist provides a safe, non-judgmental space characterised by three core qualities: empathy, congruence (authenticity) and unconditional positive regard.",
      },
      {
        heading: "What does it treat?",
        body: "Person-centred therapy is widely used and can be helpful for a broad range of difficulties where the primary need is to feel heard, understood and accepted.",
        bullets: [
          "Depression and low self-esteem",
          "Anxiety and stress",
          "Grief and loss",
          "Relationship difficulties",
          "Identity and personal development",
          "Trauma (in combination with other methods)",
        ],
      },
      {
        heading: "What are sessions like?",
        body: "Sessions are non-directive — the therapist follows your lead rather than setting an agenda. You are encouraged to explore your thoughts, feelings and experiences in your own way. There are no homework tasks or structured exercises. The length of therapy varies greatly, from a handful of sessions to open-ended long-term work.",
      },
    ],
  },
  {
    id: "group-therapy",
    title: "Group Therapy & Support Groups",
    category: "Talking Therapies",
    summary: "Therapeutic work carried out in a group setting — either therapist-led with clinical goals or peer-facilitated for mutual support.",
    content: [
      {
        heading: "What is group therapy?",
        body: "Group therapy involves one or more therapists working with several people at once, usually 6–12 participants. The group itself becomes a therapeutic tool — the relationships and interactions that emerge within the group mirror real-life patterns and provide direct opportunities for insight and change. This is different from a support group, which may be peer-led and less structured.",
      },
      {
        heading: "Types of group therapy",
        body: "Groups vary widely in their focus and therapeutic model.",
        bullets: [
          "CBT-based skills groups (DBT, anxiety management)",
          "Psychodynamic group therapy",
          "Trauma-focused group work",
          "Substance misuse groups (12-step, SMART Recovery)",
          "Peer support and lived experience groups",
          "Online and community support groups",
        ],
      },
      {
        heading: "Benefits of group therapy",
        body: "Group therapy can be as effective as individual therapy for many conditions and offers unique benefits including normalisation ('I'm not alone'), social skills practice in a safe environment, peer accountability, and cost-effectiveness. Many people find that hearing others' experiences provides perspectives that individual therapy alone cannot offer.",
      },
    ],
  },
  {
    id: "counselling",
    title: "Counselling",
    category: "Talking Therapies",
    summary: "A general talking therapy that provides a safe, confidential space to explore your thoughts, feelings, and problems with a trained professional.",
    content: [
      {
        heading: "What is counselling?",
        body: "Counselling is a broad term for talking therapies that provide a safe and confidential space to talk about your life and any problems you are experiencing. Counsellors are trained listeners who can help you explore thoughts and feelings, understand yourself better, and work toward your own solutions. Unlike some structured therapies, counselling tends to be more flexible and client-led.",
      },
      {
        heading: "Types of counselling",
        body: "Counselling is an umbrella term and counsellors may draw on a range of approaches.",
        bullets: [
          "Integrative counselling (combining multiple approaches)",
          "Bereavement and grief counselling",
          "Relationship and couple counselling",
          "Trauma counselling",
          "Workplace and employee assistance counselling",
          "Student and young person counselling",
        ],
      },
      {
        heading: "How to access counselling",
        body: "You can access counselling through your GP (NHS referral), workplace Employee Assistance Programmes (EAP), charity organisations (such as Samaritans, Mind, Relate), private practice, or online platforms. In England, you can self-refer to NHS Talking Therapies (previously IAPT) without needing a GP referral.",
      },
    ],
  },
  {
    id: "antidepressants",
    title: "Antidepressants",
    category: "Psychiatric Medication",
    badge: "MOST PRESCRIBED",
    summary: "A class of psychiatric medications primarily used to treat depression and anxiety disorders by affecting neurotransmitter systems.",
    content: [
      {
        heading: "What are antidepressants?",
        body: "Antidepressants are prescription medications used to treat depression, anxiety disorders, OCD, PTSD, and several other conditions. Despite the name, many antidepressants are as — or more — effective for anxiety conditions as they are for depression. They work by changing the levels or activity of neurotransmitters in the brain, particularly serotonin, norepinephrine, and dopamine.",
      },
      {
        heading: "Main classes of antidepressants",
        body: "There are several classes, each with different mechanisms and side effect profiles.",
        bullets: [
          "SSRIs (Selective Serotonin Reuptake Inhibitors) — e.g. Sertraline, Fluoxetine, Escitalopram — first-line, generally well-tolerated",
          "SNRIs (Serotonin-Norepinephrine Reuptake Inhibitors) — e.g. Venlafaxine, Duloxetine — effective for depression and anxiety/pain",
          "NDRIs — e.g. Bupropion (Wellbutrin) — lower sexual side effects, used in depression and smoking cessation",
          "TCAs (Tricyclics) — e.g. Amitriptyline — older, more side effects, sometimes used for pain/sleep",
          "MAOIs — e.g. Phenelzine — rarely used due to dietary restrictions; reserved for treatment-resistant cases",
          "NaSSAs — e.g. Mirtazapine — helpful when sedation or appetite improvement is needed",
        ],
      },
      {
        heading: "What to expect",
        body: "Antidepressants typically take 2–6 weeks to show full therapeutic effect. Side effects are often most pronounced in the first 1–2 weeks and then improve. You should not stop antidepressants abruptly — always discuss tapering with your prescriber. Most guidelines recommend continuing antidepressants for at least 6 months after symptom remission, and longer for recurrent depression.",
      },
      {
        heading: "Important considerations",
        body: "Antidepressants are not addictive in the conventional sense, but discontinuation symptoms can occur. Always follow your prescriber's guidance on starting, changing, or stopping medication.",
        bullets: [
          "Not all antidepressants work the same for everyone — some trial may be needed",
          "Inform your prescriber of all other medications (risk of serotonin syndrome)",
          "Increased risk of suicidal thoughts in young people under 25 in early treatment — monitor closely",
          "Alcohol and recreational drugs can interact with antidepressants",
        ],
      },
    ],
  },
  {
    id: "antipsychotics",
    title: "Antipsychotics",
    category: "Psychiatric Medication",
    summary: "Medications used to treat psychosis, schizophrenia, bipolar disorder and other conditions by modulating dopamine and serotonin pathways.",
    content: [
      {
        heading: "What are antipsychotics?",
        body: "Antipsychotics are prescription medications that reduce psychotic symptoms such as delusions, hallucinations and disorganised thinking. They do not cure psychosis but can significantly reduce and control symptoms, allowing people to live more stably. They work primarily by blocking dopamine receptors in the brain, which reduces dopamine activity.",
      },
      {
        heading: "First vs second generation",
        body: "Antipsychotics are broadly divided into first and second generation.",
        bullets: [
          "First generation (typical) — e.g. Haloperidol, Chlorpromazine — strong D2 blockade, higher risk of motor side effects (EPS, tardive dyskinesia)",
          "Second generation (atypical) — e.g. Risperidone, Olanzapine, Quetiapine, Aripiprazole, Clozapine — generally fewer motor side effects but higher metabolic risks",
          "Clozapine is reserved for treatment-resistant schizophrenia — requires regular blood monitoring due to agranulocytosis risk",
        ],
      },
      {
        heading: "What do antipsychotics treat?",
        body: "Despite their name, antipsychotics are used across a range of conditions beyond psychosis.",
        bullets: [
          "Schizophrenia and schizoaffective disorder",
          "Bipolar mania and bipolar depression (certain agents)",
          "Tourette's syndrome",
          "Severe agitation and acute behavioural disturbance",
          "Augmentation of antidepressants in treatment-resistant depression",
          "Autism-related irritability",
        ],
      },
      {
        heading: "Side effects",
        body: "Side effects vary by medication class and individual. Common concerns include weight gain and metabolic changes (especially olanzapine and clozapine), sedation, sexual dysfunction, and movement disorders. Regular physical health monitoring (weight, blood glucose, lipids) is essential for anyone on long-term antipsychotic treatment.",
      },
    ],
  },
  {
    id: "mood-stabilisers",
    title: "Mood Stabilisers",
    category: "Psychiatric Medication",
    badge: "BIPOLAR",
    summary: "Medications used to prevent or reduce the severity of manic and depressive episodes in bipolar disorder and related conditions.",
    content: [
      {
        heading: "What are mood stabilisers?",
        body: "Mood stabilisers are a class of medications used primarily in bipolar disorder to reduce the frequency and intensity of manic and depressive episodes. They are taken long-term as preventative treatment, though some are also used during acute episodes. The goal is mood stability — preventing the oscillation between extreme highs and lows.",
      },
      {
        heading: "Main mood stabilisers",
        body: "The major agents used as mood stabilisers each have different mechanisms and monitoring requirements.",
        bullets: [
          "Lithium — the gold standard mood stabiliser; highly effective but requires regular blood level monitoring due to its narrow therapeutic window; also reduces suicide risk",
          "Valproate (Depakote) — effective for mania; significant teratogenic risk, should not be used in women of childbearing age without rigorous precautions",
          "Lamotrigine (Lamictal) — particularly effective for bipolar depression and maintenance; requires slow titration to avoid Stevens-Johnson syndrome",
          "Carbamazepine — used for mania; multiple drug interactions; less commonly used now",
          "Quetiapine (Seroquel) — an atypical antipsychotic with significant mood-stabilising properties used in bipolar",
        ],
      },
      {
        heading: "Monitoring requirements",
        body: "Mood stabilisers, particularly lithium and valproate, require regular blood tests to check drug levels, kidney and thyroid function (lithium), and liver function (valproate). Never stop taking mood stabilisers abruptly — this can trigger severe rebound episodes.",
      },
    ],
  },
  {
    id: "anxiolytics",
    title: "Anxiolytics & Sleeping Tablets",
    category: "Psychiatric Medication",
    summary: "Medications prescribed to reduce anxiety or aid sleep, including benzodiazepines and non-benzodiazepine alternatives.",
    content: [
      {
        heading: "What are anxiolytics?",
        body: "Anxiolytics are medications prescribed to reduce anxiety, panic and agitation. Sleeping tablets (hypnotics) are a related category targeting insomnia. The most commonly prescribed are benzodiazepines, though alternatives are increasingly preferred due to concerns about dependence.",
      },
      {
        heading: "Benzodiazepines",
        body: "Benzodiazepines enhance GABA-A receptor activity, producing sedation, muscle relaxation and anxiolytic effects.",
        bullets: [
          "Diazepam (Valium) — long-acting; useful for alcohol withdrawal and severe anxiety",
          "Lorazepam (Ativan) — medium-acting; commonly used for acute agitation",
          "Clonazepam (Klonopin) — long-acting; used for panic disorder and seizures",
          "Alprazolam (Xanax) — short-acting; not recommended long-term due to dependence risk",
        ],
      },
      {
        heading: "Non-benzodiazepine options",
        body: "Several alternatives carry lower dependence risk.",
        bullets: [
          "Buspirone — 5-HT1A partial agonist; non-sedating; takes 2–4 weeks to work; no dependence",
          "Hydroxyzine (Vistaril/Atarax) — antihistamine with anxiolytic properties; safe short-term",
          "Pregabalin (Lyrica) — effective for GAD; some dependence potential",
          "Z-drugs (Zopiclone, Zolpidem) — for insomnia; shorter-term than benzodiazepines but similar risks",
          "Melatonin — for circadian rhythm disruption and insomnia in specific populations",
        ],
      },
      {
        heading: "Important notes on benzodiazepines",
        body: "Benzodiazepines should typically only be prescribed for short periods (2–4 weeks maximum). Long-term use leads to tolerance and physical dependence. Withdrawal must always be supervised and gradual — abrupt cessation can cause seizures. If you have been on benzodiazepines long-term, speak to your prescriber about a structured tapering plan.",
      },
    ],
  },
  {
    id: "adhd-meds",
    title: "ADHD Medications",
    category: "Psychiatric Medication",
    badge: "ADHD",
    summary: "Stimulant and non-stimulant medications prescribed for attention deficit hyperactivity disorder to improve focus, impulse control and executive function.",
    content: [
      {
        heading: "Stimulant medications",
        body: "Stimulants are the first-line pharmacological treatment for ADHD. They work primarily by increasing dopamine and norepinephrine availability in the prefrontal cortex, improving attention, impulse control and executive function.",
        bullets: [
          "Methylphenidate (Ritalin, Concerta, Medikinet) — most commonly prescribed in the UK; immediate and extended-release formulations available",
          "Dexamfetamine / Mixed amphetamine salts (Adderall, Vyvanse) — more commonly used in the US but available in the UK for treatment-resistant cases",
          "Lisdexamfetamine (Vyvanse / Elvanse) — a prodrug that converts to dexamphetamine; longer duration, lower abuse potential",
        ],
      },
      {
        heading: "Non-stimulant medications",
        body: "Non-stimulants are used when stimulants are ineffective, not tolerated, or contraindicated.",
        bullets: [
          "Atomoxetine (Strattera) — selective norepinephrine reuptake inhibitor; takes 4–8 weeks for full effect; suitable for comorbid anxiety",
          "Guanfacine (Intuniv) — alpha-2 agonist; reduces hyperactivity and impulsivity; also used for tics",
          "Clonidine — similar to guanfacine; older agent; used for hyperactivity and sleep in ADHD",
          "Bupropion (Wellbutrin) — sometimes used off-label, particularly if comorbid depression exists",
        ],
      },
      {
        heading: "What to expect",
        body: "Stimulant effects are typically immediate — most people notice a difference within the first dose. Finding the right medication and dose often requires a period of titration (gradual dose adjustment) monitored by a psychiatrist or specialist. Common side effects include appetite suppression, disrupted sleep, increased heart rate and anxiety — most can be managed by adjusting timing, dose or formulation.",
      },
    ],
  },
  {
    id: "beta-blockers",
    title: "Beta-Blockers for Anxiety",
    category: "Psychiatric Medication",
    summary: "Propranolol and other beta-blockers are sometimes used to manage the physical symptoms of anxiety and performance anxiety.",
    content: [
      {
        heading: "What are beta-blockers?",
        body: "Beta-blockers are medications that block the effects of adrenaline (epinephrine) on beta-adrenergic receptors. They are primarily cardiac medications, but are also prescribed to manage the physical symptoms of anxiety — such as rapid heartbeat, trembling, sweating, and shaking — particularly in situational or performance-related anxiety.",
      },
      {
        heading: "Common uses in mental health",
        body: "Beta-blockers do not reduce psychological anxiety but can significantly reduce its physical manifestations.",
        bullets: [
          "Performance anxiety (public speaking, exams, auditions)",
          "Social anxiety disorder (adjunctive)",
          "Physical symptoms of panic disorder",
          "Akathisia caused by antipsychotics",
          "Lithium-induced tremor",
        ],
      },
      {
        heading: "Commonly used agents",
        body: "Propranolol (Inderal) is the most commonly used beta-blocker for anxiety-related purposes, typically taken as needed 30–60 minutes before a triggering situation. It is generally not used as a regular daily treatment for anxiety disorders, where SSRIs or SNRIs are preferred.",
      },
    ],
  },
  {
    id: "ecotherapy",
    title: "Ecotherapy & Nature-Based Interventions",
    category: "Other Treatments",
    summary: "Therapeutic activities in natural environments, including conservation projects, green exercise, and horticultural therapy.",
    content: [
      {
        heading: "What is ecotherapy?",
        body: "Ecotherapy is a broad term for structured therapeutic activities that take place in natural environments. It is based on evidence that time in nature reduces stress, anxiety and depression — and that combining therapeutic work with natural settings can enhance the benefit of both. Ecotherapy is not one single therapy but includes a range of structured programmes.",
      },
      {
        heading: "Types of ecotherapy",
        body: "Ecotherapy encompasses a diverse range of approaches.",
        bullets: [
          "Green exercise — structured physical activity outdoors (walking, cycling, sport)",
          "Conservation volunteering — ecological restoration projects with therapeutic framing",
          "Horticultural therapy — gardening and growing as a therapeutic medium",
          "Wilderness therapy — structured programmes in wild or rural settings",
          "Animal-assisted therapy — interaction with animals in therapeutic contexts",
          "Blue-space therapy — therapeutic use of water environments (sea, rivers, lakes)",
        ],
      },
      {
        heading: "Evidence and benefits",
        body: "Evidence supports the benefits of ecotherapy for depression, anxiety, and stress — particularly for people who have not found traditional 'office-based' therapy accessible or engaging. Ecotherapy can also address social isolation, build confidence and provide purpose. It is increasingly offered by NHS social prescribing programmes and community voluntary sector organisations.",
      },
    ],
  },
  {
    id: "arts-therapy",
    title: "Arts, Music & Movement Therapies",
    category: "Other Treatments",
    summary: "Creative therapies — including art therapy, music therapy and dance movement psychotherapy — that use creative expression as a therapeutic medium.",
    content: [
      {
        heading: "What are creative arts therapies?",
        body: "Creative arts therapies use artistic or creative modalities as the primary vehicle for therapeutic work. They are particularly valuable for people who find verbal expression difficult — including those with trauma, autism, or communication difficulties — but are beneficial across a wide range of presentations. Therapists are trained mental health professionals with additional specialist qualifications.",
      },
      {
        heading: "Main creative therapy modalities",
        body: "Each modality uses a different creative medium to access and process emotional experience.",
        bullets: [
          "Art therapy — using visual art-making (drawing, painting, sculpture) to explore and express feelings",
          "Music therapy — using musical creation, improvisation and listening as a therapeutic medium",
          "Dance Movement Psychotherapy (DMP) — using body movement and dance to explore emotional and psychological experience",
          "Dramatherapy — using drama, role-play and storytelling for therapeutic purposes",
          "Bibliotherapy — using literature and written text as a therapeutic tool",
        ],
      },
      {
        heading: "Who can benefit?",
        body: "Creative therapies are used with children and adults across a wide range of conditions, including trauma, autism, learning disabilities, dementia, personality disorders, depression, and psychosis. They are often offered in NHS, community and inpatient mental health services, schools, hospices and care settings.",
      },
    ],
  },
  {
    id: "social-prescribing",
    title: "Social Prescribing & Community Support",
    category: "Lifestyle & Support",
    summary: "A non-clinical approach that connects people to community-based activities, groups and services to address social determinants of mental health.",
    content: [
      {
        heading: "What is social prescribing?",
        body: "Social prescribing enables GPs and health professionals to refer people to a range of local, non-clinical services and community activities. It recognises that health is determined not just by medical factors but by social, economic and environmental ones too — including loneliness, lack of purpose, financial stress, and poor housing. A 'link worker' or social prescribing coordinator connects you to appropriate community resources.",
      },
      {
        heading: "What can social prescribing include?",
        body: "Social prescribing is flexible and community-dependent but typically includes access to.",
        bullets: [
          "Voluntary and community sector organisations",
          "Befriending and peer support schemes",
          "Physical activity and sports groups",
          "Arts and creative activities",
          "Debt, housing and employment advice",
          "Gardening and nature-based activities",
          "Cooking, food-growing and nutrition programmes",
          "Heritage and culture activities",
        ],
      },
      {
        heading: "Why is it important?",
        body: "Social prescribing addresses a critical gap in mental health care — the reality that many factors affecting mental health lie beyond the clinic. It is now an NHS England commitment embedded in the Long Term Plan, with social prescribing link workers deployed in all primary care networks. For many people, social prescribing enables connection, purpose and activity that no medication or therapy alone can provide.",
      },
    ],
  },
  {
    id: "self-help",
    title: "Self-Help, Peer Support & Digital Tools",
    category: "Lifestyle & Support",
    summary: "Evidence-informed self-directed resources, peer support networks, apps, and digital mental health tools for self-management and recovery.",
    content: [
      {
        heading: "Self-help resources",
        body: "Self-help is a recognised and evidence-based component of mental health care. NICE recommends guided self-help as a first step ('low-intensity intervention') for mild-to-moderate depression and anxiety. Resources include Reading Well books (available through public libraries), structured CBT workbooks, and online psychoeducation programmes.",
      },
      {
        heading: "Peer support",
        body: "Peer support involves people with lived experience of mental health problems providing support to others. Evidence shows that peer support improves hope, self-efficacy, engagement with services and recovery outcomes. Peer support is available through.",
        bullets: [
          "NHS peer support workers in mental health teams",
          "Mind local services and Rethink Mental Illness",
          "Online communities and forums (e.g. Elefriends, Nightline, Big White Wall equivalent platforms)",
          "Hearing Voices Network for people with psychosis",
          "AA, NA, SMART Recovery for substance misuse",
          "Samaritans and Shout for crisis support",
        ],
      },
      {
        heading: "Digital mental health tools",
        body: "Apps and digital tools are increasingly recommended as adjuncts to care, not replacements for it.",
        bullets: [
          "Daylio / Bearable — mood tracking and journalling",
          "Headspace / Calm — mindfulness and meditation",
          "Woebot / Wysa — AI-assisted CBT chatbots",
          "NHS Apps Library — NICE-approved apps by condition",
          "Silvercloud / Ieso Digital Health — NHS-approved online CBT programmes",
          "PTSD Coach (US VA) — evidence-based PTSD self-management",
        ],
      },
    ],
  },
];

const CATEGORIES = ["All", "Talking Therapies", "Psychiatric Medication", "Other Treatments", "Lifestyle & Support"] as const;

const CATEGORY_STYLES: Record<string, { border: string; badge: string; dot: string }> = {
  "Talking Therapies": { border: "border-blue-500/30", badge: "bg-blue-500/10 text-blue-400 border-blue-500/20", dot: "bg-blue-500" },
  "Psychiatric Medication": { border: "border-amber-500/30", badge: "bg-amber-500/10 text-amber-400 border-amber-500/20", dot: "bg-amber-500" },
  "Other Treatments": { border: "border-emerald-500/30", badge: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20", dot: "bg-emerald-500" },
  "Lifestyle & Support": { border: "border-cyan-500/30", badge: "bg-cyan-500/10 text-cyan-400 border-cyan-500/20", dot: "bg-cyan-500" },
};

function getCategoryStyle(cat: string) {
  return CATEGORY_STYLES[cat] ?? { border: "border-blue-900/40", badge: "bg-white/5 text-zinc-400 border-white/10", dot: "bg-zinc-600" };
}

export default function TherapiesAndMeds() {
  const [openId, setOpenId] = useState<string | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [search, setSearch] = useState("");
  const [openSections, setOpenSections] = useState<Record<string, Record<string, boolean>>>({});

  const filtered = ACCORDIONS.filter((a) => {
    const matchCat = activeCategory === "All" || a.category === activeCategory;
    const matchSearch = a.title.toLowerCase().includes(search.toLowerCase()) ||
      a.summary.toLowerCase().includes(search.toLowerCase()) ||
      a.category.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  const toggleAccordion = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  const toggleSection = (accordionId: string, headingIdx: number) => {
    setOpenSections((prev) => ({
      ...prev,
      [accordionId]: {
        ...(prev[accordionId] || {}),
        [headingIdx]: !(prev[accordionId]?.[headingIdx] ?? true),
      },
    }));
  };

  const isSectionOpen = (accordionId: string, headingIdx: number) => {
    return prev => (prev[accordionId]?.[headingIdx] ?? true);
  };
  void isSectionOpen;

  const counts = {
    "Talking Therapies": ACCORDIONS.filter(a => a.category === "Talking Therapies").length,
    "Psychiatric Medication": ACCORDIONS.filter(a => a.category === "Psychiatric Medication").length,
    "Other Treatments": ACCORDIONS.filter(a => a.category === "Other Treatments").length,
    "Lifestyle & Support": ACCORDIONS.filter(a => a.category === "Lifestyle & Support").length,
  };

  return (
    <div className="min-h-screen bg-[#020b18] text-white">

      {/* TOP HEADER */}
      <div className="sticky top-0 z-20 bg-[#020b18]/95 border-b border-blue-900/40 px-6 py-4">
        <div className="flex items-center justify-between mb-3">
          <div>
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 rounded-full bg-blue-400 animate-pulse" />
              <span className="text-xs font-mono tracking-widest text-blue-400 uppercase">Clinical Treatment Reference</span>
            </div>
            <h1 className="text-2xl font-bold mt-1 tracking-tight">Therapies & Medications</h1>
            <p className="text-xs text-zinc-500 mt-1 max-w-xl">
              A comprehensive reference for evidence-based talking therapies, psychiatric medications and complementary treatments — sourced from clinical guidelines including NICE and Mind UK.
            </p>
          </div>
          <div className="text-right shrink-0 ml-4">
            <div className="text-xs font-mono text-zinc-600">TOTAL ENTRIES</div>
            <div className="text-3xl font-bold font-mono text-blue-400">{ACCORDIONS.length}</div>
          </div>
        </div>

        {/* SEARCH */}
        <div className="relative mb-3">
          <input
            placeholder="Search therapies, medications, or categories..."
            value={search}
            onChange={(e) => { setSearch(e.target.value); setOpenId(null); }}
            className="w-full bg-[#030d1e] border border-blue-900/60 rounded px-4 py-2.5 text-sm text-white placeholder-zinc-600 font-mono focus:outline-none focus:border-blue-500/60 transition-colors"
          />
          <div className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-zinc-700 font-mono">
            {filtered.length} of {ACCORDIONS.length}
          </div>
        </div>

        {/* CATEGORY FILTER */}
        <div className="flex gap-2 flex-wrap">
          {CATEGORIES.map((cat) => {
            const style = getCategoryStyle(cat);
            const count = cat === "All" ? ACCORDIONS.length : counts[cat as keyof typeof counts];
            return (
              <button
                key={cat}
                onClick={() => { setActiveCategory(cat); setOpenId(null); }}
                className={`flex items-center gap-1.5 text-xs px-3 py-1.5 rounded font-mono transition-all border ${
                  activeCategory === cat
                    ? cat === "All"
                      ? "bg-blue-600 text-white border-blue-500"
                      : `${style.badge} ${style.border}`
                    : "bg-white/5 text-zinc-500 border-white/10 hover:border-blue-500/30 hover:text-zinc-300"
                }`}
              >
                {cat !== "All" && (
                  <span className={`w-1.5 h-1.5 rounded-full ${activeCategory === cat ? style.dot : "bg-zinc-600"}`} />
                )}
                {cat} <span className="opacity-60">({count})</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* STATS BAR */}
      <div className="px-6 py-2 bg-[#030d1e] border-b border-blue-900/30">
        <div className="flex gap-6 text-xs font-mono text-zinc-600 flex-wrap">
          {Object.entries(counts).map(([cat, count]) => {
            const style = getCategoryStyle(cat);
            return (
              <span key={cat} className="flex items-center gap-1.5">
                <span className={`w-1.5 h-1.5 rounded-full ${style.dot}`} />
                {cat.toUpperCase()}: <span className="text-zinc-400">{count}</span>
              </span>
            );
          })}
        </div>
      </div>

      {/* ACCORDION LIST */}
      <div className="px-6 py-5 space-y-2 max-w-5xl">
        {filtered.length === 0 && (
          <div className="text-center py-20 text-zinc-600 font-mono">
            <div className="text-4xl mb-3">∅</div>
            <div>NO ENTRIES MATCH QUERY</div>
          </div>
        )}

        {filtered.map((item, idx) => {
          const isOpen = openId === item.id;
          const style = getCategoryStyle(item.category);

          return (
            <div
              key={item.id}
              className={`border rounded overflow-hidden transition-all duration-200 ${
                isOpen
                  ? `${style.border} shadow-[0_0_20px_rgba(59,130,246,0.06)]`
                  : "border-blue-900/35 hover:border-blue-800/60"
              } bg-[#030d1e]`}
            >
              {/* ACCORDION TRIGGER */}
              <button
                onClick={() => toggleAccordion(item.id)}
                className={`w-full flex items-start gap-4 px-5 py-4 text-left transition-colors ${
                  isOpen ? "bg-[#061528]" : "hover:bg-[#051020]"
                }`}
              >
                <div className={`mt-0.5 shrink-0 w-6 h-6 rounded flex items-center justify-center border font-mono text-xs transition-all ${
                  isOpen ? `${style.badge} ${style.border}` : "border-blue-900/60 text-blue-700"
                }`}>
                  {isOpen ? "−" : "+"}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <span className={`text-base font-semibold ${isOpen ? "text-white" : "text-zinc-200"}`}>
                      {item.title}
                    </span>
                    <span className={`text-[10px] px-2 py-0.5 rounded border font-mono ${style.badge} ${style.border}`}>
                      {item.category}
                    </span>
                    {item.badge && (
                      <span className="text-[10px] px-2 py-0.5 rounded bg-white/5 border border-white/10 text-zinc-400 font-mono">
                        {item.badge}
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-zinc-500 leading-relaxed pr-4">{item.summary}</p>
                </div>

                <div className="text-xs font-mono text-zinc-700 shrink-0 mt-1">
                  {String(idx + 1).padStart(2, "0")}
                </div>
              </button>

              {/* ACCORDION CONTENT */}
              {isOpen && (
                <div className="border-t border-blue-900/40">
                  <div className="h-px bg-gradient-to-r from-transparent via-blue-500/20 to-transparent" />
                  <div className="px-5 py-5 space-y-1">
                    {item.content.map((section, sIdx) => {
                      const sectionKey = `${item.id}-${sIdx}`;
                      const subOpen = openSections[item.id]?.[sIdx] ?? true;

                      return (
                        <div
                          key={sectionKey}
                          className="border border-blue-900/25 rounded overflow-hidden"
                        >
                          <button
                            onClick={() => toggleSection(item.id, sIdx)}
                            className={`w-full flex items-center justify-between px-4 py-3 text-left transition-colors ${
                              subOpen ? "bg-[#061020]" : "hover:bg-white/5"
                            }`}
                          >
                            <div className="flex items-center gap-3">
                              <span className={`text-[10px] font-mono w-5 h-5 rounded flex items-center justify-center border shrink-0 ${
                                subOpen ? "border-blue-500/30 text-blue-400" : "border-white/10 text-zinc-600"
                              }`}>
                                {subOpen ? "−" : "+"}
                              </span>
                              <span className={`text-sm font-semibold ${subOpen ? "text-white" : "text-zinc-400"}`}>
                                {section.heading}
                              </span>
                            </div>
                          </button>

                          {subOpen && (
                            <div className="px-4 pb-4 pt-1 bg-[#020b18]">
                              <p className="text-sm text-zinc-300 leading-7 mb-3">{section.body}</p>
                              {section.bullets && (
                                <ul className="space-y-1.5">
                                  {section.bullets.map((bullet, bIdx) => (
                                    <li key={bIdx} className="flex items-start gap-2.5 text-sm text-zinc-400 leading-relaxed">
                                      <span className={`mt-1.5 w-1.5 h-1.5 rounded-full shrink-0 ${style.dot}`} />
                                      <span>{bullet}</span>
                                    </li>
                                  ))}
                                </ul>
                              )}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>

                  {/* FOOTER BAR */}
                  <div className="px-5 py-3 border-t border-blue-900/30 bg-[#020b18] flex items-center justify-between">
                    <div className="text-[10px] font-mono text-zinc-700">
                      SOURCE: MIND UK / NICE GUIDELINES / CLINICAL REFERENCE
                    </div>
                    <div className={`text-[10px] font-mono px-2 py-0.5 rounded border ${style.badge} ${style.border}`}>
                      {item.category.toUpperCase()}
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
