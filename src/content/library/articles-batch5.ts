import type { Article, ContentSource } from "../types";
import { CONTENT_AUTHOR } from "../types";

/**
 * Medical tests and imaging batch 5.
 * Patient-friendly educational drafts only. Keep unpublished until editorial
 * and qualified clinical review are complete.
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
  slug: string;
  title: string;
  titleBn: string;
  aliases: string[];
  aliasesBn: string[];
  bodySystems: string[];
  specialties: string[];
  summary: string; summaryBn?: string | null;
  keyPoints: string[]; keyPointsBn?: string[] | null;
  whatItMeasures: string;
  whyOrdered: string;
  whatToExpect: string;
  preparation: string;
  limitations: string;
  sources: ContentSource[];
  relatedSlugs?: string[];
};

const entries: TestEntry[] = [
  {
    slug: "complete-blood-count-cbc",
    image: "/images/library/articles/complete-blood-count-cbc.png",
    imageAlt: "Illustration about complete blood count (cbc): An introduction to the complete blood count, a common laboratory test that measures several types of blood cells and related measurements.",
    imageSourceUrl: "https://github.com/psfaruk/medbriq/blob/main/public/images/library/articles/complete-blood-count-cbc.png",
    imageLicense: "CC BY 4.0",
    imageAttribution: "MedBriq Health Library — AI-generated illustrative artwork",
    imageOrigin: "PROJECT_ORIGINAL_AI",
    imageReviewStatus: "PENDING",
    title: "Complete Blood Count (CBC)",
    titleBn: "সম্পূর্ণ রক্ত গণনা (CBC)",
    aliases: ["CBC", "full blood count", "FBC", "blood cell count"],
    aliasesBn: ["সিবিসি", "কমপ্লিট ব্লাড কাউন্ট", "রক্তের কোষ গণনা"],
    bodySystems: ["blood", "immune"],
    specialties: ["Haematology", "Medicine & Diabetology"],
    summary: "An introduction to the complete blood count, a common laboratory test that measures several types of blood cells and related measurements.",
    summaryBn: "সম্পূর্ণ রক্ত পরীক্ষার (সিবিসি) পরিচিতি — এই সাধারণ ল্যাব পরীক্ষায় কয়েক ধরনের রক্তকণা ও সংশ্লিষ্ট মান মাপা হয়।",
    keyPoints: [
      "A CBC measures red blood cells, white blood cells, platelets and related values such as haemoglobin.",
      "It may be used during a check-up or to help investigate and monitor a health concern.",
      "A CBC result is one part of an assessment and does not identify a cause by itself.",
      "Preparation depends on whether other tests are ordered at the same time."
    ],
    keyPointsBn: [
      "সিবিসিতে লোহিত কণিকা, শ্বেত কণিকা, প্লেটলেট ও হিমোগ্লোবিনের মতো সংশ্লিষ্ট মান মাপা হয়।",
      "স্বাস্থ্য পরীক্ষায় বা কোনো সমস্যা খুঁজে বের করতে ও নজরে রাখতে এটি ব্যবহৃত হতে পারে।",
      "সিবিসির ফল মূল্যায়নের একটি অংশ মাত্র; একা এটি কোনো কারণ শনাক্ত করে না।",
      "প্রস্তুতি নির্ভর করে একই সঙ্গে আর কোন কোন পরীক্ষা লেখা হয়েছে তার ওপর।",
    ],
    whatItMeasures: "A CBC counts and measures different components of blood. Depending on the panel, it can include red blood cell count, white blood cell count, platelet count, haemoglobin, haematocrit and red-cell size. A differential count may provide a breakdown of white blood cell types.",
    whyOrdered: "A clinician may request a CBC as part of a general assessment or when checking concerns such as possible anaemia, infection, bleeding-related problems or changes in blood-cell levels during ongoing care.",
    whatToExpect: "A trained healthcare professional usually collects a small blood sample from a vein. The laboratory analyses the sample and reports the measured values. The collection process and any additional tests should be explained by the care team.",
    preparation: "A CBC by itself often needs no special preparation. If other tests are collected at the same visit, fasting or other instructions may apply. Follow the instructions from the ordering clinician or laboratory rather than assuming preparation is required.",
    limitations: "Values outside a laboratory reference interval do not automatically mean a disease is present, and values within range do not rule out every condition. Age, health history, medicines and other factors can affect interpretation.",
    sources: [
      { title: "Complete Blood Count (CBC)", publisher: "MedlinePlus, U.S. National Library of Medicine", url: "https://medlineplus.gov/lab-tests/complete-blood-count-cbc/" },
      { title: "How to Understand Your Lab Results", publisher: "MedlinePlus, U.S. National Library of Medicine", url: "https://medlineplus.gov/lab-tests/how-to-understand-your-lab-results/" }
    ],
    relatedSlugs: ["understanding-chronic-kidney-disease"]
  },
  {
    slug: "hemoglobin-a1c-test",
    image: "/images/library/articles/hemoglobin-a1c-test.png",
    imageAlt: "Illustration about hemoglobin a1c (hba1c) test: A plain-language guide to the HbA1c blood test and how it gives clinicians information about average blood glucose over time.",
    imageSourceUrl: "https://github.com/psfaruk/medbriq/blob/main/public/images/library/articles/hemoglobin-a1c-test.png",
    imageLicense: "CC BY 4.0",
    imageAttribution: "MedBriq Health Library — AI-generated illustrative artwork",
    imageOrigin: "PROJECT_ORIGINAL_AI",
    imageReviewStatus: "PENDING",
    title: "Hemoglobin A1C (HbA1c) Test",
    titleBn: "হিমোগ্লোবিন A1C (HbA1c) পরীক্ষা",
    aliases: ["HbA1c", "A1C", "glycated haemoglobin", "glycated hemoglobin"],
    aliasesBn: ["এইচবিএ১সি", "এ১সি", "গ্লাইকেটেড হিমোগ্লোবিন"],
    bodySystems: ["endocrine", "metabolic"],
    specialties: ["Endocrinology", "Medicine & Diabetology"],
    summary: "A plain-language guide to the HbA1c blood test and how it gives clinicians information about average blood glucose over time.",
    summaryBn: "এইচবিএ১সি রক্ত পরীক্ষার সহজ নির্দেশিকা — এটি চিকিৎসকদের দীর্ঘ সময়ের গড় রক্তে গ্লুকোজের তথ্য কীভাবে দেয়।",
    keyPoints: [
      "HbA1c measures the proportion of haemoglobin with glucose attached to it.",
      "It provides an estimate of average blood glucose over roughly the previous two to three months.",
      "It is used in diabetes assessment and monitoring, alongside other clinical information.",
      "Some conditions affecting red blood cells can influence how the result is interpreted."
    ],
    keyPointsBn: [
      "এইচবিএ১সি মাপে কত অংশ হিমোগ্লোবিনের সঙ্গে গ্লুকোজ যুক্ত রয়েছে।",
      "এটি আনুমানিক আগের দুই-তিন মাসের গড় রক্ত গ্লুকোজের ধারণা দেয়।",
      "ডায়াবেটিস নির্ণয় ও পর্যবেক্ষণে এটি ব্যবহৃত হয়, অন্য তথ্যের পাশাপাশি।",
      "লোহিত কণিকাকে প্রভাবিত করা কিছু অবস্থা ফলাফলের ব্যাখ্যাকে প্রভাবিত করতে পারে।",
    ],
    whatItMeasures: "The test measures glycated haemoglobin: haemoglobin in red blood cells that has glucose attached. Because red blood cells circulate for a period of time, the result reflects a longer-term pattern rather than only the glucose level at the moment the sample is taken.",
    whyOrdered: "A clinician may request HbA1c when assessing the possibility of diabetes or monitoring glucose patterns in someone already receiving diabetes care. It is interpreted with symptoms, history and any other relevant tests.",
    whatToExpect: "A blood sample is collected and analysed by a laboratory or an approved testing service. The result is reported as a percentage or in another recognised unit, depending on the laboratory.",
    preparation: "Fasting is generally not needed for an HbA1c test alone. If it is combined with another test, the other test may have separate preparation instructions. Confirm the plan with the ordering clinician.",
    limitations: "HbA1c is not a direct measurement of glucose at one particular moment. Some forms of anaemia, haemoglobin variants, recent blood loss or transfusion, pregnancy and other conditions can affect interpretation. A clinician decides whether another test is needed.",
    sources: [
      { title: "Diabetes Tests", publisher: "MedlinePlus, U.S. National Library of Medicine", url: "https://medlineplus.gov/lab-tests/diabetes-tests/" },
      { title: "How to Understand Your Lab Results", publisher: "MedlinePlus, U.S. National Library of Medicine", url: "https://medlineplus.gov/lab-tests/how-to-understand-your-lab-results/" }
    ],
    relatedSlugs: ["understanding-high-blood-pressure", "understanding-chronic-kidney-disease"]
  },
  {
    slug: "fasting-blood-glucose-test",
    image: "/images/library/articles/fasting-blood-glucose-test.png",
    imageAlt: "Illustration about fasting blood glucose test: An overview of the fasting blood glucose test, which measures blood sugar after a clinician-directed period without food.",
    imageSourceUrl: "https://github.com/psfaruk/medbriq/blob/main/public/images/library/articles/fasting-blood-glucose-test.png",
    imageLicense: "CC BY 4.0",
    imageAttribution: "MedBriq Health Library — AI-generated illustrative artwork",
    imageOrigin: "PROJECT_ORIGINAL_AI",
    imageReviewStatus: "PENDING",
    title: "Fasting Blood Glucose Test",
    titleBn: "খালি পেটে রক্তের গ্লুকোজ পরীক্ষা",
    aliases: ["fasting glucose", "fasting blood sugar", "FBS", "fasting plasma glucose", "FPG"],
    aliasesBn: ["ফাস্টিং ব্লাড সুগার", "এফবিএস", "খালি পেটের সুগার"],
    bodySystems: ["endocrine", "metabolic"],
    specialties: ["Endocrinology", "Medicine & Diabetology"],
    summary: "An overview of the fasting blood glucose test, which measures blood sugar after a clinician-directed period without food.",
    summaryBn: "খালি পেটের রক্ত গ্লুকোজ পরীক্ষার পরিচিতি — চিকিৎসকের নির্দেশ অনুযায়ী নির্দিষ্ট সময় না খেয়ে থেকে রক্তে চিনির মাত্রা মাপা হয়।",
    keyPoints: [
      "The test measures glucose in a blood sample after a specified fasting period.",
      "It may be used to screen for or assess diabetes and related glucose concerns.",
      "Not every blood glucose test requires fasting.",
      "Follow the exact preparation advice given for the test that was ordered."
    ],
    keyPointsBn: [
      "নির্দিষ্ট সময় খালি পেটে থাকার পর রক্তের নমুনায় গ্লুকোজ মাপা হয়।",
      "ডায়াবেটিস ও সংশ্লিষ্ট গ্লুকোজ সমস্যা খুঁজে বের করতে বা মূল্যায়নে এটি ব্যবহৃত হতে পারে।",
      "সব রক্ত গ্লুকোজ পরীক্ষায় খালি পেট থাকতে হয় না।",
      "যে পরীক্ষা লেখা হয়েছে, তার জন্য দেওয়া প্রস্তুতির নির্দেশনা হুবহু মেনে চলুন।",
    ],
    whatItMeasures: "The test measures the amount of glucose in blood after a period without food. It is one of several ways clinicians assess blood glucose; other options include HbA1c, random glucose and an oral glucose tolerance test.",
    whyOrdered: "A clinician may request this test as part of an assessment for diabetes or to review glucose regulation. The reason for testing and the need for repeat testing depend on the person's clinical context.",
    whatToExpect: "A blood sample is usually collected from a vein and sent to a laboratory. The laboratory reports the glucose measurement for the sample collected at that time.",
    preparation: "The word fasting in the test name means preparation is required, but the exact duration and permitted drinks must come from the ordering clinician or laboratory. Do not independently stop prescribed medicines or change a usual care plan for the test.",
    limitations: "A single result is not a complete health assessment. Recent illness, stress, medicines, preparation and sample timing may affect glucose. Clinicians may repeat or combine tests before making a diagnosis.",
    sources: [
      { title: "Diabetes Tests", publisher: "MedlinePlus, U.S. National Library of Medicine", url: "https://medlineplus.gov/lab-tests/diabetes-tests/" },
      { title: "Fasting for a Blood Test", publisher: "MedlinePlus, U.S. National Library of Medicine", url: "https://medlineplus.gov/lab-tests/fasting-for-a-blood-test/" }
    ],
    relatedSlugs: ["hemoglobin-a1c-test"]
  },
  {
    slug: "lipid-profile-cholesterol-test",
    image: "/images/library/articles/lipid-profile-cholesterol-test.png",
    imageAlt: "Illustration about lipid profile (cholesterol test): A patient-friendly explanation of a lipid profile, a group of blood measurements used to understand cholesterol and triglyceride levels.",
    imageSourceUrl: "https://github.com/psfaruk/medbriq/blob/main/public/images/library/articles/lipid-profile-cholesterol-test.png",
    imageLicense: "CC BY 4.0",
    imageAttribution: "MedBriq Health Library — AI-generated illustrative artwork",
    imageOrigin: "PROJECT_ORIGINAL_AI",
    imageReviewStatus: "PENDING",
    title: "Lipid Profile (Cholesterol Test)",
    titleBn: "লিপিড প্রোফাইল বা কোলেস্টেরল পরীক্ষা",
    aliases: ["lipid panel", "cholesterol test", "lipid profile", "triglycerides"],
    aliasesBn: ["লিপিড প্যানেল", "কোলেস্টেরল পরীক্ষা", "ট্রাইগ্লিসারাইড"],
    bodySystems: ["cardiovascular", "metabolic"],
    specialties: ["Cardiology", "Medicine & Diabetology"],
    summary: "A patient-friendly explanation of a lipid profile, a group of blood measurements used to understand cholesterol and triglyceride levels.",
    summaryBn: "লিপিড প্রোফাইলের সহজ ব্যাখ্যা — কোলেস্টেরল ও ট্রাইগ্লিসারাইডের মাত্রা বুঝতে ব্যবহৃত রক্তের একদল পরীক্ষা।",
    keyPoints: [
      "A lipid profile commonly reports total cholesterol, LDL, HDL and triglycerides.",
      "The results help clinicians assess cardiovascular risk in the wider context of health.",
      "Fasting requirements vary with the test and the reason it was ordered.",
      "A result should not be interpreted in isolation or used to change medicines without clinical advice."
    ],
    keyPointsBn: [
      "লিপিড প্রোফাইলে সাধারণত মোট কোলেস্টেরল, LDL, HDL ও ট্রাইগ্লিসারাইডের মান থাকে।",
      "ফলাফল স্বাস্থ্যের বৃহত্তর প্রেক্ষাপটে হৃদরোগের ঝুঁকি মূল্যায়নে চিকিৎসকদের সাহায্য করে।",
      "খালি পেটে থাকতে হবে কি না, তা পরীক্ষা ও তা লেখার কারণের ওপর নির্ভর করে।",
      "ফলাফল একা ব্যাখ্যা করা উচিত নয়, আর চিকিৎসকের পরামর্শ ছাড়া ওষুধ বদলাতে তা ব্যবহার করা উচিত নয়।",
    ],
    whatItMeasures: "A lipid profile measures fats in the blood. Common components include total cholesterol, low-density lipoprotein (LDL), high-density lipoprotein (HDL) and triglycerides. The exact panel can vary between laboratories.",
    whyOrdered: "A clinician may request the test to assess cardiovascular risk, review an existing health concern or monitor changes over time. The result is considered alongside age, medical history and other risk factors.",
    whatToExpect: "A blood sample is collected and analysed. The report lists the lipid measurements and may include calculated values. The laboratory should explain any sample or reporting limitations.",
    preparation: "Some lipid tests can be performed without fasting, while a clinician may request fasting in particular circumstances. Follow the specific laboratory instructions; do not assume that every lipid profile requires the same preparation.",
    limitations: "Cholesterol values are only one part of cardiovascular risk assessment. Recent food intake, illness, medicines and other factors may affect some measurements. Reference ranges and treatment decisions are individual clinical matters.",
    sources: [
      { title: "Cholesterol Levels", publisher: "MedlinePlus, U.S. National Library of Medicine", url: "https://medlineplus.gov/lab-tests/cholesterol-levels/" },
      { title: "Fasting for a Blood Test", publisher: "MedlinePlus, U.S. National Library of Medicine", url: "https://medlineplus.gov/lab-tests/fasting-for-a-blood-test/" }
    ],
    relatedSlugs: ["understanding-high-blood-pressure", "understanding-heart-attack"]
  },
  {
    slug: "serum-creatinine-and-egfr-test",
    image: "/images/library/articles/serum-creatinine-and-egfr-test.png",
    imageAlt: "Illustration about serum creatinine and egfr: An introduction to creatinine and eGFR, two related measurements clinicians use when assessing kidney filtration.",
    imageSourceUrl: "https://github.com/psfaruk/medbriq/blob/main/public/images/library/articles/serum-creatinine-and-egfr-test.png",
    imageLicense: "CC BY 4.0",
    imageAttribution: "MedBriq Health Library — AI-generated illustrative artwork",
    imageOrigin: "PROJECT_ORIGINAL_AI",
    imageReviewStatus: "PENDING",
    title: "Serum Creatinine and eGFR",
    titleBn: "সিরাম ক্রিয়েটিনিন ও eGFR পরীক্ষা",
    aliases: ["creatinine test", "serum creatinine", "eGFR", "estimated glomerular filtration rate", "kidney function test"],
    aliasesBn: ["ক্রিয়েটিনিন", "ইজিএফআর", "কিডনি ফাংশন টেস্ট"],
    bodySystems: ["renal", "urinary"],
    specialties: ["Nephrology", "Medicine & Diabetology"],
    summary: "An introduction to creatinine and eGFR, two related measurements clinicians use when assessing kidney filtration.",
    summaryBn: "ক্রিয়েটিনিন ও eGFR-এর পরিচিতি — কিডনির ফিল্টার করার ক্ষমতা মূল্যায়নে চিকিৎসকরা যে দুটি সম্পর্কিত মাপ ব্যবহার করেন।",
    keyPoints: [
      "Creatinine is a waste product that is normally filtered from blood by the kidneys.",
      "eGFR is an estimate calculated using creatinine and other information.",
      "Clinicians interpret results over time and alongside urine tests and health history.",
      "One creatinine or eGFR result does not provide a complete diagnosis."
    ],
    keyPointsBn: [
      "ক্রিয়েটিনিন একটি বর্জ্য পদার্থ, যা স্বাভাবিক অবস্থায় কিডনি রক্ত থেকে ফিল্টার করে বাইরে পাঠায়।",
      "eGFR হলো ক্রিয়েটিনিন ও অন্যান্য তথ্য ব্যবহার করে হিসাব করা একটি আনুমানিক মান।",
      "চিকিৎসকরা সময়ের সঙ্গে সঙ্গে, প্রস্রাব পরীক্ষা ও স্বাস্থ্য-ইতিহাস মিলিয়ে ফলাফলের ব্যাখ্যা দেন।",
      "একবারের ক্রিয়েটিনিন বা eGFR ফল পূর্ণাঙ্গ রোগ নির্ণয় দেয় না।",
    ],
    whatItMeasures: "A serum creatinine test measures creatinine in blood. The estimated glomerular filtration rate (eGFR) uses creatinine and additional information in a calculation to estimate how well the kidneys filter blood. The report may show both values.",
    whyOrdered: "These measurements may be requested during a general assessment, when kidney health is a concern, or when monitoring a known kidney condition or a medicine that may affect kidney function.",
    whatToExpect: "A blood sample is collected and analysed. The laboratory may calculate eGFR automatically. The clinician reviews the result with previous measurements, urine findings and the person's wider health context.",
    preparation: "Preparation varies depending on whether creatinine is part of a larger panel. Some circumstances may require specific instructions. Ask the laboratory or clinician and do not change medicines or diet unless they specifically advise it.",
    limitations: "Creatinine can be influenced by muscle mass, diet, activity and other factors. eGFR is an estimate, not a direct measurement. Trends and other tests are often needed to understand kidney health.",
    sources: [
      { title: "Creatinine Test", publisher: "MedlinePlus, U.S. National Library of Medicine", url: "https://medlineplus.gov/lab-tests/creatinine-test/" },
      { title: "Kidney disease", publisher: "World Health Organization", url: "https://www.who.int/news-room/fact-sheets/detail/kidney-disease" }
    ],
    relatedSlugs: ["understanding-chronic-kidney-disease"]
  },
  {
    slug: "urine-albumin-creatinine-ratio-uacr",
    image: "/images/library/articles/urine-albumin-creatinine-ratio-uacr.png",
    imageAlt: "Illustration about urine albumin-to-creatinine ratio (uacr): A guide to the urine albumin-to-creatinine ratio, a test that checks for albumin in urine as one marker of kidney health.",
    imageSourceUrl: "https://github.com/psfaruk/medbriq/blob/main/public/images/library/articles/urine-albumin-creatinine-ratio-uacr.png",
    imageLicense: "CC BY 4.0",
    imageAttribution: "MedBriq Health Library — AI-generated illustrative artwork",
    imageOrigin: "PROJECT_ORIGINAL_AI",
    imageReviewStatus: "PENDING",
    title: "Urine Albumin-to-Creatinine Ratio (UACR)",
    titleBn: "প্রস্রাবের অ্যালবুমিন-ক্রিয়েটিনিন অনুপাত (UACR)",
    aliases: ["UACR", "ACR urine test", "urine albumin creatinine ratio", "microalbumin creatinine ratio"],
    aliasesBn: ["ইউএসিআর", "ইউরিন অ্যালবুমিন", "মাইক্রোঅ্যালবুমিন পরীক্ষা"],
    bodySystems: ["renal", "urinary"],
    specialties: ["Nephrology", "Medicine & Diabetology"],
    summary: "A guide to the urine albumin-to-creatinine ratio, a test that checks for albumin in urine as one marker of kidney health.",
    summaryBn: "প্রস্রাবে অ্যালবুমিন-ক্রিয়েটিনিন অনুপাতের (UACR) নির্দেশিকা — কিডনির স্বাস্থ্যের একটি নির্দেশক হিসেবে প্রস্রাবে অ্যালবুমিন দেখা হয়।",
    keyPoints: [
      "The test compares albumin with creatinine in a urine sample.",
      "Higher-than-expected albumin may be a sign that kidney filters are affected.",
      "Temporary factors can influence a result, so repeat testing may be considered.",
      "A clinician interprets the result with blood tests and the person's health history."
    ],
    keyPointsBn: [
      "পরীক্ষায় প্রস্রাবের নমুনায় অ্যালবুমিনের সঙ্গে ক্রিয়েটিনিনের তুলনা করা হয়।",
      "প্রত্যাশার চেয়ে বেশি অ্যালবুমিন কিডনির ফিল্টার ক্ষতিগ্রস্ত হওয়ার আভাস হতে পারে।",
      "সাময়িক কারণও ফলাফল বদলে দিতে পারে, তাই পরীক্ষা আবার করার কথা ভাবা হতে পারে।",
      "চিকিৎসক রক্ত পরীক্ষা ও রোগীর স্বাস্থ্য-ইতিহাসের সঙ্গে মিলিয়ে ফলাফলের ব্যাখ্যা দেন।",
    ],
    whatItMeasures: "The test measures albumin, a blood protein, and creatinine in urine, then reports their ratio. The ratio helps account for how concentrated or diluted a urine sample is.",
    whyOrdered: "A clinician may request UACR when checking kidney health, including in people with conditions associated with kidney disease. It is often considered together with blood creatinine and eGFR.",
    whatToExpect: "The person provides a urine sample using the laboratory's instructions. Some services use a single sample; other collection arrangements may be requested depending on the clinical question.",
    preparation: "Follow the laboratory's sample collection instructions. Recent strenuous exercise, fever, urinary infection or other temporary circumstances may affect albumin measurements. Ask the clinician whether the timing of the sample matters.",
    limitations: "An abnormal result may need confirmation because temporary changes can occur. UACR alone does not diagnose the cause or stage of a kidney problem; clinicians consider repeat results and other information.",
    sources: [
      { title: "Microalbumin Creatinine Ratio", publisher: "MedlinePlus, U.S. National Library of Medicine", url: "https://medlineplus.gov/lab-tests/microalbumin-creatinine-ratio/" },
      { title: "Creatinine Test", publisher: "MedlinePlus, U.S. National Library of Medicine", url: "https://medlineplus.gov/lab-tests/creatinine-test/" }
    ],
    relatedSlugs: ["understanding-chronic-kidney-disease", "serum-creatinine-and-egfr-test"]
  },
  {
    slug: "chest-x-ray",
    image: "/images/library/articles/chest-x-ray.png",
    imageAlt: "Illustration about chest x-ray: An accessible overview of chest X-rays and how clinicians use these images to examine structures inside the chest.",
    imageSourceUrl: "https://github.com/psfaruk/medbriq/blob/main/public/images/library/articles/chest-x-ray.png",
    imageLicense: "CC BY 4.0",
    imageAttribution: "MedBriq Health Library — AI-generated illustrative artwork",
    imageOrigin: "PROJECT_ORIGINAL_AI",
    imageReviewStatus: "PENDING",
    title: "Chest X-ray",
    titleBn: "বুকের এক্স-রে",
    aliases: ["chest radiograph", "CXR", "chest xray", "radiography"],
    aliasesBn: ["চেস্ট এক্সরে", "বুকের রেডিওগ্রাফ"],
    bodySystems: ["respiratory", "cardiovascular"],
    specialties: ["Radiology", "Pulmonology", "Emergency Medicine"],
    summary: "An accessible overview of chest X-rays and how clinicians use these images to examine structures inside the chest.",
    summaryBn: "বুকের এক্স-রে নিয়ে সহজ ধারণা — চিকিৎসকরা কীভাবে এই ছবি দেখে বুকের ভেতরের অঙ্গ-প্রতঙ্গ পরীক্ষা করেন।",
    keyPoints: [
      "A chest X-ray uses a small amount of ionising radiation to create an image.",
      "It can show the lungs, heart size, some bones and parts of the chest.",
      "It does not show every condition and may be combined with other tests.",
      "Tell the imaging team about pregnancy or a possibility of pregnancy before the examination."
    ],
    keyPointsBn: [
      "বুকের এক্স-রে সামান্য পরিমাণ আয়নিত বিকিরণ দিয়ে ছবি তৈরি করে।",
      "এতে ফুসফুস, হৃদযন্ত্রের আকার, কিছু হাড় ও বুকের অংশবিশেষ দেখা যায়।",
      "এটি সব অবস্থা দেখায় না এবং অন্য পরীক্ষার সঙ্গে মিলিয়ে করা হতে পারে।",
      "গর্ভবতী হলে বা সে সম্ভাবনা থাকলে পরীক্ষার আগেই ইমেজিং দলকে জানান।",
    ],
    whatItMeasures: "A chest X-ray creates images of structures in the chest, including the lungs, heart outline, ribs and diaphragm. It is an imaging examination rather than a blood test.",
    whyOrdered: "A clinician may request it to investigate symptoms or review a clinical concern involving the chest. The reason depends on the person's situation and the question the clinician wants the image to help answer.",
    whatToExpect: "A radiography professional explains the examination and positioning. The person may be asked to stand or sit near the imaging equipment and briefly hold still while the image is taken. The radiology team provides instructions for the specific service.",
    preparation: "Usually little preparation is needed, but instructions can vary. Remove items that may interfere with the image if asked, and tell the imaging team about pregnancy or a possible pregnancy before imaging.",
    limitations: "An X-ray is a two-dimensional image and cannot identify every cause of chest symptoms. Some findings need comparison with earlier images or additional assessment. A radiologist and clinician interpret it in context.",
    sources: [
      { title: "X-Rays", publisher: "MedlinePlus, U.S. National Library of Medicine", url: "https://medlineplus.gov/xrays.html" },
      { title: "Diagnostic Tests and Screenings", publisher: "MedlinePlus, U.S. National Library of Medicine", url: "https://medlineplus.gov/diagnostictestsandscreenings.html" }
    ],
    relatedSlugs: ["understanding-asthma", "understanding-copd"]
  },
  {
    slug: "computed-tomography-ct-scan",
    image: "/images/library/articles/computed-tomography-ct-scan.png",
    imageAlt: "Illustration about computed tomography (ct) scan: A patient-friendly introduction to CT scanning, which uses X-rays and computer processing to create detailed cross-sectional images.",
    imageSourceUrl: "https://github.com/psfaruk/medbriq/blob/main/public/images/library/articles/computed-tomography-ct-scan.png",
    imageLicense: "CC BY 4.0",
    imageAttribution: "MedBriq Health Library — AI-generated illustrative artwork",
    imageOrigin: "PROJECT_ORIGINAL_AI",
    imageReviewStatus: "PENDING",
    title: "Computed Tomography (CT) Scan",
    titleBn: "কম্পিউটেড টমোগ্রাফি (CT) স্ক্যান",
    aliases: ["CT scan", "computed tomography", "CAT scan", "CT imaging"],
    aliasesBn: ["সিটি স্ক্যান", "ক্যাট স্ক্যান", "কম্পিউটেড টমোগ্রাফি"],
    bodySystems: ["whole-body", "diagnostic-imaging"],
    specialties: ["Radiology", "Emergency Medicine"],
    summary: "A patient-friendly introduction to CT scanning, which uses X-rays and computer processing to create detailed cross-sectional images.",
    summaryBn: "সিটি স্ক্যানের সহজ পরিচিতি — এক্স-রে ও কম্পিউটার প্রক্রিয়াকরণ ব্যবহার করে এটি বিস্তারিত আড়াআড়ি ছবি তৈরি করে।",
    keyPoints: [
      "CT combines X-ray measurements with computer processing to create cross-sectional images.",
      "The scan may be used to examine different body regions for a specific clinical question.",
      "Some CT examinations use contrast material, while others do not.",
      "The imaging team should be told about relevant allergies, pregnancy possibility and kidney-related concerns before contrast is considered."
    ],
    keyPointsBn: [
      "সিটিতে এক্স-রের মাপ ও কম্পিউটার প্রক্রিয়াকরণ মিলিয়ে আড়াআড়ি ছবি তৈরি করা হয়।",
      "নির্দিষ্ট চিকিৎসা প্রশ্নের জন্য শরীরের বিভিন্ন অংশ পরীক্ষা করতে এই স্ক্যান করা হতে পারে।",
      "কিছু সিটি পরীক্ষায় কনট্রাস্ট ব্যবহৃত হয়, কিছুতে হয় না।",
      "কনট্রাস্ট ব্যবহারের কথা ভাবার আগেই সংশ্লিষ্ট অ্যালার্জি, গর্ভধারণের সম্ভাবনা ও কিডনি-সংক্রান্ত সমস্যা ইমেজিং দলকে জানান।",
    ],
    whatItMeasures: "A CT scanner takes multiple X-ray measurements from different angles and uses a computer to create cross-sectional images. These images can provide more detail than a standard X-ray for some clinical questions.",
    whyOrdered: "A clinician may request CT imaging when detailed pictures of an area are needed. The body region and scan protocol depend on the reason for the examination.",
    whatToExpect: "The radiology team explains the scan and whether contrast material is planned. The person generally lies on a moving table while the scanner obtains images. The team gives instructions during the appointment.",
    preparation: "Preparation depends on the body area and whether contrast is used. Follow the imaging centre's instructions and tell the team about pregnancy or possible pregnancy, previous contrast reactions, kidney problems and relevant medicines.",
    limitations: "CT uses ionising radiation. It is not the best examination for every question, and the benefits and risks are considered by the clinical team. A scan may not provide a diagnosis without symptoms, examination and other test results.",
    sources: [
      { title: "CT Scan", publisher: "MedlinePlus, U.S. National Library of Medicine", url: "https://medlineplus.gov/ctscans.html" },
      { title: "Diagnostic Tests and Screenings", publisher: "MedlinePlus, U.S. National Library of Medicine", url: "https://medlineplus.gov/diagnostictestsandscreenings.html" }
    ],
    relatedSlugs: ["understanding-stroke", "understanding-heart-attack"]
  },
  {
    slug: "ultrasound-scan",
    image: "/images/library/articles/ultrasound-scan.png",
    imageAlt: "Illustration about ultrasound scan: An overview of ultrasound imaging, which uses sound waves to create pictures of structures inside the body.",
    imageSourceUrl: "https://github.com/psfaruk/medbriq/blob/main/public/images/library/articles/ultrasound-scan.png",
    imageLicense: "CC BY 4.0",
    imageAttribution: "MedBriq Health Library — AI-generated illustrative artwork",
    imageOrigin: "PROJECT_ORIGINAL_AI",
    imageReviewStatus: "PENDING",
    title: "Ultrasound Scan",
    titleBn: "আল্ট্রাসাউন্ড পরীক্ষা",
    aliases: ["ultrasound", "sonography", "sonogram", "ultrasonography"],
    aliasesBn: ["আল্ট্রাসনোগ্রাম", "সনোগ্রাফি", "আল্ট্রাসনোগ্রাফি"],
    bodySystems: ["whole-body", "diagnostic-imaging"],
    specialties: ["Radiology", "Obstetrics & Gynaecology"],
    summary: "An overview of ultrasound imaging, which uses sound waves to create pictures of structures inside the body.",
    summaryBn: "আলট্রাসনোগ্রামের পরিচিতি — শব্দ তরঙ্গ ব্যবহার করে এটি শরীরের ভেতরের অঙ্গের ছবি তৈরি করে।",
    keyPoints: [
      "Ultrasound uses high-frequency sound waves rather than ionising radiation.",
      "Different ultrasound examinations answer different clinical questions.",
      "Some scans use gel on the skin; other examinations may use a specialised probe.",
      "Preparation varies by body area, so follow the imaging centre's instructions."
    ],
    keyPointsBn: [
      "আলট্রাসাউন্ডে আয়নিত বিকিরণ নয়, বরং উচ্চ কম্পাঙ্কের শব্দ তরঙ্গ ব্যবহৃত হয়।",
      "ভিন্ন ভিন্ন আলট্রাসনোগ্রাম ভিন্ন ভিন্ন চিকিৎসা প্রশ্নের উত্তর দেয়।",
      "কিছু পরীক্ষায় ত্বকে জেল লাগানো হয়; কিছু ক্ষেত্রে বিশেষ প্রোব ব্যবহৃত হতে পারে।",
      "শরীরের অংশ অনুযায়ী প্রস্তুতি আলাদা হয়, তাই ইমেজিং কেন্দ্রের নির্দেশনা মেনে চলুন।",
    ],
    whatItMeasures: "An ultrasound transducer sends and receives sound waves. A computer processes the returning echoes to create images of organs, tissues or blood flow, depending on the type of examination.",
    whyOrdered: "A clinician may request ultrasound to examine an organ, assess a lump, review blood flow or answer a pregnancy-related clinical question. The purpose and method depend on the body area being examined.",
    whatToExpect: "For many external scans, gel is placed on the skin and a trained professional moves a handheld transducer over the area. Some examinations use a different approach, which should be explained beforehand by the clinical team.",
    preparation: "Instructions differ. Some examinations require a full bladder or a period without food, while others need no preparation. Follow the exact instructions from the imaging centre.",
    limitations: "Ultrasound images can be affected by the body area, movement and other technical factors. It does not show every structure equally well, and additional imaging or clinical assessment may be needed.",
    sources: [
      { title: "Ultrasound", publisher: "MedlinePlus, U.S. National Library of Medicine", url: "https://medlineplus.gov/lab-tests/sonogram/" },
      { title: "Diagnostic Tests and Screenings", publisher: "MedlinePlus, U.S. National Library of Medicine", url: "https://medlineplus.gov/diagnostictestsandscreenings.html" }
    ],
    relatedSlugs: ["understanding-chronic-kidney-disease"]
  },
  {
    slug: "spirometry-breathing-test",
    image: "/images/library/articles/spirometry-breathing-test.png",
    imageAlt: "Illustration about spirometry (breathing test): A guide to spirometry, a breathing test that measures how much air a person can move and how quickly they can breathe it out.",
    imageSourceUrl: "https://github.com/psfaruk/medbriq/blob/main/public/images/library/articles/spirometry-breathing-test.png",
    imageLicense: "CC BY 4.0",
    imageAttribution: "MedBriq Health Library — AI-generated illustrative artwork",
    imageOrigin: "PROJECT_ORIGINAL_AI",
    imageReviewStatus: "PENDING",
    title: "Spirometry (Breathing Test)",
    titleBn: "স্পাইরোমেট্রি বা শ্বাস-প্রশ্বাসের পরীক্ষা",
    aliases: ["spirometry", "lung function test", "pulmonary function test", "PFT"],
    aliasesBn: ["স্পাইরোমেট্রি", "লাং ফাংশন টেস্ট", "ফুসফুসের কার্যক্ষমতা পরীক্ষা"],
    bodySystems: ["respiratory"],
    specialties: ["Pulmonology", "Medicine & Diabetology"],
    summary: "A guide to spirometry, a breathing test that measures how much air a person can move and how quickly they can breathe it out.",
    summaryBn: "স্পাইরোমেট্রির নির্দেশিকা — এই শ্বাস-পরীক্ষায় দেখা হয় কতটুকু বাতাস নেওয়া যায় এবং কত দ্রুত তা বের করা যায়।",
    keyPoints: [
      "Spirometry measures airflow and the amount of air breathed out during a test.",
      "It may help clinicians assess conditions such as asthma or COPD.",
      "The test is performed with guidance from trained staff using a mouthpiece and measuring device.",
      "Preparation and whether medicines should be taken as usual must be confirmed with the testing team."
    ],
    keyPointsBn: [
      "স্পাইরোমেট্রি পরীক্ষায় বাতাসের গতি ও বের করা বাতাসের পরিমাণ মাপা হয়।",
      "হাঁপানি বা সিওপিডি-র মতো সমস্যা মূল্যায়নে এটি চিকিৎসকদের সাহায্য করতে পারে।",
      "প্রশিক্ষিত কর্মীর নির্দেশনায়, মাউথপিস ও মাপার যন্ত্র ব্যবহার করে পরীক্ষাটি করা হয়।",
      "কীভাবে প্রস্তুতি নিতে হবে এবং ওষুধ স্বাভাবিক নিয়মে চলবে কি না — তা পরীক্ষার দলের কাছে জেনে নিন।",
    ],
    whatItMeasures: "Spirometry records measurements such as the amount of air exhaled and how quickly it is exhaled. These measurements help describe airflow and lung function; they are interpreted using appropriate reference information.",
    whyOrdered: "A clinician may request spirometry when assessing ongoing breathing symptoms or monitoring a known respiratory condition. The test is one part of the overall assessment.",
    whatToExpect: "A trained professional explains how to use the mouthpiece and asks the person to breathe into the device according to the test instructions. Several measurements may be recorded to check consistency.",
    preparation: "The testing service should explain any preparation, including whether to avoid certain activities or how to manage usual inhaled medicines before the appointment. Do not stop or change prescribed treatment unless the responsible clinician instructs you.",
    limitations: "Spirometry results depend on effort, technique, equipment quality and the person's condition on the day. A result alone does not confirm every respiratory diagnosis; clinicians consider symptoms and other findings.",
    sources: [
      { title: "Asthma", publisher: "World Health Organization", url: "https://www.who.int/news-room/fact-sheets/detail/asthma" },
      { title: "Chronic obstructive pulmonary disease (COPD)", publisher: "World Health Organization", url: "https://www.who.int/news-room/fact-sheets/detail/chronic-obstructive-pulmonary-disease-%28copd%29" },
      { title: "Lung Function Tests", publisher: "MedlinePlus, U.S. National Library of Medicine", url: "https://medlineplus.gov/lab-tests/lung-function-tests/" }
    ],
    relatedSlugs: ["understanding-asthma", "understanding-copd"]
  }
];

export const ARTICLES_BATCH5: Article[] = entries.map((entry) => ({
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
    "Ask the clinician who requested the test or the laboratory team to explain the purpose, preparation and timing of your own examination.",
    "Discuss the result with a qualified healthcare professional; do not use an isolated value or image to diagnose yourself or change treatment."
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
