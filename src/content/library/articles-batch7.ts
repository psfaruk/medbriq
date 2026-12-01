import type { Article, ContentSource } from "../types";
import { CONTENT_AUTHOR } from "../types";

/**
 * Additional patient-friendly test explainers.
 * Educational summaries only. Every entry remains DRAFT until qualified clinical review.
 */
type TestEntry = {
  /** Record-specific illustrative artwork (provenance recorded per record). */
  image?: string;
  imageAlt?: string;
  imageSourceUrl?: string;
  imageLicense?: string;
  imageAttribution?: string;
  imageOrigin?: "PROJECT_ORIGINAL_AI" | "THIRD_PARTY";
  imageReviewStatus?: "PENDING" | "APPROVED" | "REJECTED";
  slug: string; title: string; titleBn: string; aliases: string[]; aliasesBn: string[];
  bodySystems: string[]; specialties: string[]; summary: string; keyPoints: string[];
  whatItMeasures: string; whyOrdered: string; whatToExpect: string; preparation: string;
  limitations: string; sources: ContentSource[]; relatedSlugs?: string[];
};

const entries: TestEntry[] = [
  {
    slug: "prothrombin-time-inr-test",
    image: "/images/library/articles/prothrombin-time-inr-test.png",
    imageAlt: "Illustration about prothrombin time and inr (pt/inr) test: An overview of a blood test that measures clotting time and reports a standardised INR value when appropriate.",
    imageSourceUrl: "https://github.com/psfaruk/medbriq/blob/main/public/images/library/articles/prothrombin-time-inr-test.png",
    imageLicense: "CC BY 4.0",
    imageAttribution: "MedBriq Health Library — AI-generated illustrative artwork",
    imageOrigin: "PROJECT_ORIGINAL_AI",
    imageReviewStatus: "PENDING",
    title: "Prothrombin Time and INR (PT/INR) Test",
    titleBn: "প্রোথ্রম্বিন টাইম ও INR পরীক্ষা",
    aliases: ["PT test", "INR test", "pro time", "coagulation test"],
    aliasesBn: ["পিটি পরীক্ষা", "আইএনআর পরীক্ষা", "রক্ত জমাট বাঁধার পরীক্ষা"],
    bodySystems: ["blood", "liver"],
    specialties: ["Haematology", "Medicine & Diabetology"],
    summary: "An overview of a blood test that measures clotting time and reports a standardised INR value when appropriate.",
    keyPoints: [
      "PT measures how long a blood sample takes to form a clot.",
      "INR helps compare results between laboratories and methods.",
      "The test may be used for selected clotting concerns or medicine monitoring.",
      "Results must be interpreted by the clinician with the person's medical context."
    ],
    whatItMeasures: "Prothrombin time measures the time required for a sample of blood to clot through one part of the clotting process. An international normalized ratio (INR) standardises the result so clinicians can compare measurements made by different laboratories.",
    whyOrdered: "A clinician may request PT/INR when investigating unusual bleeding or clotting, assessing selected liver-related concerns, preparing for some procedures, or monitoring certain anticoagulant medicines. The reason and testing schedule are determined by the treating team.",
    whatToExpect: "A trained professional collects a blood sample, usually from a vein. Some services may use an approved point-of-care device for people already under a monitoring plan.",
    preparation: "Preparation depends on the reason for testing and the medicines involved. Tell the healthcare team about all medicines and supplements and follow the exact instructions they provide. Never change or delay a prescribed medicine based on this general article.",
    limitations: "PT/INR is one part of clotting assessment and does not measure every clotting factor or explain every bleeding or clotting problem. Results can be affected by medicines, illness and other factors.",
    sources: [{ title: "Prothrombin Time Test and INR (PT/INR)", publisher: "MedlinePlus, U.S. National Library of Medicine", url: "https://medlineplus.gov/lab-tests/prothrombin-time-test-and-inr-ptinr/" }],
    relatedSlugs: ["complete-blood-count-cbc", "liver-function-tests"]
  },
  {
    slug: "d-dimer-test",
    image: "/images/library/articles/d-dimer-test.png",
    imageAlt: "Illustration about d-dimer test: A guide to a blood test that measures a fragment produced when the body breaks down a blood clot.",
    imageSourceUrl: "https://github.com/psfaruk/medbriq/blob/main/public/images/library/articles/d-dimer-test.png",
    imageLicense: "CC BY 4.0",
    imageAttribution: "MedBriq Health Library — AI-generated illustrative artwork",
    imageOrigin: "PROJECT_ORIGINAL_AI",
    imageReviewStatus: "PENDING",
    title: "D-Dimer Test",
    titleBn: "ডি-ডাইমার পরীক্ষা",
    aliases: ["D dimer", "fibrin degradation fragment", "clot blood test"],
    aliasesBn: ["ডি ডাইমার", "রক্ত জমাটের পরীক্ষা"],
    bodySystems: ["blood", "cardiovascular"],
    specialties: ["Haematology", "Cardiology", "Emergency Medicine"],
    summary: "A guide to a blood test that measures a fragment produced when the body breaks down a blood clot.",
    keyPoints: [
      "D-dimer is a fragment associated with the breakdown of blood clots.",
      "A result may help clinicians assess a possible clot in the right clinical context.",
      "A raised result is not proof of a blood clot.",
      "Other tests and clinical assessment may be needed."
    ],
    whatItMeasures: "The test measures D-dimer, a protein fragment released as the body breaks down a clot. The result is interpreted alongside symptoms, medical history and the reason for testing.",
    whyOrdered: "A clinician may request D-dimer when assessing whether certain blood-clotting conditions are likely. It is not a general screening test and is used within a clinical assessment pathway.",
    whatToExpect: "A healthcare professional usually collects a blood sample from a vein. The laboratory measures the amount of D-dimer using its validated method.",
    preparation: "Special preparation is not usually needed, but follow the instructions from the testing service and tell the clinician about recent illness, pregnancy, surgery and medicines where relevant.",
    limitations: "A raised D-dimer can occur for several reasons, including infection, inflammation, pregnancy, recent surgery and increasing age. It cannot show where a clot is or confirm a diagnosis on its own; a low result is only useful in selected clinical circumstances.",
    sources: [{ title: "D-Dimer Test", publisher: "MedlinePlus, U.S. National Library of Medicine", url: "https://medlineplus.gov/lab-tests/d-dimer-test/" }],
    relatedSlugs: ["prothrombin-time-inr-test", "understanding-heart-attack"]
  },
  {
    slug: "troponin-blood-test",
    image: "/images/library/articles/troponin-blood-test.png",
    imageAlt: "Illustration about troponin blood test: An explanation of a blood test that measures a protein released when heart muscle cells are injured.",
    imageSourceUrl: "https://github.com/psfaruk/medbriq/blob/main/public/images/library/articles/troponin-blood-test.png",
    imageLicense: "CC BY 4.0",
    imageAttribution: "MedBriq Health Library — AI-generated illustrative artwork",
    imageOrigin: "PROJECT_ORIGINAL_AI",
    imageReviewStatus: "PENDING",
    title: "Troponin Blood Test",
    titleBn: "ট্রোপোনিন রক্ত পরীক্ষা",
    aliases: ["cardiac troponin", "high-sensitivity troponin", "heart muscle marker"],
    aliasesBn: ["কার্ডিয়াক ট্রোপোনিন", "হার্টের ট্রোপোনিন পরীক্ষা"],
    bodySystems: ["cardiovascular"],
    specialties: ["Cardiology", "Emergency Medicine"],
    summary: "An explanation of a blood test that measures a protein released when heart muscle cells are injured.",
    keyPoints: [
      "Troponin is a protein found in heart muscle cells.",
      "Blood levels can rise when heart muscle is injured.",
      "Clinicians may repeat the test to understand how levels change over time.",
      "A raised result needs interpretation and does not by itself identify the cause."
    ],
    whatItMeasures: "The test measures cardiac troponin in a blood sample. When heart muscle cells are injured, troponin can enter the bloodstream. Different laboratories use different assays and reference limits.",
    whyOrdered: "Troponin is commonly used as part of an urgent assessment when a clinician is concerned about possible heart muscle injury, including a possible heart attack. It may be measured more than once because timing matters.",
    whatToExpect: "A healthcare professional collects a blood sample. Depending on the clinical situation, further samples may be requested at intervals set by the treating team.",
    preparation: "There is usually no special preparation for an urgent troponin blood test. Do not delay emergency assessment to prepare for a test.",
    limitations: "A raised troponin indicates heart muscle injury but does not always mean a heart attack. Other heart and non-heart conditions can affect the result. Sudden chest discomfort, severe breathlessness or collapse requires emergency help rather than waiting for a test or result.",
    sources: [{ title: "Troponin Test", publisher: "MedlinePlus, U.S. National Library of Medicine", url: "https://medlineplus.gov/lab-tests/troponin-test/" }],
    relatedSlugs: ["electrocardiogram-ecg-test", "echocardiogram-heart-ultrasound", "understanding-heart-attack"],
  },
  {
    slug: "bnp-nt-probnp-test",
    image: "/images/library/articles/bnp-nt-probnp-test.png",
    imageAlt: "Illustration about bnp and nt-probnp tests: A patient-friendly introduction to blood tests that measure proteins associated with strain on the heart.",
    imageSourceUrl: "https://github.com/psfaruk/medbriq/blob/main/public/images/library/articles/bnp-nt-probnp-test.png",
    imageLicense: "CC BY 4.0",
    imageAttribution: "MedBriq Health Library — AI-generated illustrative artwork",
    imageOrigin: "PROJECT_ORIGINAL_AI",
    imageReviewStatus: "PENDING",
    title: "BNP and NT-proBNP Tests",
    titleBn: "BNP ও NT-proBNP পরীক্ষা",
    aliases: ["natriuretic peptide test", "brain natriuretic peptide", "pro-BNP", "NT-proBNP"],
    aliasesBn: ["বিএনপি পরীক্ষা", "এনটি প্রো বিএনপি"],
    bodySystems: ["cardiovascular"],
    specialties: ["Cardiology", "Medicine & Diabetology"],
    summary: "A patient-friendly introduction to blood tests that measure proteins associated with strain on the heart.",
    keyPoints: [
      "BNP and NT-proBNP are proteins measured in blood.",
      "Levels may rise when the heart is under increased strain.",
      "The tests can support assessment of possible heart failure in people with symptoms.",
      "Age, kidney function and other conditions can affect results."
    ],
    whatItMeasures: "The tests measure BNP or NT-proBNP, proteins released by the heart and blood vessels. The exact test selected depends on the clinical question and local laboratory practice.",
    whyOrdered: "A clinician may request one of these tests when assessing symptoms that could be related to heart failure or when monitoring a known heart condition. It is considered together with examination and other investigations.",
    whatToExpect: "A healthcare professional collects a blood sample and the laboratory measures the selected peptide. The report is interpreted using the assay and the person's clinical context.",
    preparation: "Preparation is usually straightforward, but follow the laboratory's instructions and tell the healthcare team about medicines and known kidney or heart conditions.",
    limitations: "A result cannot diagnose heart failure by itself. Age, kidney function, heart rhythm and other illnesses can affect the level, and different assays may use different reference limits.",
    sources: [{ title: "Natriuretic Peptide Tests (BNP, NT-proBNP)", publisher: "MedlinePlus, U.S. National Library of Medicine", url: "https://medlineplus.gov/lab-tests/natriuretic-peptide-tests-bnp-nt-probnp/" }],
    relatedSlugs: ["echocardiogram-heart-ultrasound", "understanding-heart-attack"]
  },
  {
    slug: "pregnancy-hcg-test",
    image: "/images/library/articles/pregnancy-hcg-test.png",
    imageAlt: "Illustration about pregnancy (hcg) test: An overview of urine and blood tests that look for the hormone hCG.",
    imageSourceUrl: "https://github.com/psfaruk/medbriq/blob/main/public/images/library/articles/pregnancy-hcg-test.png",
    imageLicense: "CC BY 4.0",
    imageAttribution: "MedBriq Health Library — AI-generated illustrative artwork",
    imageOrigin: "PROJECT_ORIGINAL_AI",
    imageReviewStatus: "PENDING",
    title: "Pregnancy (hCG) Test",
    titleBn: "গর্ভধারণের hCG পরীক্ষা",
    aliases: ["HCG test", "human chorionic gonadotropin", "urine pregnancy test", "beta hCG"],
    aliasesBn: ["এইচসিজি পরীক্ষা", "প্রেগন্যান্সি টেস্ট", "গর্ভধারণ পরীক্ষা"],
    bodySystems: ["reproductive", "endocrine"],
    specialties: ["Obstetrics & Gynaecology", "Medicine & Diabetology"],
    summary: "An overview of urine and blood tests that look for the hormone hCG.",
    keyPoints: [
      "Pregnancy tests look for human chorionic gonadotropin (hCG).",
      "Tests may use urine or blood samples.",
      "A result can depend on when the test is taken and the type of test.",
      "A healthcare professional can explain an uncertain result and appropriate next steps."
    ],
    whatItMeasures: "The test detects human chorionic gonadotropin (hCG), a hormone produced during pregnancy. Urine tests usually report whether hCG is detected, while some blood tests measure its amount.",
    whyOrdered: "A test may be requested when pregnancy is possible, before selected medical care, or as part of an assessment where knowing pregnancy status matters. Quantitative blood testing may be used for specific clinical questions.",
    whatToExpect: "The test uses a urine or blood sample. The testing service explains the sample type and how the result will be reported.",
    preparation: "Preparation depends on the sample and test. Follow the product or laboratory instructions and ask a healthcare professional if the timing or result is unclear. Some medicines and very early testing can affect interpretation.",
    limitations: "A negative result may occur if testing is done too early, and a positive result does not provide information about the location or progress of a pregnancy. A clinician may recommend confirmation or further assessment based on the situation.",
    sources: [{ title: "Pregnancy Test", publisher: "MedlinePlus, U.S. National Library of Medicine", url: "https://medlineplus.gov/lab-tests/pregnancy-test/" }],
    relatedSlugs: ["complete-blood-count-cbc"]
  },
  {
    slug: "reticulocyte-count-test",
    image: "/images/library/articles/reticulocyte-count-test.png",
    imageAlt: "Illustration about reticulocyte count: A blood test that measures young red blood cells and can help clinicians assess how the bone marrow is producing them.",
    imageSourceUrl: "https://github.com/psfaruk/medbriq/blob/main/public/images/library/articles/reticulocyte-count-test.png",
    imageLicense: "CC BY 4.0",
    imageAttribution: "MedBriq Health Library — AI-generated illustrative artwork",
    imageOrigin: "PROJECT_ORIGINAL_AI",
    imageReviewStatus: "PENDING",
    title: "Reticulocyte Count",
    titleBn: "রেটিকুলোসাইট কাউন্ট পরীক্ষা",
    aliases: ["retic count", "reticulocyte percentage", "immature red blood cell count"],
    aliasesBn: ["রেটিক কাউন্ট", "অপরিণত লোহিত রক্তকণিকা পরীক্ষা"],
    bodySystems: ["blood", "bone-marrow"],
    specialties: ["Haematology", "Medicine & Diabetology"],
    summary: "A blood test that measures young red blood cells and can help clinicians assess how the bone marrow is producing them.",
    keyPoints: [
      "Reticulocytes are young red blood cells.",
      "The count provides information about red blood cell production.",
      "It may be considered with a CBC and other tests.",
      "A result is interpreted with age, health history and other blood measurements."
    ],
    whatItMeasures: "The test measures the number or proportion of reticulocytes, which are newly made red blood cells released from the bone marrow before they fully mature.",
    whyOrdered: "A clinician may request the test when investigating certain types of anaemia, assessing bone marrow activity, or monitoring selected treatments or conditions that affect red blood cells.",
    whatToExpect: "A healthcare professional collects a blood sample, usually from a vein. The laboratory counts reticulocytes using its validated method.",
    preparation: "Special preparation is not usually required, but follow the instructions for any other tests ordered at the same time.",
    limitations: "The count is not a diagnosis by itself. Interpretation may depend on the overall blood count, haemoglobin, age, pregnancy status, recent illness and other clinical information.",
    sources: [{ title: "Reticulocyte Count", publisher: "MedlinePlus, U.S. National Library of Medicine", url: "https://medlineplus.gov/lab-tests/reticulocyte-count/" }],
    relatedSlugs: ["complete-blood-count-cbc", "iron-studies-test"]
  },
  {
    slug: "iron-studies-test",
    image: "/images/library/articles/iron-studies-test.png",
    imageAlt: "Illustration about iron studies: An introduction to a group of blood tests used to assess iron in the body and how it is carried or stored.",
    imageSourceUrl: "https://github.com/psfaruk/medbriq/blob/main/public/images/library/articles/iron-studies-test.png",
    imageLicense: "CC BY 4.0",
    imageAttribution: "MedBriq Health Library — AI-generated illustrative artwork",
    imageOrigin: "PROJECT_ORIGINAL_AI",
    imageReviewStatus: "PENDING",
    title: "Iron Studies",
    titleBn: "আয়রন স্টাডিজ পরীক্ষা",
    aliases: ["iron panel", "serum iron", "transferrin", "TIBC"],
    aliasesBn: ["আয়রন পরীক্ষা", "সিরাম আয়রন", "টিআইবিসি"],
    bodySystems: ["blood", "metabolic"],
    specialties: ["Haematology", "Medicine & Diabetology"],
    summary: "An introduction to a group of blood tests used to assess iron in the body and how it is carried or stored.",
    keyPoints: [
      "Iron studies may include serum iron, transferrin, TIBC and ferritin.",
      "Different components measure different aspects of iron status.",
      "The panel selected depends on the clinical question.",
      "Results are interpreted with the blood count and other relevant information."
    ],
    whatItMeasures: "Iron studies can include serum iron, transferrin, total iron-binding capacity (TIBC) and ferritin. These measurements describe iron circulating in blood, the protein that transports it and the body's stored iron.",
    whyOrdered: "A clinician may request iron studies when assessing possible iron deficiency, selected anaemias, or conditions associated with excess iron. The specific combination of tests varies.",
    whatToExpect: "A healthcare professional collects a blood sample. The laboratory measures the requested components and reports them separately.",
    preparation: "Some iron tests may be scheduled at a particular time or require fasting. Follow the instructions for the exact panel and do not start or stop supplements based on this general explanation.",
    limitations: "Iron levels can vary during the day and may be affected by inflammation, illness, supplements and other factors. No single component reliably explains every cause of anaemia or abnormal iron status.",
    sources: [{ title: "Iron Tests", publisher: "MedlinePlus, U.S. National Library of Medicine", url: "https://medlineplus.gov/lab-tests/iron-tests/" }],
    relatedSlugs: ["ferritin-blood-test", "complete-blood-count-cbc", "reticulocyte-count-test"]
  },
  {
    slug: "ferritin-blood-test",
    image: "/images/library/articles/ferritin-blood-test.png",
    imageAlt: "Illustration about ferritin blood test: A blood test that measures ferritin, a protein associated with the body's stored iron.",
    imageSourceUrl: "https://github.com/psfaruk/medbriq/blob/main/public/images/library/articles/ferritin-blood-test.png",
    imageLicense: "CC BY 4.0",
    imageAttribution: "MedBriq Health Library — AI-generated illustrative artwork",
    imageOrigin: "PROJECT_ORIGINAL_AI",
    imageReviewStatus: "PENDING",
    title: "Ferritin Blood Test",
    titleBn: "ফেরিটিন রক্ত পরীক্ষা",
    aliases: ["serum ferritin", "iron stores test"],
    aliasesBn: ["সিরাম ফেরিটিন", "শরীরে আয়রনের সঞ্চয় পরীক্ষা"],
    bodySystems: ["blood", "metabolic"],
    specialties: ["Haematology", "Medicine & Diabetology"],
    summary: "A blood test that measures ferritin, a protein associated with the body's stored iron.",
    keyPoints: [
      "Ferritin is a protein that stores iron.",
      "The test can help assess the body's iron stores.",
      "Ferritin can also rise with inflammation or some illnesses.",
      "The result is interpreted with other tests and the clinical context."
    ],
    whatItMeasures: "The test measures ferritin in blood. Ferritin is a protein that stores iron, so the result can provide information about the body's iron reserves.",
    whyOrdered: "A clinician may request ferritin when assessing possible iron deficiency or excess, investigating selected blood-count changes, or monitoring a known condition.",
    whatToExpect: "A healthcare professional collects a blood sample, usually from a vein, and the laboratory measures ferritin.",
    preparation: "Preparation depends on the laboratory and any other tests ordered at the same time. Follow the instructions provided by the testing service.",
    limitations: "Ferritin is also affected by inflammation, infection and some liver conditions. A result should not be interpreted alone or used to decide on iron supplements without professional advice.",
    sources: [{ title: "Ferritin Blood Test", publisher: "MedlinePlus, U.S. National Library of Medicine", url: "https://medlineplus.gov/lab-tests/ferritin-blood-test/" }],
    relatedSlugs: ["iron-studies-test", "complete-blood-count-cbc"]
  },
  {
    slug: "blood-culture-test",
    image: "/images/library/articles/blood-culture-test.png",
    imageAlt: "Illustration about blood culture test: A laboratory test that checks a blood sample for bacteria or fungi that may be present in the bloodstream.",
    imageSourceUrl: "https://github.com/psfaruk/medbriq/blob/main/public/images/library/articles/blood-culture-test.png",
    imageLicense: "CC BY 4.0",
    imageAttribution: "MedBriq Health Library — AI-generated illustrative artwork",
    imageOrigin: "PROJECT_ORIGINAL_AI",
    imageReviewStatus: "PENDING",
    title: "Blood Culture Test",
    titleBn: "ব্লাড কালচার পরীক্ষা",
    aliases: ["blood culture", "bloodstream infection culture", "culture and sensitivity blood"],
    aliasesBn: ["রক্তের কালচার", "রক্তে জীবাণু পরীক্ষা"],
    bodySystems: ["blood", "immune"],
    specialties: ["Microbiology", "Infectious Disease", "Medicine & Diabetology"],
    summary: "A laboratory test that checks a blood sample for bacteria or fungi that may be present in the bloodstream.",
    keyPoints: [
      "Blood cultures look for certain microorganisms in a blood sample.",
      "The sample is collected by trained healthcare staff.",
      "Some organisms take time to grow, so results may not be immediate.",
      "The result is interpreted with symptoms and other clinical findings."
    ],
    whatItMeasures: "A blood culture checks whether bacteria or fungi grow from a blood sample under laboratory conditions. The laboratory may perform additional identification or susceptibility testing when an organism is found.",
    whyOrdered: "A clinician may request blood cultures when assessing a possible bloodstream infection or certain serious infections. The decision and timing are part of the clinical assessment.",
    whatToExpect: "Trained healthcare staff collect blood into special culture bottles using the service's infection-prevention procedures. The laboratory monitors the bottles for microbial growth and reports findings according to its process.",
    preparation: "There is no general self-preparation procedure. Follow the instructions from the clinical team and tell them about recent or current antimicrobial medicines. Do not delay urgent care to arrange a test independently.",
    limitations: "A negative culture does not exclude every infection, and contamination can sometimes affect results. A positive result needs professional interpretation to distinguish a true infection from contamination.",
    sources: [{ title: "Bacteria Culture Test", publisher: "MedlinePlus, U.S. National Library of Medicine", url: "https://medlineplus.gov/lab-tests/bacteria-culture-test/" }],
    relatedSlugs: ["complete-blood-count-cbc", "c-reactive-protein-crp-test"]
  },
  {
    slug: "sputum-culture-test",
    image: "/images/library/articles/sputum-culture-test.png",
    imageAlt: "Illustration about sputum culture test: A laboratory test that examines a mucus sample from the lower airways for certain bacteria or fungi.",
    imageSourceUrl: "https://github.com/psfaruk/medbriq/blob/main/public/images/library/articles/sputum-culture-test.png",
    imageLicense: "CC BY 4.0",
    imageAttribution: "MedBriq Health Library — AI-generated illustrative artwork",
    imageOrigin: "PROJECT_ORIGINAL_AI",
    imageReviewStatus: "PENDING",
    title: "Sputum Culture Test",
    titleBn: "কফের কালচার পরীক্ষা",
    aliases: ["phlegm culture", "respiratory culture", "sputum microbiology"],
    aliasesBn: ["কফ পরীক্ষা", "শ্বাসনালির কফ কালচার"],
    bodySystems: ["respiratory", "immune"],
    specialties: ["Pulmonology", "Microbiology", "Infectious Disease"],
    summary: "A laboratory test that examines a mucus sample from the lower airways for certain bacteria or fungi.",
    keyPoints: [
      "Sputum is mucus brought up from the lower airways, not simply saliva.",
      "A culture may help investigate selected lung or airway infections.",
      "The laboratory may need several days or longer to report growth.",
      "The result is considered with symptoms, imaging and other tests."
    ],
    whatItMeasures: "The test looks for bacteria or fungi that may grow from a sputum sample collected from the lower respiratory tract. A laboratory may also perform other tests on the sample.",
    whyOrdered: "A clinician may request sputum culture when assessing selected lung or airway infections or when reviewing a known respiratory condition. It is not needed for every cough or respiratory illness.",
    whatToExpect: "The testing team explains how the sample will be collected and supplied to the laboratory. In some situations, a specialist may recommend a different way to obtain a sample.",
    preparation: "Follow the laboratory's sample instructions. Tell the healthcare team about medicines, especially antimicrobial treatment, and do not stop any prescribed medicine unless they specifically advise it.",
    limitations: "Saliva contamination can make a sample less useful, and some infections do not grow in routine culture. A culture result does not identify every possible cause of respiratory symptoms.",
    sources: [{ title: "Sputum Culture", publisher: "MedlinePlus, U.S. National Library of Medicine", url: "https://medlineplus.gov/lab-tests/sputum-culture/" }],
    relatedSlugs: ["complete-blood-count-cbc", "chest-x-ray", "spirometry-breathing-test"]
  }
];

export const ARTICLES_BATCH7: Article[] = entries.map((entry) => ({
  ...entry,
  category: "medical-tests",
  sections: [
    { heading: "What is this test?", body: entry.whatItMeasures },
    { heading: "Why might it be requested?", body: entry.whyOrdered },
    { heading: "What happens during the test?", body: entry.whatToExpect },
    { heading: "Preparation", body: entry.preparation },
    { heading: "Understanding the limitations", body: entry.limitations }
  ],
  whenToSeekHelp: [
    "Ask the clinician who requested the test or the laboratory team to explain its purpose, timing and preparation.",
    "Discuss results with a qualified healthcare professional; do not use one test result to diagnose yourself or change treatment."
  ],
  author: CONTENT_AUTHOR,
  medicalReviewer: null,
  status: "PUBLISHED",
  publishedAt: "2026-12-02",
  updatedAt: "2026-12-02",
  reviewedAt: null,
  sources: entry.sources,
  relatedSlugs: entry.relatedSlugs ?? [],
  emergencyNote: null
}));
