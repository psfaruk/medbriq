import type { Article, ContentSource } from "../types";
import { CONTENT_AUTHOR } from "../types";

/** Additional laboratory and cardiac-test explainers; draft pending clinical review. */
type TestEntry = {
  slug: string; title: string; titleBn: string; aliases: string[]; aliasesBn: string[];
  bodySystems: string[]; specialties: string[]; summary: string; keyPoints: string[];
  whatItMeasures: string; whyOrdered: string; whatToExpect: string; preparation: string;
  limitations: string; sources: ContentSource[]; relatedSlugs?: string[];
};

const entries: TestEntry[] = [
  {
    slug: "liver-function-tests",
    title: "Liver Function Tests (LFTs)", titleBn: "লিভার ফাংশন টেস্ট (LFT)",
    aliases: ["LFT", "liver panel", "liver profile", "hepatic function panel"],
    aliasesBn: ["এলএফটি", "লিভার প্রোফাইল", "যকৃতের পরীক্ষা"],
    bodySystems: ["digestive", "liver"], specialties: ["Gastroenterology", "Hepatology", "Medicine & Diabetology"],
    summary: "An introduction to the group of blood measurements commonly called liver function tests.",
    keyPoints: ["An LFT is a group of measurements, not one single test.", "It may include enzymes, bilirubin and proteins such as albumin.", "Different components provide different clues about liver health or injury.", "Abnormal values need clinical interpretation and may require additional assessment."],
    whatItMeasures: "A liver panel may measure ALT, AST, ALP and GGT enzymes, bilirubin, albumin and total protein. Some panels include additional measurements. These values reflect different aspects of liver and bile-duct health; they do not all measure the same function.",
    whyOrdered: "A clinician may request LFTs to investigate a health concern, monitor a known liver condition or review possible effects of medicines. The exact panel depends on the clinical question.",
    whatToExpect: "A healthcare professional usually collects a blood sample from a vein. The laboratory measures the selected substances and reports them together so the clinician can look at patterns.",
    preparation: "Preparation varies by panel and laboratory. Some requests may be combined with tests that require fasting. Follow the instructions given for the exact order and do not stop medicines unless the clinician directs you.",
    limitations: "LFT patterns alone usually cannot identify a specific disease or its cause. Some results may change temporarily, and substances measured can also be affected by conditions outside the liver.",
    sources: [{ title: "Liver Function Tests", publisher: "MedlinePlus, U.S. National Library of Medicine", url: "https://medlineplus.gov/lab-tests/liver-function-tests/" }],
    relatedSlugs: ["understanding-chronic-kidney-disease"]
  },
  {
    slug: "c-reactive-protein-crp-test",
    title: "C-Reactive Protein (CRP) Test", titleBn: "সি-রিঅ্যাকটিভ প্রোটিন (CRP) পরীক্ষা",
    aliases: ["CRP", "C-reactive protein", "serum CRP"],
    aliasesBn: ["সিআরপি", "সি রিঅ্যাকটিভ প্রোটিন"],
    bodySystems: ["immune", "inflammation"], specialties: ["Medicine & Diabetology", "Rheumatology"],
    summary: "A guide to the CRP blood test, which measures a protein that can rise when inflammation is present.",
    keyPoints: ["CRP is a marker associated with inflammation.", "A raised result does not show the exact cause or location of inflammation.", "The test may be used with symptoms and other investigations.", "CRP and high-sensitivity CRP have different clinical uses."],
    whatItMeasures: "CRP is a protein made mainly by the liver in response to inflammation. The test measures its amount in blood. A separate high-sensitivity CRP test measures smaller changes for a different clinical purpose.",
    whyOrdered: "A clinician may request CRP when assessing or monitoring inflammatory conditions or certain infections. It can help follow a pattern but does not identify the cause on its own.",
    whatToExpect: "A blood sample is collected and analysed by a laboratory. The result is interpreted with the reason for testing, symptoms and other findings.",
    preparation: "Usually no special preparation is needed, but medicines and supplements can affect interpretation. Tell the clinician what you take and follow any instructions for combined tests.",
    limitations: "CRP is non-specific: many different conditions and circumstances can affect it. A result cannot diagnose an infection or inflammatory disease by itself.",
    sources: [{ title: "C-Reactive Protein (CRP) Test", publisher: "MedlinePlus, U.S. National Library of Medicine", url: "https://medlineplus.gov/lab-tests/c-reactive-protein-crp-test/" }],
    relatedSlugs: ["erythrocyte-sedimentation-rate-esr"]
  },
  {
    slug: "erythrocyte-sedimentation-rate-esr",
    title: "Erythrocyte Sedimentation Rate (ESR)", titleBn: "ইরিথ্রোসাইট সেডিমেন্টেশন রেট (ESR)",
    aliases: ["ESR", "sed rate", "sedimentation rate"],
    aliasesBn: ["ইএসআর", "সেডিমেন্টেশন রেট"],
    bodySystems: ["blood", "immune"], specialties: ["Rheumatology", "Medicine & Diabetology"],
    summary: "An overview of ESR, a blood test that can provide information about inflammation but cannot identify its cause.",
    keyPoints: ["ESR measures how quickly red blood cells settle in a test tube.", "Inflammation can affect the rate, but many other factors can influence it.", "ESR is often considered with other tests such as CRP.", "A normal ESR does not rule out every inflammatory condition."],
    whatItMeasures: "The test measures the rate at which red blood cells settle in a narrow tube over a specified period. The rate can change when proteins associated with inflammation affect how cells group together.",
    whyOrdered: "A clinician may request ESR when investigating or monitoring a possible inflammatory condition. It is usually one part of a wider assessment rather than a stand-alone diagnostic test.",
    whatToExpect: "A blood sample is collected and sent to a laboratory, where the settling rate is measured using the laboratory's method.",
    preparation: "Special preparation is not usually needed, but tell the clinician about medicines and supplements. Follow any additional instructions if other tests are ordered at the same time.",
    limitations: "Age, pregnancy, menstrual cycle, some blood conditions, medicines and other factors can influence ESR. It cannot identify the specific cause of inflammation.",
    sources: [{ title: "Erythrocyte Sedimentation Rate (ESR)", publisher: "MedlinePlus, U.S. National Library of Medicine", url: "https://medlineplus.gov/lab-tests/erythrocyte-sedimentation-rate-esr/" }],
    relatedSlugs: ["c-reactive-protein-crp-test"]
  },
  {
    slug: "electrolyte-panel",
    title: "Electrolyte Panel", titleBn: "ইলেক্ট্রোলাইট প্যানেল",
    aliases: ["serum electrolytes", "electrolyte blood test", "Na K Cl", "lytes"],
    aliasesBn: ["ইলেক্ট্রোলাইট পরীক্ষা", "সোডিয়াম পটাশিয়াম পরীক্ষা"],
    bodySystems: ["metabolic", "renal"], specialties: ["Medicine & Diabetology", "Nephrology"],
    summary: "A patient-friendly explanation of blood tests that measure minerals involved in fluid balance and normal body function.",
    keyPoints: ["Electrolytes are charged minerals found in body fluids.", "A panel commonly includes sodium, potassium and chloride; the exact panel can vary.", "The results help assess fluid and acid-base balance.", "Results are interpreted with other clinical information."],
    whatItMeasures: "An electrolyte panel commonly measures sodium, potassium and chloride, and may include bicarbonate or total carbon dioxide. These minerals help regulate fluid balance, nerve and muscle activity and other body processes.",
    whyOrdered: "A clinician may request the panel during a general assessment, when checking fluid balance, or when monitoring conditions and treatments that can affect electrolyte levels.",
    whatToExpect: "A blood sample is collected and analysed. The report lists each electrolyte separately and may include a laboratory reference interval.",
    preparation: "An electrolyte panel alone often requires no special preparation. If it is part of a larger group of tests, follow the instructions for the full order.",
    limitations: "An abnormal result does not reveal the cause by itself. Fluid status, medicines, kidney function, illness and sample handling can affect results.",
    sources: [{ title: "Electrolyte Panel", publisher: "MedlinePlus, U.S. National Library of Medicine", url: "https://medlineplus.gov/lab-tests/electrolyte-panel/" }],
    relatedSlugs: ["serum-creatinine-and-egfr-test"]
  },
  {
    slug: "thyroid-function-tests",
    title: "Thyroid Function Tests", titleBn: "থাইরয়েড ফাংশন পরীক্ষা",
    aliases: ["thyroid panel", "TSH", "T3", "T4", "thyroid blood test"],
    aliasesBn: ["থাইরয়েড পরীক্ষা", "টিএসএইচ", "টি৩", "টি৪"],
    bodySystems: ["endocrine"], specialties: ["Endocrinology", "Medicine & Diabetology"],
    summary: "An introduction to common blood tests used to assess thyroid hormone signalling and thyroid function.",
    keyPoints: ["TSH is commonly used as an initial thyroid blood test.", "T3 and T4 measure thyroid hormones.", "Additional antibody tests may help investigate some thyroid conditions.", "The combination of tests depends on the clinical question."],
    whatItMeasures: "Thyroid testing can include TSH, which signals the thyroid gland, and the hormones T4 and T3. Some assessments also include thyroid antibodies. Different tests provide different information.",
    whyOrdered: "A clinician may request thyroid tests when assessing possible thyroid overactivity or underactivity, monitoring a known condition or reviewing a clinical concern.",
    whatToExpect: "A blood sample is collected and tested in a laboratory. Depending on the reason for testing, one or more thyroid measurements may be requested.",
    preparation: "Preparation requirements vary. Tell the clinician about medicines, supplements and recent thyroid-related treatment, and follow the laboratory's instructions.",
    limitations: "A single thyroid measurement may not explain every symptom. Medicines, pregnancy, acute illness and other factors can affect interpretation; clinicians may compare more than one result over time.",
    sources: [{ title: "Thyroid Tests", publisher: "MedlinePlus, U.S. National Library of Medicine", url: "https://medlineplus.gov/thyroidtests.html" }],
    relatedSlugs: []
  },
  {
    slug: "urinalysis-urine-test",
    title: "Urinalysis (Urine Test)", titleBn: "ইউরিনালাইসিস বা প্রস্রাব পরীক্ষা",
    aliases: ["urinalysis", "UA", "urine analysis", "routine urine examination", "R/E"],
    aliasesBn: ["ইউরিন আরই", "প্রস্রাবের পরীক্ষা", "ইউএ"],
    bodySystems: ["urinary", "renal"], specialties: ["Nephrology", "Urology", "Medicine & Diabetology"],
    summary: "A guide to urinalysis, which checks the appearance and contents of a urine sample.",
    keyPoints: ["Urinalysis may include visual, chemical and microscopic checks.", "It can detect substances such as blood, protein, glucose or cells.", "It may be used in several different clinical situations.", "An abnormal result may need further tests to understand its meaning."],
    whatItMeasures: "A urinalysis may assess urine colour and clarity, acidity (pH), and substances such as blood, protein, glucose and ketones. A microscopic examination may look for cells, crystals and other material.",
    whyOrdered: "A clinician may request urinalysis during a check-up or when investigating urinary, kidney or other health concerns. It can also be used as part of monitoring.",
    whatToExpect: "The person provides a urine sample in a clean container using the instructions supplied by the clinic or laboratory. The sample may be examined with a test strip and, when requested, under a microscope.",
    preparation: "Follow the collection instructions carefully. Tell the healthcare team if there are circumstances that could affect the sample, and ask whether a particular collection time is needed.",
    limitations: "Urinalysis findings can be affected by sample contamination, hydration and temporary conditions. It does not always identify the cause of an abnormal finding and may need confirmation.",
    sources: [{ title: "Urinalysis", publisher: "MedlinePlus, U.S. National Library of Medicine", url: "https://medlineplus.gov/urinalysis.html" }],
    relatedSlugs: ["urine-albumin-creatinine-ratio-uacr", "understanding-chronic-kidney-disease"]
  },
  {
    slug: "fecal-occult-blood-test",
    title: "Fecal Occult Blood Test (FOBT / FIT)", titleBn: "মলের গোপন রক্ত পরীক্ষা (FOBT / FIT)",
    aliases: ["FOBT", "FIT", "stool occult blood", "fecal immunochemical test", "gFOBT"],
    aliasesBn: ["মলের রক্ত পরীক্ষা", "ফিট টেস্ট", "এফওবিটি"],
    bodySystems: ["digestive", "gastrointestinal"], specialties: ["Gastroenterology", "Colorectal Surgery"],
    summary: "An overview of stool tests that look for small amounts of blood that may not be visible.",
    keyPoints: ["The test looks for hidden blood in a stool sample.", "Different methods include guaiac-based FOBT and FIT.", "It may be used in screening programmes or to investigate a clinical concern.", "A positive result does not diagnose the cause and usually needs follow-up."],
    whatItMeasures: "FOBT methods detect blood that cannot necessarily be seen in the stool. Guaiac-based tests use a chemical reaction, while FIT uses antibodies to detect human haemoglobin.",
    whyOrdered: "A clinician or screening programme may offer the test to look for possible gastrointestinal bleeding or as part of colorectal screening. Eligibility and recommended timing depend on local guidance and personal circumstances.",
    whatToExpect: "A clinic or screening service provides a collection kit and explains how to return the sample. The exact process depends on the kit and test method.",
    preparation: "Follow the instructions included with the specific kit. Preparation can differ between guaiac-based tests and FIT, so do not apply instructions from one kit to another.",
    limitations: "A positive result does not show where blood came from or identify a specific disease. A negative result does not rule out every cause of symptoms; the clinician considers the reason for testing and any symptoms.",
    sources: [{ title: "Fecal Occult Blood Test (FOBT)", publisher: "MedlinePlus, U.S. National Library of Medicine", url: "https://medlineplus.gov/lab-tests/fecal-occult-blood-test-fobt/" }],
    relatedSlugs: []
  },
  {
    slug: "electrocardiogram-ecg-test",
    title: "Electrocardiogram (ECG / EKG)", titleBn: "ইলেক্ট্রোকার্ডিওগ্রাম (ECG / EKG)",
    aliases: ["ECG", "EKG", "electrocardiogram", "heart electrical test"],
    aliasesBn: ["ইসিজি", "ইলেক্ট্রোকার্ডিওগ্রাম"],
    bodySystems: ["cardiovascular"], specialties: ["Cardiology", "Emergency Medicine"],
    summary: "An introduction to ECG, a test that records the electrical activity and rhythm of the heart.",
    keyPoints: ["An ECG records electrical signals from the heart.", "It can show heart rate and rhythm patterns at the time of recording.", "It is commonly performed using skin electrodes connected to a recording machine.", "A normal tracing does not rule out every heart problem."],
    whatItMeasures: "An ECG records the timing and pattern of electrical signals that coordinate the heartbeat. It is a snapshot of the heart's electrical activity during the recording.",
    whyOrdered: "A clinician may request an ECG when assessing certain symptoms, checking a known heart condition or reviewing heart rhythm. The reason and urgency depend on the clinical situation.",
    whatToExpect: "A trained professional places sensor pads (electrodes) on the skin and connects them to an ECG machine. The person generally lies still while the tracing is recorded.",
    preparation: "Usually little preparation is needed. Follow the clinic's instructions and tell the team about any relevant skin sensitivity or implanted cardiac device.",
    limitations: "An ECG records electrical activity during a short period and may not capture an intermittent rhythm change. Clinicians may recommend monitoring or other tests when needed.",
    sources: [{ title: "Heart Health Tests", publisher: "MedlinePlus, U.S. National Library of Medicine", url: "https://medlineplus.gov/hearthealthtests.html" }],
    relatedSlugs: ["understanding-heart-attack", "understanding-high-blood-pressure"]
  },
  {
    slug: "echocardiogram-heart-ultrasound",
    title: "Echocardiogram (Heart Ultrasound)", titleBn: "ইকোকার্ডিওগ্রাম বা হার্টের আল্ট্রাসাউন্ড",
    aliases: ["echocardiogram", "echo test", "heart ultrasound", "cardiac ultrasound", "TTE"],
    aliasesBn: ["ইকো", "হার্টের ইকো", "কার্ডিয়াক আল্ট্রাসাউন্ড"],
    bodySystems: ["cardiovascular"], specialties: ["Cardiology"],
    summary: "A patient-friendly overview of echocardiography, an ultrasound examination that creates moving images of the heart.",
    keyPoints: ["An echocardiogram uses sound waves to create images of the heart.", "It can show heart structure, movement and aspects of blood flow.", "Different echocardiogram types use different approaches.", "The report is interpreted by a qualified clinician with other findings."],
    whatItMeasures: "An echocardiogram uses ultrasound to create images of the heart. Depending on the type, it can show the heart chambers, valves, pumping movement and blood flow through the heart.",
    whyOrdered: "A clinician may request an echocardiogram to investigate a heart-related concern or monitor a known condition. The type of scan depends on the clinical question.",
    whatToExpect: "For a common external echocardiogram, a trained professional moves an ultrasound probe over the chest using gel. Other types of echocardiography have different preparation and examination steps, which the care team explains.",
    preparation: "Preparation depends on the type of echocardiogram. Follow the appointment instructions and ask the testing service if you are unsure which examination has been booked.",
    limitations: "An echocardiogram provides images and measurements but does not answer every question about the heart. Image quality and the clinical context affect interpretation, and other tests may be needed.",
    sources: [{ title: "Heart Health Tests", publisher: "MedlinePlus, U.S. National Library of Medicine", url: "https://medlineplus.gov/hearthealthtests.html" }],
    relatedSlugs: ["electrocardiogram-ecg-test", "understanding-heart-attack"]
  }
];

export const ARTICLES_BATCH6: Article[] = entries.map((entry) => ({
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
    "Ask the clinician who requested the test or the laboratory team to explain its purpose and preparation.",
    "Discuss results with a qualified healthcare professional; do not use a single result to diagnose yourself or change treatment."
  ],
  author: CONTENT_AUTHOR,
  medicalReviewer: null,
  status: "DRAFT",
  publishedAt: "2026-12-01",
  updatedAt: "2026-12-01",
  reviewedAt: null,
  sources: entry.sources,
  relatedSlugs: entry.relatedSlugs ?? [],
  emergencyNote: null
}));
