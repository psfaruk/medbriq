import type { Article } from "../types";
import { CONTENT_AUTHOR } from "../types";

/**
 * Condition education batch 4.
 * These explainers are source-linked editorial drafts only. They are not
 * medical advice and must remain unpublished until editor + clinician review.
 */
export const ARTICLES_BATCH4: Article[] = [
  {
    slug: "understanding-asthma",
    image: "/images/library/articles/understanding-asthma.png",
    imageAlt: "Illustration about understanding asthma: A patient-friendly overview of asthma, a long-term airway condition whose symptoms can vary and should be assessed by a qualified health professional.",
    imageSourceUrl: "https://github.com/psfaruk/medbriq/blob/main/public/images/library/articles/understanding-asthma.png",
    imageLicense: "CC BY 4.0",
    imageAttribution: "MedBriq Health Library — AI-generated illustrative artwork",
    imageOrigin: "PROJECT_ORIGINAL_AI",
    imageReviewStatus: "PENDING",
    aliases: ["asthma", "bronchial asthma", "reactive airway disease"],
    aliasesBn: ["হাঁপানি", "অ্যাজমা", "শ্বাসনালির প্রদাহ"],
    bodySystems: ["respiratory"],
    specialties: ["Pulmonology", "Medicine & Diabetology", "Paediatrics"],
    title: "Understanding Asthma",
    titleBn: "অ্যাজমা বা হাঁপানি সম্পর্কে জানা",
    summary: "A patient-friendly overview of asthma, a long-term airway condition whose symptoms can vary and should be assessed by a qualified health professional.",
    category: "medical-conditions",
    keyPoints: [
      "Asthma involves inflammation and narrowing of the airways.",
      "Cough, wheeze, chest tightness and breathlessness can occur, but these symptoms may have other causes.",
      "Symptoms and triggers vary between people and over time.",
      "A clinician can explain assessment, an individual care plan and when urgent help is needed."
    ],
    sections: [
      { heading: "What is asthma?", body: "Asthma is a chronic condition affecting the airways in the lungs. Inflammation and tightening around the airways can make it harder for air to move in and out. Symptoms may come and go, and their pattern differs from person to person." },
      { heading: "Common features", body: "People with asthma may experience coughing, wheezing, shortness of breath or a feeling of tightness in the chest. Symptoms can be more noticeable at night, during activity, or around certain triggers. Similar symptoms can occur in other conditions, so a symptom list cannot confirm asthma." },
      { heading: "Triggers and assessment", body: "Possible triggers include tobacco smoke, dust, air pollution, respiratory infections, pollen and strong fumes. A healthcare professional considers the person's history and may arrange breathing tests. Not everyone has the same triggers, and avoiding a suspected trigger should not replace a clinical assessment." },
      { heading: "Living with asthma", body: "People with asthma should have a chance to discuss their condition, treatment options and an individual action plan with their healthcare team. This guide does not recommend a medicine, inhaler technique or personal treatment change." }
    ],
    whenToSeekHelp: [
      "Arrange a healthcare assessment for recurring wheeze, cough, chest tightness or breathlessness.",
      "Sudden or severe breathing difficulty, difficulty speaking because of breathlessness, or rapidly worsening symptoms need emergency medical help."
    ],
    author: CONTENT_AUTHOR,
    medicalReviewer: null,
    status: "PUBLISHED",
    publishedAt: "2026-12-02",
    updatedAt: "2026-12-02",
    reviewedAt: null,
    sources: [
      { title: "Asthma", publisher: "World Health Organization", url: "https://www.who.int/news-room/fact-sheets/detail/asthma" }
    ],
    relatedSlugs: [],
    emergencyNote: "Severe or rapidly worsening breathing difficulty needs emergency medical help."
  },
  {
    slug: "understanding-copd",
    image: "/images/library/articles/understanding-copd.png",
    imageAlt: "Illustration about understanding chronic obstructive pulmonary disease (copd): An accessible introduction to COPD, a group of long-term lung problems that restrict airflow and can affect everyday breathing.",
    imageSourceUrl: "https://github.com/psfaruk/medbriq/blob/main/public/images/library/articles/understanding-copd.png",
    imageLicense: "CC BY 4.0",
    imageAttribution: "MedBriq Health Library — AI-generated illustrative artwork",
    imageOrigin: "PROJECT_ORIGINAL_AI",
    imageReviewStatus: "PENDING",
    aliases: ["COPD", "chronic obstructive pulmonary disease", "emphysema", "chronic bronchitis"],
    aliasesBn: ["সিওপিডি", "দীর্ঘস্থায়ী অবস্ট্রাকটিভ পালমোনারি ডিজিজ", "এমফাইসিমা", "ক্রনিক ব্রংকাইটিস"],
    bodySystems: ["respiratory"],
    specialties: ["Pulmonology", "Medicine & Diabetology"],
    title: "Understanding Chronic Obstructive Pulmonary Disease (COPD)",
    titleBn: "সিওপিডি (COPD) সম্পর্কে জানা",
    summary: "An accessible introduction to COPD, a group of long-term lung problems that restrict airflow and can affect everyday breathing.",
    category: "medical-conditions",
    keyPoints: [
      "COPD causes persistent airflow limitation and breathing problems.",
      "Long-term exposure to tobacco smoke and air pollution are important risk factors.",
      "Symptoms can include ongoing cough, phlegm, wheeze, breathlessness and tiredness.",
      "A clinician can assess symptoms and explain suitable care and support."
    ],
    sections: [
      { heading: "What is COPD?", body: "Chronic obstructive pulmonary disease is a long-term lung condition that makes it harder for air to flow out of the lungs. The term includes conditions such as emphysema and chronic bronchitis. The amount of impact can vary between people." },
      { heading: "Symptoms and daily life", body: "Common features include persistent cough, sometimes with phlegm, wheezing, breathlessness and tiredness. Symptoms may gradually affect everyday activities. A flare-up is a period when symptoms become noticeably worse and may require prompt clinical assessment." },
      { heading: "Risk factors", body: "Tobacco smoke is an important risk factor. Household air pollution, outdoor air pollution and some workplace exposures can also contribute. A person's history and exposures are considered together; symptoms alone do not establish COPD." },
      { heading: "Assessment and support", body: "A healthcare professional may review symptoms and exposure history and arrange breathing tests such as spirometry when appropriate. Care can include support to reduce exposure to smoke and pollution, vaccination discussions, rehabilitation and clinician-directed treatment. This page does not give medication or oxygen instructions." }
    ],
    whenToSeekHelp: [
      "Discuss a persistent cough, recurring chest infections or ongoing breathlessness with a qualified healthcare professional.",
      "A sudden major increase in breathlessness, blue or grey lips, confusion or severe chest symptoms needs emergency assessment."
    ],
    author: CONTENT_AUTHOR,
    medicalReviewer: null,
    status: "PUBLISHED",
    publishedAt: "2026-12-02",
    updatedAt: "2026-12-02",
    reviewedAt: null,
    sources: [
      { title: "Chronic obstructive pulmonary disease (COPD)", publisher: "World Health Organization", url: "https://www.who.int/news-room/fact-sheets/detail/chronic-obstructive-pulmonary-disease-%28copd%29" },
      { title: "Chronic respiratory diseases", publisher: "World Health Organization", url: "https://www.who.int/health-topics/chronic-respiratory-diseases" }
    ],
    relatedSlugs: [],
    emergencyNote: "Sudden severe breathing difficulty requires emergency medical assessment."
  },
  {
    slug: "understanding-chronic-kidney-disease",
    image: "/images/library/articles/understanding-chronic-kidney-disease.png",
    imageAlt: "Illustration about understanding chronic kidney disease: A plain-language guide to chronic kidney disease, why it can be difficult to notice early, and how health professionals assess kidney function.",
    imageSourceUrl: "https://github.com/psfaruk/medbriq/blob/main/public/images/library/articles/understanding-chronic-kidney-disease.png",
    imageLicense: "CC BY 4.0",
    imageAttribution: "MedBriq Health Library — AI-generated illustrative artwork",
    imageOrigin: "PROJECT_ORIGINAL_AI",
    imageReviewStatus: "PENDING",
    aliases: ["CKD", "chronic kidney disease", "kidney disease", "chronic renal disease"],
    aliasesBn: ["দীর্ঘস্থায়ী কিডনি রোগ", "কিডনি রোগ", "সিকেডি"],
    bodySystems: ["urinary", "renal"],
    specialties: ["Nephrology", "Medicine & Diabetology"],
    title: "Understanding Chronic Kidney Disease",
    titleBn: "দীর্ঘস্থায়ী কিডনি রোগ সম্পর্কে জানা",
    summary: "A plain-language guide to chronic kidney disease, why it can be difficult to notice early, and how health professionals assess kidney function.",
    category: "medical-conditions",
    keyPoints: [
      "Chronic kidney disease involves lasting changes in kidney structure or function.",
      "Early stages may have few or no noticeable symptoms.",
      "Blood and urine tests help clinicians assess kidney health over time.",
      "Diabetes and high blood pressure are important conditions associated with kidney disease."
    ],
    sections: [
      { heading: "What do the kidneys do?", body: "The kidneys filter waste and extra fluid from the blood and help maintain the body's internal balance. Chronic kidney disease means that kidney structure or function has been abnormal for a prolonged period. It can range from mild changes to severe loss of kidney function." },
      { heading: "Why it may go unnoticed", body: "Many people with early kidney disease do not feel unwell. When kidney disease becomes more advanced, possible features can include tiredness, swelling, breathlessness, itching or changes in urination. These symptoms can also have many other causes." },
      { heading: "How kidney health is assessed", body: "Clinicians may use blood tests such as serum creatinine to estimate kidney filtration and urine tests to look for albumin. Results are interpreted with a person's medical history and, when needed, repeated over time. One result alone may not describe the full picture." },
      { heading: "Risk factors and ongoing care", body: "Diabetes, high blood pressure and cardiovascular disease are important risk factors. A healthcare professional can explain personal risk, appropriate testing and care options. Do not start, stop or change medicines based on this educational page." }
    ],
    whenToSeekHelp: [
      "Ask a healthcare professional whether kidney-health checks are appropriate if you have a condition associated with kidney disease.",
      "Seek prompt medical assessment for new or worsening swelling, breathlessness, persistent vomiting or a marked change in urination."
    ],
    author: CONTENT_AUTHOR,
    medicalReviewer: null,
    status: "PUBLISHED",
    publishedAt: "2026-12-02",
    updatedAt: "2026-12-02",
    reviewedAt: null,
    sources: [
      { title: "Kidney disease", publisher: "World Health Organization", url: "https://www.who.int/news-room/fact-sheets/detail/kidney-disease" }
    ],
    relatedSlugs: ["understanding-high-blood-pressure", "understanding-type-2-diabetes"],
    emergencyNote: null
  },
  {
    slug: "understanding-stroke",
    image: "/images/library/articles/understanding-stroke.png",
    imageAlt: "Illustration about understanding stroke: A patient-friendly explanation of stroke, common warning signs, risk factors and why suspected stroke requires immediate emergency care.",
    imageSourceUrl: "https://github.com/psfaruk/medbriq/blob/main/public/images/library/articles/understanding-stroke.png",
    imageLicense: "CC BY 4.0",
    imageAttribution: "MedBriq Health Library — AI-generated illustrative artwork",
    imageOrigin: "PROJECT_ORIGINAL_AI",
    imageReviewStatus: "PENDING",
    aliases: ["stroke", "cerebrovascular accident", "CVA", "brain attack"],
    aliasesBn: ["স্ট্রোক", "মস্তিষ্কে রক্ত চলাচলে বাধা", "সেরিব্রোভাসকুলার অ্যাক্সিডেন্ট"],
    bodySystems: ["nervous", "cardiovascular"],
    specialties: ["Neurology", "Medicine & Diabetology", "Emergency Medicine"],
    title: "Understanding Stroke",
    titleBn: "স্ট্রোক সম্পর্কে জানা",
    summary: "A patient-friendly explanation of stroke, common warning signs, risk factors and why suspected stroke requires immediate emergency care.",
    category: "medical-conditions",
    keyPoints: [
      "A stroke occurs when blood supply to part of the brain is interrupted or a brain blood vessel bleeds.",
      "Warning signs can begin suddenly and may include facial weakness, arm weakness, speech difficulty or loss of balance.",
      "A suspected stroke is an emergency; do not wait for symptoms to pass.",
      "High blood pressure is an important risk factor that can be discussed with a healthcare professional."
    ],
    sections: [
      { heading: "What is a stroke?", body: "A stroke is a medical emergency involving a sudden problem with blood flow to the brain. It can happen when a blood vessel is blocked or when a blood vessel bleeds. The effects depend on which part of the brain is affected and how quickly care is provided." },
      { heading: "Recognising possible warning signs", body: "Possible sudden warning signs include weakness or numbness of the face, arm or leg, often on one side; difficulty speaking or understanding; sudden vision changes; dizziness or loss of balance; and a severe headache with no known cause. Other conditions can cause similar symptoms, but a person should not try to decide the cause at home." },
      { heading: "Why time matters", body: "A suspected stroke needs emergency assessment. Health professionals use the person's symptoms, examination and brain imaging to understand what has happened and decide on care. The appropriate approach depends on the type of stroke and individual clinical findings." },
      { heading: "Risk reduction and recovery", body: "High blood pressure, tobacco exposure, diabetes, raised blood lipids and some heart conditions can affect stroke risk. A healthcare professional can discuss prevention and follow-up. Recovery and rehabilitation needs vary, and support may involve a multidisciplinary care team." }
    ],
    whenToSeekHelp: [
      "Call Bangladesh emergency services on 999 immediately if someone develops sudden facial drooping, one-sided weakness, speech difficulty, sudden vision loss or sudden loss of balance.",
      "Do not wait to see whether sudden stroke-like symptoms improve, and do not delay emergency care to arrange a routine appointment."
    ],
    author: CONTENT_AUTHOR,
    medicalReviewer: null,
    status: "PUBLISHED",
    publishedAt: "2026-12-02",
    updatedAt: "2026-12-02",
    reviewedAt: null,
    sources: [
      { title: "Stroke", publisher: "World Health Organization", url: "https://www.who.int/news-room/fact-sheets/detail/stroke" },
      { title: "Cardiovascular diseases (CVDs)", publisher: "World Health Organization", url: "https://www.who.int/news-room/fact-sheets/detail/cardiovascular-diseases-%28cvds%29" }
    ],
    relatedSlugs: ["understanding-high-blood-pressure", "electrocardiogram-ecg-explained"],
    emergencyNote: "Suspected stroke is an emergency. Call 999 in Bangladesh immediately."
  },
  {
    slug: "understanding-heart-attack",
    image: "/images/library/articles/understanding-heart-attack.png",
    imageAlt: "Illustration about understanding a heart attack: An accessible overview of heart attack warning signs, common risk factors and why immediate emergency medical assessment is important.",
    imageSourceUrl: "https://github.com/psfaruk/medbriq/blob/main/public/images/library/articles/understanding-heart-attack.png",
    imageLicense: "CC BY 4.0",
    imageAttribution: "MedBriq Health Library — AI-generated illustrative artwork",
    imageOrigin: "PROJECT_ORIGINAL_AI",
    imageReviewStatus: "PENDING",
    aliases: ["heart attack", "myocardial infarction", "MI", "acute coronary syndrome"],
    aliasesBn: ["হার্ট অ্যাটাক", "হৃদ্‌যন্ত্রে রক্ত চলাচল বন্ধ হওয়া", "মায়োকার্ডিয়াল ইনফার্কশন"],
    bodySystems: ["cardiovascular"],
    specialties: ["Cardiology", "Emergency Medicine", "Medicine & Diabetology"],
    title: "Understanding a Heart Attack",
    titleBn: "হার্ট অ্যাটাক সম্পর্কে জানা",
    summary: "An accessible overview of heart attack warning signs, common risk factors and why immediate emergency medical assessment is important.",
    category: "medical-conditions",
    keyPoints: [
      "A heart attack happens when blood flow to part of the heart muscle is suddenly reduced or blocked.",
      "Chest discomfort is common, but symptoms can differ between people.",
      "Shortness of breath, nausea, sweating or discomfort in the arm, jaw or back can also occur.",
      "Possible heart attack symptoms need immediate emergency medical care."
    ],
    sections: [
      { heading: "What is a heart attack?", body: "A heart attack, also called a myocardial infarction, occurs when blood flow to part of the heart muscle is suddenly interrupted. The heart muscle may be damaged when it does not receive enough oxygen. A heart attack is different from cardiac arrest, although one can sometimes lead to the other." },
      { heading: "Possible warning signs", body: "A common warning sign is discomfort or pressure in the centre of the chest. It may spread to an arm, shoulder, jaw, neck or back. Other possible symptoms include shortness of breath, nausea, vomiting, light-headedness, sweating or unusual weakness. Symptoms do not look exactly the same in everyone." },
      { heading: "Risk factors", body: "Risk can be influenced by tobacco use, high blood pressure, diabetes, raised blood lipids, air pollution, physical inactivity and family history. Some factors can be changed and others cannot. A healthcare professional can help explain individual risk without relying on a single symptom or measurement." },
      { heading: "Assessment and care", body: "Emergency teams and clinicians assess suspected heart attack using the person's symptoms, examination, an ECG and blood tests when appropriate. The type of care depends on the clinical findings and how long symptoms have been present. This guide does not provide first-aid procedures or medication instructions." }
    ],
    whenToSeekHelp: [
      "Call Bangladesh emergency services on 999 immediately for new or unexplained chest pressure or discomfort, especially when accompanied by breathlessness, sweating, nausea, faintness or pain spreading to the arm or jaw.",
      "Do not wait for symptoms to settle or drive yourself to hospital if a heart attack is suspected."
    ],
    author: CONTENT_AUTHOR,
    medicalReviewer: null,
    status: "PUBLISHED",
    publishedAt: "2026-12-02",
    updatedAt: "2026-12-02",
    reviewedAt: null,
    sources: [
      { title: "Heart attack", publisher: "World Health Organization", url: "https://www.who.int/news-room/fact-sheets/detail/heart-attack" },
      { title: "Cardiovascular diseases (CVDs)", publisher: "World Health Organization", url: "https://www.who.int/news-room/fact-sheets/detail/cardiovascular-diseases-%28cvds%29" }
    ],
    relatedSlugs: ["understanding-high-blood-pressure", "electrocardiogram-ecg-explained"],
    emergencyNote: "Possible heart attack symptoms require immediate emergency medical care. Call 999 in Bangladesh."
  }
];
