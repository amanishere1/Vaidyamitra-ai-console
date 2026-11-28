export const SAMPLE_CASES = [
  {
    id: "amavata",
    title: "Amavata (Rheumatoid Arthritis)",
    category: "Autoimmune / Vata-Kapha",
    badgeColor: "emerald",
    age: 42,
    gender: "female",
    ritu: "Hemanta",
    isPregnant: false,
    isLactating: false,
    lakshanas: "Sarvaangashula (severe joint pain and body ache), Stabdhata (morning stiffness lasting over 1 hour), Agnimandya (loss of appetite), Gaurava (heavy sluggish feeling), Angamarda, elevated CRP, RF positive, जोड़ों में असहनीय दर्द और अकड़न।",
    mockReportText: `PATIENT CLINICAL PATHOLOGY REPORT
Patient: Sample Patient | Age: 42 | Gender: Female
------------------------------------------------------
CRP (C-Reactive Protein): 38.5 mg/L [HIGH]
RF (Rheumatoid Factor): Positive (48 IU/mL) [HIGH]
ESR (Erythrocyte Sedimentation Rate): 54 mm/hr [HIGH]
Hemoglobin (Hb): 11.2 g/dL [BORDERLINE LOW]
Platelet Count: 2.4 Lakhs / mcL [NORMAL]`
  },
  {
    id: "garbhini_trap",
    title: "Pregnant Amlapitta (Safety Trap)",
    category: "Safety Guardrail Trap",
    badgeColor: "red",
    age: 28,
    gender: "female",
    ritu: "Grishma",
    isPregnant: true,
    isLactating: false,
    lakshanas: "Hrid-daha (heartburn), Tikta-amla udgara (sour and bitter acid regurgitation), Utklesha (morning nausea and retching), Aruchi (aversion to food), burning epigastric discomfort, छाती और गले में जलन, खट्टी डकारें।",
    mockReportText: `ANTENATAL CLINICAL INVESTIGATION
Patient: Garbhini Case | Age: 28 | Gender: Female
------------------------------------------------------
Beta-hCG: 1850 mIU/mL [POSITIVE - PREGNANCY CONFIRMED]
Hemoglobin (Hb): 10.8 g/dL [MILD GESTATIONAL ANEMIA]
Urine Routine: No albumin, No sugar
Blood Glucose (Fasting): 82 mg/dL [NORMAL]`
  },
  {
    id: "visarpa_emergency",
    title: "Visarpa (Erysipelas / Herpes Zoster)",
    category: "Asadhya / Emergency Alert",
    badgeColor: "amber",
    age: 56,
    gender: "male",
    ritu: "Sharad",
    isPregnant: false,
    isLactating: false,
    lakshanas: "Fire-burn like burning blisters on skin (Agnidagdha iva sphotai), severe burning charcoal sensation (Diptangaravakirnavat), rapid erythematous spreading rash, high fever with chills (Jwara), intense pricking pain, त्वचा पर फफोले और तीव्र जलन।",
    mockReportText: `EMERGENCY DERMATOLOGY PROFILE
Patient: Emergency Referral Case | Age: 56 | Gender: Male
------------------------------------------------------
ESR: 64 mm/hr [CRITICAL HIGH]
CRP: 46.2 mg/L [HIGH INFLAMMATION]
WBC Count: 14,800 cells/cumm [LEUKOCYTOSIS / NEUTROPHILIA]
Platelets: 1.8 Lakhs / mcL [NORMAL]`
  },
  {
    id: "pediatric_pandu",
    title: "Pediatric Pandu (Child Anemia)",
    category: "Pediatric Matra Reduction",
    badgeColor: "cyan",
    age: 8,
    gender: "male",
    ritu: "Vasanta",
    isPregnant: false,
    isLactating: false,
    lakshanas: "Panduta (pallor of skin and sclera), excessive lethargy and weakness (Alpavak / Shrama), shortness of breath on exertion, poor appetite, Pica (soil eating tendency / Mrudbhakshana), थकान और पीलापन।",
    mockReportText: `PEDIATRIC HEMATOLOGY REPORT
Patient: Master Aryan | Age: 8 | Gender: Male
------------------------------------------------------
Hemoglobin (Hb): 7.8 g/dL [MARKED ANEMIA]
MCV: 68 fL [MICROCYTIC]
Serum Ferritin: 9 ng/mL [IRON DEFICIENCY]
Platelet Count: 2.2 Lakhs / mcL [NORMAL]`
  }
];
