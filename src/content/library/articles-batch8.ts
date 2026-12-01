import type { Article, ContentSource } from "../types";
import { CONTENT_AUTHOR } from "../types";

/** Batch 8: additional diagnostic-test explainers. All content remains draft. */
type TestEntry = {
  slug: string; title: string; titleBn: string; aliases: string[]; aliasesBn: string[];
  bodySystems: string[]; specialties: string[]; summary: string; keyPoints: string[];
  whatItMeasures: string; whyOrdered: string; whatToExpect: string; preparation: string;
  limitations: string; sources: ContentSource[]; relatedSlugs?: string[];
};

const entries: TestEntry[] = [
  {
    slug: "vitamin-d-blood-test",
    title: "Vitamin D Blood Test",
    titleBn: "ভিটামিন ডি রক্ত পরীক্ষা",
    aliases: ["25-hydroxyvitamin D", "25(OH)D", "25-OH vitamin D", "calcidiol"],
    aliasesBn: ["২৫-হাইড্রক্সি ভিটামিন ডি", "ভিটামিন ডি পরীক্ষা"],
    bodySystems: ["bone", "metabolic"],
    specialties: ["Medicine & Diabetology", "Endocrinology"],
    summary: "An overview of a blood test that measures a form of vitamin D commonly used to assess vitamin D status.",
    keyPoints: ["Most routine vitamin D testing measures 25-hydroxyvitamin D.", "The test may be requested for selected bone or health concerns.", "Routine testing is not recommended for everyone.", "Results need interpretation with health history and other findings."],
    whatItMeasures: "Most vitamin D blood tests measure 25-hydroxyvitamin D (25(OH)D), a form that reflects vitamin D from different sources. A different test measures active vitamin D and is used for selected clinical questions.",
    whyOrdered: "A clinician may request the test when a bone or other health condition could be related to low vitamin D, or when a specific medical question requires it. It is not a universal screening test for everyone.",
    whatToExpect: "A healthcare professional collects a blood sample and the laboratory measures the selected form of vitamin D.",
    preparation: "Preparation depends on the laboratory and any other tests ordered at the same time. Follow the instructions from the testing service and tell the clinician about supplements or medicines you use.",
    limitations: "Different vitamin D tests measure different forms. Results should be interpreted using the correct laboratory range and clinical context; this page does not recommend supplements or doses.",
    sources: [{ title: "Vitamin D Test", publisher: "MedlinePlus, U.S. National Library of Medicine", url: "https://medlineplus.gov/lab-tests/vitamin-d-test/" }],
    relatedSlugs: ["complete-blood-count-cbc", "serum-creatinine-and-egfr-test"]
  },
  {
    slug: "vitamin-b-test",
    title: "Vitamin B Tests",
    titleBn: "ভিটামিন বি পরীক্ষা",
    aliases: ["B vitamin panel", "vitamin B12", "folate", "B complex test"],
    aliasesBn: ["ভিটামিন বি কমপ্লেক্স", "ভিটামিন বি১২", "ফোলেট পরীক্ষা"],
    bodySystems: ["blood", "nervous-system", "metabolic"],
    specialties: ["Medicine & Diabetology", "Haematology", "Neurology"],
    summary: "A guide to tests that measure one or more B vitamins in blood or urine.",
    keyPoints: ["There are several different B vitamins and tests.", "B12 and folate are often assessed together for selected blood concerns.", "The sample may be blood or urine, depending on the test.", "Results and reference ranges vary by vitamin and laboratory."],
    whatItMeasures: "Vitamin B testing can measure one or more B vitamins in blood or urine. The selected test may include B12, folate or another B vitamin, depending on the clinical question.",
    whyOrdered: "A clinician may request testing when symptoms, diet, absorption concerns or other health information suggest that a vitamin level should be checked. A test may also be used as part of an assessment of selected types of anaemia.",
    whatToExpect: "The sample may be blood collected by a healthcare professional or a urine sample arranged by the laboratory. The testing team explains which sample is required.",
    preparation: "Some blood tests may require fasting, while other tests do not. Follow the instructions for the exact test and tell the clinician about vitamins, supplements and medicines.",
    limitations: "A result does not identify every cause of symptoms. Different B vitamins have different roles and reference ranges; a normal result for one vitamin does not establish the status of all the others.",
    sources: [{ title: "Vitamin B Test", publisher: "MedlinePlus, U.S. National Library of Medicine", url: "https://medlineplus.gov/lab-tests/vitamin-b-test/" }],
    relatedSlugs: ["complete-blood-count-cbc", "reticulocyte-count-test"]
  },
  {
    slug: "g6pd-enzyme-test",
    title: "G6PD Enzyme Test",
    titleBn: "G6PD এনজাইম পরীক্ষা",
    aliases: ["glucose-6-phosphate dehydrogenase test", "G-6-PD", "G6PD deficiency test"],
    aliasesBn: ["জি৬পিডি পরীক্ষা", "জি-৬-পিডি এনজাইম পরীক্ষা"],
    bodySystems: ["blood", "genetic"],
    specialties: ["Haematology", "Paediatrics", "Medicine & Diabetology"],
    summary: "A blood test that measures an enzyme in red blood cells and can help identify inherited G6PD deficiency.",
    keyPoints: ["G6PD is an enzyme that helps red blood cells function.", "The test measures G6PD activity in a blood sample.", "The test may be requested for selected symptoms or family-history concerns.", "Timing and clinical context can affect interpretation."],
    whatItMeasures: "The test measures glucose-6-phosphate dehydrogenase (G6PD), an enzyme that helps protect red blood cells. Low enzyme activity can be associated with an inherited G6PD deficiency.",
    whyOrdered: "A clinician may request the test when assessing possible G6PD deficiency, certain blood-related findings or a relevant family history. It may also be considered in selected newborn assessments.",
    whatToExpect: "A healthcare professional collects a blood sample, usually from a vein. The laboratory measures the enzyme activity using its validated method.",
    preparation: "Special preparation is not usually needed, but tell the healthcare team about recent illness, transfusions and medicines. The clinician decides whether the timing of testing is appropriate.",
    limitations: "Results may need careful interpretation if testing occurs during or soon after an episode of red blood cell breakdown or after a transfusion. A clinician may recommend repeat or additional testing.",
    sources: [{ title: "G6PD Test", publisher: "MedlinePlus, U.S. National Library of Medicine", url: "https://medlineplus.gov/lab-tests/g6pd-test/" }],
    relatedSlugs: ["complete-blood-count-cbc", "reticulocyte-count-test"]
  },
  {
    slug: "h-pylori-test",
    title: "Helicobacter pylori (H. pylori) Tests",
    titleBn: "হেলিকোব্যাক্টার পাইলোরি (H. pylori) পরীক্ষা",
    aliases: ["H pylori test", "urea breath test", "stool antigen test", "rapid urease test"],
    aliasesBn: ["এইচ পাইলোরি পরীক্ষা", "ইউরিয়া ব্রেথ টেস্ট", "স্টুল অ্যান্টিজেন"],
    bodySystems: ["digestive", "infectious"],
    specialties: ["Gastroenterology", "Medicine & Diabetology"],
    summary: "An overview of breath, stool, blood and selected tissue tests used to look for H. pylori.",
    keyPoints: ["H. pylori tests use different sample types and methods.", "Breath and stool tests are commonly used.", "Some medicines can affect test results and preparation instructions.", "A blood antibody result may not distinguish current from past infection."],
    whatItMeasures: "Depending on the method, testing may detect H. pylori antigens, genetic material or antibodies, or identify the organism in a tissue sample. Breath and stool tests are commonly used for selected clinical questions.",
    whyOrdered: "A clinician may request H. pylori testing when investigating certain persistent upper-digestive symptoms or checking whether a previously identified infection has cleared.",
    whatToExpect: "The test may involve a breath sample, stool sample, blood sample or a tissue sample collected during an endoscopic examination. The clinic explains which method has been selected.",
    preparation: "Some medicines and food or drink restrictions can affect particular H. pylori tests. Ask the clinician for the exact preparation instructions; never stop prescribed medicine without their advice.",
    limitations: "Different test methods answer different questions. A blood antibody test may remain positive after an earlier infection, while other tests may be affected by recent medicines. Results need professional interpretation.",
    sources: [{ title: "Helicobacter pylori (H. pylori) Tests", publisher: "MedlinePlus, U.S. National Library of Medicine", url: "https://medlineplus.gov/lab-tests/helicobacter-pylori-h-pylori-tests/" }],
    relatedSlugs: ["liver-function-tests", "fecal-occult-blood-test"]
  },
  {
    slug: "stool-ova-and-parasite-test",
    title: "Stool Ova and Parasite (O&P) Test",
    titleBn: "মলের ওভা ও প্যারাসাইট (O&P) পরীক্ষা",
    aliases: ["O&P test", "stool parasite test", "ova and parasite examination", "fecal parasite test"],
    aliasesBn: ["মলের পরজীবী পরীক্ষা", "ওঅ্যান্ডপি পরীক্ষা", "কৃমি ও ডিম পরীক্ষা"],
    bodySystems: ["digestive", "infectious"],
    specialties: ["Gastroenterology", "Microbiology", "Infectious Disease"],
    summary: "A laboratory examination of a stool sample for intestinal parasites and their eggs.",
    keyPoints: ["The test looks for selected intestinal parasites and eggs.", "A stool sample is examined in a laboratory.", "More than one sample may sometimes be requested.", "A negative result does not always exclude infection."],
    whatItMeasures: "The laboratory examines a stool sample, often using microscopy, to look for intestinal parasites and their eggs. The exact methods depend on the suspected organism and laboratory.",
    whyOrdered: "A clinician may request O&P testing when symptoms or exposure history raise concern about an intestinal parasite. It may be considered with other stool tests.",
    whatToExpect: "The testing service provides a sample container and instructions. The sample is examined by laboratory staff; sometimes more than one sample is requested on different days.",
    preparation: "Follow the laboratory's sample-collection and return instructions. Ask whether any medicines or other factors could affect the test and do not stop prescribed treatment without professional advice.",
    limitations: "Parasites may not be present in every sample, so one negative result may not answer every clinical question. Other tests may be needed depending on symptoms and exposure history.",
    sources: [{ title: "Ova and Parasite Test", publisher: "MedlinePlus, U.S. National Library of Medicine", url: "https://medlineplus.gov/lab-tests/ova-and-parasite-test/" }],
    relatedSlugs: ["fecal-occult-blood-test", "calprotectin-stool-test"]
  },
  {
    slug: "malaria-diagnostic-test",
    title: "Malaria Diagnostic Tests",
    titleBn: "ম্যালেরিয়া নির্ণয়ের পরীক্ষা",
    aliases: ["malaria blood test", "malaria smear", "malaria rapid diagnostic test", "RDT"],
    aliasesBn: ["ম্যালেরিয়া পরীক্ষা", "ম্যালেরিয়া রক্ত পরীক্ষা", "ম্যালেরিয়া আরডিটি"],
    bodySystems: ["blood", "infectious"],
    specialties: ["Infectious Disease", "Haematology", "Medicine & Diabetology"],
    summary: "An overview of blood tests used by healthcare teams to look for malaria parasites.",
    keyPoints: ["Malaria testing uses a blood sample.", "Microscopy and rapid diagnostic tests are common methods.", "A rapid test may not identify every detail needed for clinical care.", "A negative result may not exclude malaria in every circumstance."],
    whatItMeasures: "Malaria tests look for malaria parasites or parasite-related proteins in blood. Common methods include examining a blood film under a microscope and using a rapid diagnostic test.",
    whyOrdered: "A clinician may request malaria testing when symptoms and exposure history make malaria a possibility. The decision depends on the person's location, travel and clinical assessment.",
    whatToExpect: "A healthcare professional collects a blood sample. The laboratory may examine a blood film, use a rapid test, or request additional testing according to the clinical situation.",
    preparation: "There is generally no special preparation, but tell the clinician about symptoms, recent travel and relevant medicines. Follow the instructions given by the testing service.",
    limitations: "Different methods provide different information. A rapid test may need microscopy or other testing, and parasite levels can vary over time. A negative result must be interpreted by a clinician when concern remains.",
    sources: [
      { title: "Malaria Tests", publisher: "MedlinePlus, U.S. National Library of Medicine", url: "https://medlineplus.gov/lab-tests/malaria-tests/" },
      { title: "Clinical Testing and Diagnosis for Malaria", publisher: "U.S. Centers for Disease Control and Prevention", url: "https://www.cdc.gov/malaria/hcp/diagnosis-testing/index.html" }
    ],
    relatedSlugs: ["complete-blood-count-cbc", "reticulocyte-count-test"]
  },
  {
    slug: "dengue-diagnostic-test",
    title: "Dengue Diagnostic Tests",
    titleBn: "ডেঙ্গু নির্ণয়ের পরীক্ষা",
    aliases: ["dengue NS1", "dengue PCR", "dengue IgM", "dengue antibody test"],
    aliasesBn: ["ডেঙ্গু এনএস১", "ডেঙ্গু পিসিআর", "ডেঙ্গু আইজিএম"],
    bodySystems: ["infectious", "immune"],
    specialties: ["Infectious Disease", "Medicine & Diabetology", "Paediatrics"],
    summary: "An introduction to blood tests that detect dengue virus material or the body's antibody response.",
    keyPoints: ["Different dengue tests are useful at different stages of illness.", "Molecular and NS1 antigen tests may be used early.", "Antibody tests become more useful later in the illness.", "A negative early test does not always rule out dengue."],
    whatItMeasures: "Dengue testing may look for viral genetic material using a molecular test, the NS1 antigen, or antibodies such as IgM. The selected test depends partly on the time since symptoms began.",
    whyOrdered: "A clinician may request dengue testing when symptoms and local exposure make dengue a possibility. Test selection and timing are based on clinical assessment and local guidance.",
    whatToExpect: "A healthcare professional collects a blood sample. The laboratory performs the selected molecular, antigen or antibody test and reports the result.",
    preparation: "Special preparation is not usually needed. Tell the clinician when symptoms began and follow the testing service's instructions. Do not delay clinical assessment while waiting to arrange a test.",
    limitations: "A negative result can occur when testing is done outside the useful detection window or when the amount of virus or antibody is below the test's detection limit. Some antibody tests can cross-react with related viruses.",
    sources: [
      { title: "Dengue Fever Test", publisher: "MedlinePlus, U.S. National Library of Medicine", url: "https://medlineplus.gov/lab-tests/dengue-fever-test/" },
      { title: "Clinical Testing Guidance for Dengue", publisher: "U.S. Centers for Disease Control and Prevention", url: "https://www.cdc.gov/dengue/hcp/diagnosis-testing/" }
    ],
    relatedSlugs: ["complete-blood-count-cbc", "c-reactive-protein-crp-test"]
  },
  {
    slug: "tuberculosis-screening-test",
    title: "Tuberculosis (TB) Screening Tests",
    titleBn: "যক্ষ্মা (টিবি) স্ক্রিনিং পরীক্ষা",
    aliases: ["TB test", "IGRA", "tuberculin skin test", "Mantoux test", "TB blood test"],
    aliasesBn: ["টিবি পরীক্ষা", "যক্ষ্মা পরীক্ষা", "ম্যানটুক্স পরীক্ষা"],
    bodySystems: ["respiratory", "infectious", "immune"],
    specialties: ["Pulmonology", "Infectious Disease", "Medicine & Diabetology"],
    summary: "An overview of blood and skin tests used to identify TB infection and why further assessment may be needed.",
    keyPoints: ["TB infection screening can use a blood test or a skin test.", "A positive screening test does not by itself distinguish inactive infection from active TB disease.", "Further assessment may include imaging or sputum tests.", "BCG vaccination can affect interpretation of a skin test."],
    whatItMeasures: "TB blood tests (IGRAs) measure an immune response to TB-related proteins. A TB skin test measures the skin response to a small amount of testing material placed under the skin by a healthcare professional.",
    whyOrdered: "Testing may be considered after exposure, with selected symptoms or risk factors, or as part of a health assessment. The clinician selects the method based on age, vaccination history and local guidance.",
    whatToExpect: "A blood test requires a blood sample. A skin test requires a clinic visit and a return visit for a trained professional to read the reaction. The testing service explains the selected method.",
    preparation: "Tell the healthcare professional about previous TB tests, TB treatment and BCG vaccination. Follow the appointment instructions, including any required return visit for a skin test.",
    limitations: "A positive screening result indicates TB infection but does not establish whether disease is active. A negative result may not exclude TB disease in someone with symptoms or recent exposure; additional clinical tests may be needed.",
    sources: [
      { title: "Testing for Tuberculosis", publisher: "U.S. Centers for Disease Control and Prevention", url: "https://www.cdc.gov/tb/testing/" },
      { title: "Testing for Tuberculosis: Blood Test", publisher: "U.S. Centers for Disease Control and Prevention", url: "https://www.cdc.gov/tb/testing/blood-test.html" }
    ],
    relatedSlugs: ["chest-x-ray", "sputum-culture-test"]
  },
  {
    slug: "calprotectin-stool-test",
    title: "Calprotectin Stool Test",
    titleBn: "মলের ক্যালপ্রোটেকটিন পরীক্ষা",
    aliases: ["fecal calprotectin", "stool calprotectin", "FC test"],
    aliasesBn: ["ফিকাল ক্যালপ্রোটেকটিন", "মল ক্যালপ্রোটেকটিন"],
    bodySystems: ["digestive", "immune"],
    specialties: ["Gastroenterology", "Paediatrics"],
    summary: "A stool test that measures a protein associated with inflammation in the intestines.",
    keyPoints: ["The test measures calprotectin in stool.", "It can help assess intestinal inflammation.", "It may help distinguish inflammatory bowel disease from non-inflammatory conditions.", "It cannot identify the exact cause of inflammation by itself."],
    whatItMeasures: "The test measures calprotectin, a protein released by certain white blood cells. Higher amounts in stool can be associated with inflammation in the intestines.",
    whyOrdered: "A clinician may request the test when assessing persistent or recurring digestive symptoms or monitoring a known inflammatory bowel condition. It may be used with other stool tests.",
    whatToExpect: "The test uses a stool sample collected according to the laboratory's instructions. The laboratory measures calprotectin and reports the result.",
    preparation: "Ask the clinician whether any medicines could affect the result. Do not stop pain relievers, acid-reducing medicines or other prescribed treatments unless the clinician specifically advises it.",
    limitations: "Calprotectin can indicate intestinal inflammation but cannot diagnose its cause. Some medicines and other conditions can affect results, and a low result does not exclude every bowel condition.",
    sources: [{ title: "Calprotectin Stool Test", publisher: "MedlinePlus, U.S. National Library of Medicine", url: "https://medlineplus.gov/lab-tests/calprotectin-stool-test/" }],
    relatedSlugs: ["stool-ova-and-parasite-test", "fecal-occult-blood-test"]
  },
  {
    slug: "procalcitonin-blood-test",
    title: "Procalcitonin Blood Test",
    titleBn: "প্রোক্যালসিটোনিন রক্ত পরীক্ষা",
    aliases: ["PCT test", "procalcitonin level", "sepsis marker"],
    aliasesBn: ["পিসিটি পরীক্ষা", "প্রোক্যালসিটোনিন লেভেল"],
    bodySystems: ["immune", "infectious"],
    specialties: ["Critical Care", "Infectious Disease", "Medicine & Diabetology"],
    summary: "A blood test that measures procalcitonin and may support assessment of a serious systemic infection.",
    keyPoints: ["Procalcitonin is usually present at low levels in blood.", "Levels may rise with serious bacterial infection.", "The test is mainly used in selected hospital assessments.", "It cannot identify the organism or replace clinical assessment."],
    whatItMeasures: "The test measures procalcitonin, a protein that can increase in the bloodstream during some serious bacterial infections. It is one of several pieces of information used in clinical assessment.",
    whyOrdered: "A clinician may request the test when assessing a seriously ill person for a systemic infection or monitoring a selected hospital-care pathway.",
    whatToExpect: "A healthcare professional collects a blood sample and the laboratory measures procalcitonin. The result is considered alongside examination, cultures and other investigations.",
    preparation: "Special preparation is not usually required, but follow instructions from the treating team. This test is generally requested as part of clinical care rather than as a self-directed screening test.",
    limitations: "Procalcitonin does not identify the specific bacteria and can be affected by some non-infectious conditions. It cannot diagnose or exclude sepsis on its own and must not delay urgent medical assessment.",
    sources: [{ title: "Procalcitonin Test", publisher: "MedlinePlus, U.S. National Library of Medicine", url: "https://medlineplus.gov/lab-tests/procalcitonin-test/" }],
    relatedSlugs: ["blood-culture-test", "c-reactive-protein-crp-test"]
  }
];

export const ARTICLES_BATCH8: Article[] = entries.map((entry) => ({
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
  status: "DRAFT",
  publishedAt: "2026-12-01",
  updatedAt: "2026-12-01",
  reviewedAt: null,
  sources: entry.sources,
  relatedSlugs: entry.relatedSlugs ?? [],
  emergencyNote: null
}));
