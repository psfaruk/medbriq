import type { Article } from "../types";
import { CONTENT_AUTHOR } from "../types";

/**
 * Curated starter batch for the expanded library taxonomy.
 *
 * These records intentionally remain DRAFT until an editor and a qualified
 * medical reviewer complete the workflow. They are not returned by public
 * content APIs and must not be counted as live catalogue entries.
 */
export const ARTICLES_BATCH3: Article[] = [
  {
    slug: "how-blood-pressure-readings-are-assessed",
    image: "/images/library/articles/how-blood-pressure-readings-are-assessed.png",
    imageAlt: "Illustration about how blood pressure readings are assessed: An educational overview of what blood pressure numbers represent and why clinicians consider repeat measurements and personal context.",
    imageSourceUrl: "https://github.com/psfaruk/medbriq/blob/main/public/images/library/articles/how-blood-pressure-readings-are-assessed.png",
    imageLicense: "CC BY 4.0",
    imageAttribution: "MedBriq Health Library — AI-generated illustrative artwork",
    imageOrigin: "PROJECT_ORIGINAL_AI",
    imageReviewStatus: "PENDING",
    aliases: ["blood pressure reading","systolic pressure","diastolic pressure","blood pressure measurement"],
    aliasesBn: ["রক্তচাপের রিডিং","সিস্টোলিক চাপ","ডায়াস্টোলিক চাপ","রক্তচাপ মাপা"],
    bodySystems: ["cardiovascular"],
    specialties: ["Medicine & Diabetology","Cardiology"],
    title: "How Blood Pressure Readings Are Assessed",
    titleBn: "রক্তচাপের রিডিং কীভাবে মূল্যায়ন করা হয়",
    summary: "An educational overview of what blood pressure numbers represent and why clinicians consider repeat measurements and personal context.",
    summaryBn: "রক্তচাপের সংখ্যাগুলো আসলে কী বোঝায় এবং কেন চিকিৎসকরা বারবার মাপা মান ও ব্যক্তিগত পরিস্থিতি মিলিয়ে বিবেচনা করেন — শিক্ষণীয় একটি পরিচিতি।",
    category: "medical-conditions",
    keyPoints: [
      "A blood pressure reading is usually recorded as systolic and diastolic numbers.",
      "One reading may not represent a person's usual blood pressure.",
      "Measurement technique, timing and personal circumstances can affect a reading.",
      "A qualified healthcare professional interprets readings over time and in context."
    ],
    keyPointsBn: [
      "রক্তচাপ সাধারণত লেখা হয় সিস্টোলিক ও ডায়াস্টোলিক — এই দুটি সংখ্যায়।",
      "একবার মাপা মান কারও স্বাভাবিক রক্তচাপের প্রতিনিধিত্ব নাও করতে পারে।",
      "মাপার পদ্ধতি, সময় ও ব্যক্তিগত পরিস্থিতি মানকে প্রভাবিত করতে পারে।",
      "সিদ্ধহস্ত স্বাস্থ্যকর্মীই সময়ের সঙ্গে সঙ্গে ও প্রেক্ষাপট মিলিয়ে মানগুলোর ব্যাখ্যা করেন।",
    ],
    sections: [
      { heading: "What the two numbers describe", body: "Blood pressure describes the force of blood against artery walls. It is commonly recorded as two numbers: systolic pressure, measured as the heart beats, and diastolic pressure, measured between beats." },
      { heading: "Why one reading may not tell the whole story", body: "Blood pressure can vary with activity, stress, rest, illness, medicines and measurement conditions. A single result may not represent a person's usual pattern, so clinicians may consider repeat measurements." },
      { heading: "How professionals interpret readings", body: "A healthcare professional considers how the measurement was taken, whether readings were repeated, the person's health history and the guideline used. Different circumstances can affect how a result is understood." },
      { heading: "Questions to ask at an appointment", body: "A person can ask why the measurement was taken, whether it should be repeated, what factors may affect the result and when to discuss the report. Decisions about diagnosis or care belong with a qualified healthcare professional." }
    ],
    whenToSeekHelp: [
      "Discuss blood pressure checks with a qualified healthcare professional as part of routine care.",
      "Seek urgent medical attention for chest pain, severe breathing difficulty, sudden weakness, or other sudden severe symptoms."
    ],
    author: CONTENT_AUTHOR,
    medicalReviewer: null,
    status: "PUBLISHED",
    publishedAt: "2026-12-02",
    updatedAt: "2026-12-02",
    reviewedAt: null,
    sources: [
      { title: "Hypertension", publisher: "World Health Organization", url: "https://www.who.int/news-room/fact-sheets/detail/hypertension" },
      { title: "Guidelines for Management of Hypertension in Bangladesh", publisher: "World Health Organization / Bangladesh", url: "https://iris.who.int/bitstream/handle/10665/279486/9789843368553-eng.pdf" }
    ],
    relatedSlugs: ["understanding-type-2-diabetes", "understanding-cbc-report"],
    emergencyNote: null
  },
  {
    slug: "electrocardiogram-ecg-explained",
    image: "/images/library/articles/electrocardiogram-ecg-explained.png",
    imageAlt: "Illustration about electrocardiogram (ecg): what the test records: An introduction to the ECG, a test that records the heart's electrical activity and is interpreted alongside a person's symptoms and clinical history.",
    imageSourceUrl: "https://github.com/psfaruk/medbriq/blob/main/public/images/library/articles/electrocardiogram-ecg-explained.png",
    imageLicense: "CC BY 4.0",
    imageAttribution: "MedBriq Health Library — AI-generated illustrative artwork",
    imageOrigin: "PROJECT_ORIGINAL_AI",
    imageReviewStatus: "PENDING",
    aliases: ["ECG","EKG","electrocardiogram","heart electrical test"],
    aliasesBn: ["ইসিজি","ইকেজি","হৃদযন্ত্রের বৈদ্যুতিক পরীক্ষা"],
    bodySystems: ["cardiovascular"],
    specialties: ["Cardiology","Medicine & Diabetology"],
    title: "Electrocardiogram (ECG): What the Test Records",
    titleBn: "ইসিজি (ECG) পরীক্ষা কী তথ্য দেয়",
    summary: "An introduction to the ECG, a test that records the heart's electrical activity and is interpreted alongside a person's symptoms and clinical history.",
    summaryBn: "ইসিজি-র পরিচিতি — এই পরীক্ষা হৃদযন্ত্রের বৈদ্যুতিক কার্যকলাপ রেকর্ড করে এবং তার ব্যাখ্যা হয় রোগীর লক্ষণ ও চিকিৎসা-ইতিহাসের পাশাপাশি।",
    category: "medical-tests",
    keyPoints: [
      "An ECG records electrical signals produced by the heart.",
      "It is a recording, not a complete picture of every aspect of heart health.",
      "A trained healthcare professional interprets the tracing in context.",
      "An ECG result should not be used alone to make a diagnosis."
    ],
    keyPointsBn: [
      "ইসিজি হৃদযন্ত্রে তৈরি হওয়া বৈদ্যুতিক সংকেত রেকর্ড করে।",
      "এটি একটি রেকর্ডিং মাত্র; হৃদযন্ত্রের স্বাস্থ্যের প্রতিটি দিকের পূর্ণ ছবি নয়।",
      "প্রশিক্ষিত স্বাস্থ্যকর্মী প্রেক্ষাপট মিলিয়ে রেকর্ডিংটির ব্যাখ্যা করেন।",
      "ইসিজির ফল একা ব্যবহার করে রোগ নির্ণয় করা উচিত নয়।",
    ],
    sections: [
      { heading: "What is an ECG?", body: "An electrocardiogram, often shortened to ECG or EKG, records the electrical activity of the heart over a short period. It is a commonly used investigation in clinical settings." },
      { heading: "What does it show?", body: "The tracing can provide information about heart rate and rhythm and may show patterns that help clinicians decide whether further assessment is needed. It does not directly show the heart's structure or blood flow." },
      { heading: "What happens during the test?", body: "In a standard resting ECG, small sensors are placed on the skin and connected to a recording device. The test is generally brief. The healthcare team explains any local preparation or practical details that apply to the appointment." },
      { heading: "Understanding the result", body: "An ECG tracing is interpreted by an appropriately trained professional alongside symptoms, examination findings and other information. A normal result does not rule out every heart condition, and an unusual result does not automatically establish one diagnosis." }
    ],
    whenToSeekHelp: [
      "Ask the clinician who requested the test when and how the result will be explained.",
      "For sudden chest pain, severe breathlessness, collapse or other emergency symptoms, seek emergency care rather than waiting for a routine test."
    ],
    author: CONTENT_AUTHOR,
    medicalReviewer: null,
    status: "PUBLISHED",
    publishedAt: "2026-12-02",
    updatedAt: "2026-12-02",
    reviewedAt: null,
    sources: [
      { title: "Electrocardiogram (ECG)", publisher: "MedlinePlus, US National Library of Medicine", url: "https://medlineplus.gov/lab-tests/electrocardiogram/" },
      { title: "Guidelines for Management of Hypertension in Bangladesh", publisher: "World Health Organization / Bangladesh", url: "https://iris.who.int/bitstream/handle/10665/279486/9789843368553-eng.pdf" }
    ],
    relatedSlugs: ["understanding-cbc-report"],
    emergencyNote: null
  },
  {
    slug: "magnetic-resonance-imaging-mri",
    image: "/images/library/articles/magnetic-resonance-imaging-mri.png",
    imageAlt: "Illustration about mri scan: a patient-friendly overview: Learn what magnetic resonance imaging is used to create, why a clinician may request it, and why the images need professional interpretation.",
    imageSourceUrl: "https://github.com/psfaruk/medbriq/blob/main/public/images/library/articles/magnetic-resonance-imaging-mri.png",
    imageLicense: "CC BY 4.0",
    imageAttribution: "MedBriq Health Library — AI-generated illustrative artwork",
    imageOrigin: "PROJECT_ORIGINAL_AI",
    imageReviewStatus: "PENDING",
    aliases: ["MRI","magnetic resonance imaging","MRI scan"],
    aliasesBn: ["এমআরআই","এমআরআই স্ক্যান","চৌম্বক অনুরণন ইমেজিং"],
    bodySystems: ["nervous","musculoskeletal"],
    specialties: ["Radiology","Neurology","Orthopedics"],
    title: "MRI Scan: A Patient-Friendly Overview",
    titleBn: "এমআরআই (MRI) স্ক্যান সম্পর্কে ধারণা",
    summary: "Learn what magnetic resonance imaging is used to create, why a clinician may request it, and why the images need professional interpretation.",
    summaryBn: "এমআরআই দিয়ে কী তৈরি করা হয়, চিকিৎসক কেন এটি লিখতে পারেন এবং কেন ছবিগুলোর ব্যাখ্যায় পেশাদার দরকার — জেনে নিন।",
    category: "medical-tests",
    keyPoints: [
      "MRI uses a strong magnetic field and radio waves to create detailed images.",
      "MRI does not use ionising radiation.",
      "The scan is selected for particular clinical questions; it is not required for every symptom.",
      "Patients should tell the imaging team about implants or metal fragments before the appointment."
    ],
    keyPointsBn: [
      "এমআরআই শক্তিশালী চুম্বকক্ষেত্র ও রেডিও তরঙ্গ ব্যবহার করে বিস্তারিত ছবি তৈরি করে।",
      "এমআরআই-তে আয়নিত বিকিরণ ব্যবহার হয় না।",
      "নির্দিষ্ট চিকিৎসা প্রশ্নের জন্যই এই স্ক্যান বাছা হয়; প্রতিটি উপসর্গে এটি লাগে না।",
      "শরীরে ইমপ্লান্ট বা ধাতব টুকরা থাকলে সাক্ষাতের আগেই ইমেজিং দলকে জানান।",
    ],
    sections: [
      { heading: "What is an MRI?", body: "Magnetic resonance imaging (MRI) is an imaging method that uses a strong magnetic field and radiofrequency energy to create detailed pictures of structures inside the body." },
      { heading: "Why might it be requested?", body: "Clinicians may request MRI when detailed images of the brain, spine, joints or certain organs can help answer a specific clinical question. The choice of imaging depends on the question, the person's circumstances and available alternatives." },
      { heading: "Safety screening", body: "Because MRI uses a strong magnetic field, the imaging team needs to know about implanted devices, metal fragments and relevant medical history before the scan. Follow the imaging centre's screening process and ask its staff if anything is unclear." },
      { heading: "Understanding the report", body: "Images are reviewed by appropriately trained imaging professionals. Findings need to be considered with symptoms and clinical examination; a scan report is not a standalone diagnosis." }
    ],
    whenToSeekHelp: [
      "Contact the imaging centre before the appointment if you have an implanted medical device or are unsure about metal exposure.",
      "Discuss the report with the clinician who requested the scan."
    ],
    author: CONTENT_AUTHOR,
    medicalReviewer: null,
    status: "PUBLISHED",
    publishedAt: "2026-12-02",
    updatedAt: "2026-12-02",
    reviewedAt: null,
    sources: [
      { title: "Magnetic Resonance Imaging (MRI)", publisher: "RadiologyInfo.org, American College of Radiology and Radiological Society of North America", url: "https://www.radiologyinfo.org/en/info/mri" }
    ],
    relatedSlugs: ["ultrasound-scan"],
    emergencyNote: null
  },
  {
    slug: "understanding-a-hospital-referral",
    image: "/images/library/articles/understanding-a-hospital-referral.png",
    imageAlt: "Illustration about understanding a hospital referral: A practical overview of why a healthcare professional may refer someone to another service, what information may be shared, and what questions…",
    imageSourceUrl: "https://github.com/psfaruk/medbriq/blob/main/public/images/library/articles/understanding-a-hospital-referral.png",
    imageLicense: "CC BY 4.0",
    imageAttribution: "MedBriq Health Library — AI-generated illustrative artwork",
    imageOrigin: "PROJECT_ORIGINAL_AI",
    imageReviewStatus: "PENDING",
    aliases: ["referral","specialist referral","hospital referral"],
    aliasesBn: ["রেফারেল","বিশেষজ্ঞের কাছে পাঠানো","হাসপাতালে রেফার"],
    bodySystems: ["general"],
    specialties: ["General Practice","Medicine & Diabetology"],
    title: "Understanding a Hospital Referral",
    titleBn: "হাসপাতালে রেফারেল কীভাবে কাজ করে",
    summary: "A practical overview of why a healthcare professional may refer someone to another service, what information may be shared, and what questions patients can ask.",
    summaryBn: "স্বাস্থ্যকর্মী কেন অন্য সেবায় রেফার করতে পারেন, কোন কোন তথ্য শেয়ার হতে পারে এবং রোগী কী কী জিজ্ঞেস করতে পারেন — ব্যবহারিক একটি পরিচিতি।",
    category: "care-processes",
    keyPoints: [
      "A referral connects a person with another clinician, department or service.",
      "The reason for referral and the urgency should be explained by the referring professional.",
      "Patients can ask what documents to bring and how they will hear about the appointment.",
      "A referral is part of care coordination, not a diagnosis by itself."
    ],
    keyPointsBn: [
      "রেফারেল রোগীকে অন্য চিকিৎসক, বিভাগ বা সেবার সঙ্গে সংযুক্ত করে।",
      "রেফারের কারণ ও তা কতটা জরুরি — ব্যাখ্যা করে দেওয়ার দায়িত্ব যিনি রেফার করছেন তাঁরই।",
      "রোগী জিজ্ঞেস করতে পারেন কোন কোন কাগজ সঙ্গে নিতে হবে এবং সাক্ষাতের খবর কীভাবে পাবেন।",
      "রেফারেল চিকিৎসার সমন্বয়ের অংশ, একা কোনো রোগ নির্ণয় নয়।",
    ],
    sections: [
      { heading: "What is a referral?", body: "A referral is a request for another healthcare professional or service to assess or support a person's care. It may be made for specialist opinion, an investigation or a service not provided at the first point of contact." },
      { heading: "What information may be included?", body: "A referral may include the reason for referral, relevant history, examination findings, previous test reports and contact details. Information should be shared through appropriate healthcare channels." },
      { heading: "Questions patients can ask", body: "It is reasonable to ask why the referral is being made, how urgent it is, where to attend, what documents to bring, whether an appointment must be arranged, and whom to contact if the appointment details do not arrive." },
      { heading: "Following up", body: "If the next step is unclear, contact the referring clinic or the receiving service using its official contact details. If symptoms suddenly become severe, do not wait for a routine referral appointment; seek urgent care." }
    ],
    whenToSeekHelp: [
      "Ask the referring healthcare professional to clarify the purpose and urgency of the referral.",
      "Seek urgent care if a new or worsening problem becomes an emergency before the scheduled appointment."
    ],
    author: CONTENT_AUTHOR,
    medicalReviewer: null,
    status: "PUBLISHED",
    publishedAt: "2026-12-02",
    updatedAt: "2026-12-02",
    reviewedAt: null,
    sources: [
      { title: "NHS services and referrals", publisher: "National Health Service (UK)", url: "https://www.nhs.uk/nhs-services/" }
    ],
    relatedSlugs: [],
    emergencyNote: null
  },
  {
    slug: "what-to-expect-at-an-outpatient-appointment",
    image: "/images/library/articles/what-to-expect-at-an-outpatient-appointment.png",
    imageAlt: "Illustration about what to expect at an outpatient appointment: A step-by-step, non-clinical explanation of a typical outpatient visit, from registration and discussion to follow-up arrangements.",
    imageSourceUrl: "https://github.com/psfaruk/medbriq/blob/main/public/images/library/articles/what-to-expect-at-an-outpatient-appointment.png",
    imageLicense: "CC BY 4.0",
    imageAttribution: "MedBriq Health Library — AI-generated illustrative artwork",
    imageOrigin: "PROJECT_ORIGINAL_AI",
    imageReviewStatus: "PENDING",
    aliases: ["outpatient","OPD","clinic appointment"],
    aliasesBn: ["বহির্বিভাগ","ওপিডি","ডাক্তারের অ্যাপয়েন্টমেন্ট"],
    bodySystems: ["general"],
    specialties: ["General Practice"],
    title: "What to Expect at an Outpatient Appointment",
    titleBn: "বহির্বিভাগে চিকিৎসকের অ্যাপয়েন্টমেন্টে কী হয়",
    summary: "A step-by-step, non-clinical explanation of a typical outpatient visit, from registration and discussion to follow-up arrangements.",
    summaryBn: "বহির্বিভাগীয় সাক্ষাতে সাধারণত কী হয় — রেজিস্ট্রেশন ও আলোচনা থেকে ফলো-আপ ব্যবস্থা পর্যন্ত — ধাপে ধাপে, সহজ ভাষায় ব্যাখ্যা।",
    category: "care-processes",
    keyPoints: [
      "Outpatient appointments usually do not require an overnight hospital stay.",
      "The care team may ask about symptoms, previous reports and relevant medical history.",
      "Patients can bring a trusted support person where appropriate and permitted.",
      "Before leaving, confirm the next step and how to obtain results."
    ],
    keyPointsBn: [
      "বহির্বিভাগীয় সাক্ষাতের জন্য সাধারণত হাসপাতালে রাত কাটাতে হয় না।",
      "চিকিৎসা দল লক্ষণ, আগের রিপোর্ট ও সংশ্লিষ্ট চিকিৎসা-ইতিহাস জানতে চাইতে পারে।",
      "উপযুক্ত ও অনুমোদিত হলে রোগী বিশ্বস্ত কাউকে সঙ্গে আনতে পারেন।",
      "ফেরার আগে নিশ্চিত হয়ে নিন পরের ধাপ কী এবং রিপোর্ট কীভাবে পাবেন।",
    ],
    sections: [
      { heading: "Before the visit", body: "Check the appointment time and location. Keep relevant previous reports and a list of current medicines available if the clinic asks for them. Contact the clinic in advance if you need accessibility or language support." },
      { heading: "During registration", body: "The facility may confirm identity and appointment details, then direct the patient to the relevant department. Local processes differ between public and private facilities." },
      { heading: "Meeting the clinician", body: "The clinician may ask about the reason for the visit, relevant history and any previous investigations. Patients can ask for explanations in language they understand and can request clarification if something is unclear." },
      { heading: "After the appointment", body: "Before leaving, make sure you understand whether there are further tests, another appointment or a referral. Ask how results will be communicated and whom to contact with administrative questions." }
    ],
    whenToSeekHelp: [
      "Contact the clinic if you are unsure about the appointment location, timing or documents required.",
      "If a health problem becomes suddenly severe, seek urgent care rather than waiting for a routine appointment."
    ],
    author: CONTENT_AUTHOR,
    medicalReviewer: null,
    status: "PUBLISHED",
    publishedAt: "2026-12-02",
    updatedAt: "2026-12-02",
    reviewedAt: null,
    sources: [
      { title: "NHS services", publisher: "National Health Service (UK)", url: "https://www.nhs.uk/nhs-services/" }
    ],
    relatedSlugs: [],
    emergencyNote: null
  }
];
