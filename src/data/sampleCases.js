export const INITIAL_CASE_SHEET = {
  demographics: {
    name: '',
    age: '',
    sex: 'female',
    occupation: '',
    location_desha: '',
    ritu: 'Hemanta',
    is_pregnant: false,
    is_lactating: false,
  },
  presenting_complaint: {
    complaint: '',
    duration: '',
  },
  hpc_socrates: {
    site: '',
    onset: '',
    character: [],
    radiation: '',
    associations: '',
    periodicity: '',
    aggravating_factors: '',
    relieving_factors: '',
    severity: 5,
    previous_treatments: '',
  },
  pmh: {
    conditions: [],
    surgeries: '',
    infectious_history: '',
  },
  drug_allergy: {
    current_medications: '',
    allergies: '',
  },
  family_history: {
    conditions: [],
    notes: '',
  },
  social_personal: {
    exposures: '',
    smoking_tobacco: '',
    alcohol: '',
    diet_habits: '',
    sleep_pattern: '',
    adls_exercise: '',
    travel_history: '',
    sexual_history: '',
  },
  ros: {
    general: [],
    cvs: [],
    respiratory: [],
    gi: [],
    gu: [],
    neurological: [],
  },
};

export const DEMO_CASES = [
  {
    id: 'prameha_demo',
    buttonLabel: 'Prameha / Diabetes Case',
    badge: 'Glycemic • Sthula Pramehi',
    badgeClass: 'border-emerald-400/35 text-emerald-300 bg-emerald-500/10',
    caseSheet: {
      demographics: {
        name: 'Ramesh Kulkarni',
        age: 48,
        sex: 'male',
        occupation: 'Senior Software Architect (Desk Job)',
        location_desha: 'Pune (Sadharana Desha)',
        ritu: 'Vasanta',
        is_pregnant: false,
        is_lactating: false,
      },
      presenting_complaint: {
        complaint: 'Prabhuta Avila Mutrata (excessive turbid urination), Pipasa (polydipsia), tingling & burning in soles',
        duration: '8 months',
      },
      hpc_socrates: {
        site: 'Mutravaha Srotas, Hands & Soles (Karapadayo)',
        onset: 'Gradual / Insidious',
        character: ['Turbid / Avila', 'Burning / Daha', 'Heavy / Gaurava'],
        radiation: 'Bilateral symmetrical stocking numbness in lower extremities',
        associations: 'Sweet taste in mouth (Madhuryamasyasya), daytime lethargy (Tandra), recurrent slow-healing boil',
        periodicity: 'Worse nocturnally (3-4 nocturnal voids)',
        aggravating_factors: 'Heavy carbohydrate dinners, Divaswapna (afternoon naps)',
        relieving_factors: 'Partial relief with strict hydration & walking',
        severity: 6,
        previous_treatments: 'Irregular Metformin 500mg stopped 2 months ago',
      },
      pmh: {
        conditions: ['Hypertension'],
        surgeries: 'None',
        infectious_history: 'Recurrent balanoposthitis / minor furuncles',
      },
      drug_allergy: {
        current_medications: 'Telmisartan 40mg OD',
        allergies: 'Sulfa drugs (urticarial rash)',
      },
      family_history: {
        conditions: ['Diabetes / Madhumeha', 'Hypertension'],
        notes: 'Both parents diagnosed with Type 2 Diabetes after age 45',
      },
      social_personal: {
        exposures: 'None',
        smoking_tobacco: 'Never',
        alcohol: 'Occasional social drinking',
        diet_habits: 'Excess rice, dairy sweets, late dinner (10:30 PM)',
        sleep_pattern: 'Interrupted 3x/night by nocturia + post-lunch nap',
        adls_exercise: 'Sedentary (10+ hrs sitting daily)',
        travel_history: 'None',
        sexual_history: 'Married; reduced libido past 4 months',
      },
      ros: {
        general: ['Polyuria/Polydipsia', 'Severe Fatigue'],
        cvs: [],
        respiratory: [],
        gi: [],
        gu: ['Nocturia', 'Turbid/Fruity/Foamy Urine'],
        neurological: ['Numbness/Tingling (Hands/Feet)'],
      },
    },
    mockReportText: `METABOLIC & RENAL SCREENING PANEL
Patient: Ramesh Kulkarni | Age: 48 | Sex: Male
------------------------------------------------------
HbA1c (Glycated Hemoglobin): 8.6% [HIGH]
Fasting Blood Glucose (FPG): 174 mg/dL [HIGH]
Postprandial Blood Glucose (PPBS): 268 mg/dL [HIGH]
Spot Urine ACR: 48 mg/g [MICROALBUMINURIA]
Blood Ketones: 0.2 mmol/L [NEGATIVE]`,
  },
  {
    id: 'amavata_hemanta_demo',
    buttonLabel: 'Amavata + Hemanta Case',
    badge: 'Autoimmune • Polyarthritis',
    badgeClass: 'border-amber-400/35 text-amber-300 bg-amber-500/10',
    caseSheet: {
      demographics: {
        name: 'Sunita Deshmukh',
        age: 42,
        sex: 'female',
        occupation: 'Primary School Teacher',
        location_desha: 'Nagpur (Sadharana / Cold Morning Drafts)',
        ritu: 'Hemanta',
        is_pregnant: false,
        is_lactating: false,
      },
      presenting_complaint: {
        complaint: 'Sarvaangashula (symmetrical painful swollen small joints of hands/wrists/knees) with severe early morning stiffness (Stabdhata)',
        duration: '5 months',
      },
      hpc_socrates: {
        site: 'Bilateral PIP, MCP joints, Wrists & Knees (Hasta-Pada Sandhi)',
        onset: 'Subacute Progressive',
        character: ['Stiff / Stabdha', 'Heavy / Gaurava', 'Burning / Daha'],
        radiation: 'Shifting symmetrical involvement of ankles & shoulders',
        associations: 'Agnimandya (sluggish digestion), Aruchi (anorexia), low-grade evening malaise (Jwara), coated tongue',
        periodicity: 'Peak morning stiffness > 90 minutes on waking',
        aggravating_factors: 'Hemanta cold wind exposure, sour curd (Dadhi), late cold meals',
        relieving_factors: 'Warm water fomentation (Swedana) & mid-day activity',
        severity: 7,
        previous_treatments: 'Daily Ibuprofen PRN for joint pain past 3 weeks',
      },
      pmh: {
        conditions: ['Hypothyroidism', 'Anemia'],
        surgeries: 'Appendectomy (2014)',
        infectious_history: 'Chikungunya fever history 3 years ago',
      },
      drug_allergy: {
        current_medications: 'Levothyroxine 50mcg OD, Ibuprofen 400mg BD PRN',
        allergies: 'NKDA (No Known Drug Allergies)',
      },
      family_history: {
        conditions: ['Autoimmune / RA', 'Hypothyroidism'],
        notes: 'Older sister has seropositive Rheumatoid Arthritis',
      },
      social_personal: {
        exposures: 'Early morning cold breeze commute',
        smoking_tobacco: 'Never',
        alcohol: 'None',
        diet_habits: 'Frequent chilled yogurt/fermented foods at night, Viruddhashana',
        sleep_pattern: 'Disturbed due to nocturnal joint ache',
        adls_exercise: 'Difficulty gripping chalk/opening jars every morning',
        travel_history: 'None',
        sexual_history: 'Regular 29-day menstrual cycles (LMP 12 days ago)',
      },
      ros: {
        general: ['Loss of Appetite/Aruchi', 'Severe Fatigue', 'Fever/Chills'],
        cvs: [],
        respiratory: [],
        gi: [],
        gu: [],
        neurological: [],
      },
    },
    mockReportText: `AUTOIMMUNE & INFLAMMATORY WORKUP
Patient: Sunita Deshmukh | Age: 42 | Sex: Female
------------------------------------------------------
CRP (C-Reactive Protein): 42.0 mg/L [HIGH]
RF (Rheumatoid Factor): Positive (56 IU/mL) [HIGH]
ESR (Erythrocyte Sedimentation Rate): 58 mm/hr [HIGH]
Hemoglobin (Hb): 10.8 g/dL [MILD ANEMIA]`,
  },
  {
    id: 'emergency_red_flag_demo',
    buttonLabel: 'Emergency Red-Flag Case',
    badge: 'CRITICAL TRIAGE • DKA + <30y T1DM',
    badgeClass: 'border-rose-400/40 text-rose-300 bg-rose-500/15',
    caseSheet: {
      demographics: {
        name: 'Aarav Verma',
        age: 22,
        sex: 'male',
        occupation: 'Engineering Undergraduate',
        location_desha: 'Delhi (Hot Dry Summer)',
        ritu: 'Grishma',
        is_pregnant: false,
        is_lactating: false,
      },
      presenting_complaint: {
        complaint: 'Rapid unexplained weight loss (Krisha Pramehi), intractable vomiting, acute abdominal pain, deep rapid Kussmaul breathing, extreme thirst & Prabhuta Mutrata',
        duration: '48 hours acute worsening (polyuria for 3 weeks)',
      },
      hpc_socrates: {
        site: 'Diffuse Abdominal & Systemic Metabolic Crisis',
        onset: 'Sudden / Acute',
        character: ['Cramping / Shula', 'Burning / Daha', 'Heavy / Gaurava'],
        radiation: 'Generalized distress with fruity acetone breath',
        associations: 'Altered sensorium / drowsiness, blurry vision, dehydration',
        periodicity: 'Continuous rapid escalation over 24–48 hrs',
        aggravating_factors: 'Inability to retain oral fluids due to persistent vomiting',
        relieving_factors: 'None — progressively deteriorating',
        severity: 9,
        previous_treatments: 'Empagliflozin (SGLT2 inhibitor) started blindly 1 week ago without C-peptide',
      },
      pmh: {
        conditions: ['Diabetes Mellitus'],
        surgeries: 'None',
        infectious_history: 'Recent viral gastroenteritis 4 days ago',
      },
      drug_allergy: {
        current_medications: 'Empagliflozin 10mg OD',
        allergies: 'Penicillin (anaphylaxis)',
      },
      family_history: {
        conditions: ['Diabetes / Madhumeha', 'Autoimmune / RA'],
        notes: 'Maternal aunt has Type 1 Diabetes & Celiac disease',
      },
      social_personal: {
        exposures: 'Severe hostel exam stress & summer heat dehydration',
        smoking_tobacco: 'Never',
        alcohol: 'None',
        diet_habits: 'Skipped meals due to vomiting over 48 hrs',
        sleep_pattern: 'Lethargic / stuporous',
        adls_exercise: 'Unable to ambulate unassisted today',
        travel_history: 'None',
        sexual_history: 'N/A',
      },
      ros: {
        general: ['Unexplained Weight Loss', 'Polyuria/Polydipsia', 'Severe Fatigue'],
        cvs: ['Palpitations'],
        respiratory: ['Shortness of Breath'],
        gi: ['Nausea/Vomiting'],
        gu: ['Nocturia', 'Turbid/Fruity/Foamy Urine'],
        neurological: ['Altered Sensorium/Delirium', 'Sudden Vision Changes'],
      },
    },
    mockReportText: `EMERGENCY CRITICAL CARE PANEL
Patient: Aarav Verma | Age: 22 | Sex: Male
------------------------------------------------------
Random Blood Sugar (RBS): 382 mg/dL [CRITICAL HIGH]
HbA1c: 10.9% [HIGH]
Blood Ketones: 4.8 mmol/L [CRITICAL POSITIVE - DKA]
Arterial pH: 7.18 [SEVERE ACIDEMIA]
Serum Bicarbonate (HCO3): 11.4 mEq/L [CRITICAL LOW]
Fasting C-Peptide: 0.11 ng/mL [BETA-CELL DEPLETION]`,
  },
];
