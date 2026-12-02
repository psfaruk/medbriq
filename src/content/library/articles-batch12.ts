import type { Article, ContentSource } from "../types";
import { CONTENT_AUTHOR } from "../types";

/**
 * Batch 12: common condition explainers with WHO references.
 * Educational only; no self-diagnosis, prescribing or individual treatment plans.
 */
type ConditionEntry = {
  /** Record-specific illustrative artwork (provenance recorded per record). */
  image?: string;
  imageAlt?: string;
  imageSourceUrl?: string;
  imageLicense?: string;
  imageAttribution?: string;
  imageOrigin?: "PROJECT_ORIGINAL_AI" | "THIRD_PARTY";
  imageReviewStatus?: "PENDING" | "APPROVED" | "REJECTED";
  slug: string; title: string; titleBn: string; aliases: string[]; aliasesBn: string[];
  bodySystems: string[]; specialties: string[]; summary: string; summaryBn?: string | null; keyPoints: string[]; keyPointsBn?: string[] | null;
  overview: string; commonFeatures: string; causesAndRisk: string;
  assessment: string; careAndPrevention: string; sources: ContentSource[];
  relatedSlugs?: string[];
};

const entries: ConditionEntry[] = [
  {
    slug: "understanding-anaemia",
    title: "Understanding Anaemia",
    titleBn: "রক্তস্বল্পতা (অ্যানিমিয়া) সম্পর্কে জানা",
    aliases: ["anemia", "low haemoglobin", "low hemoglobin", "iron deficiency anaemia"],
    aliasesBn: ["অ্যানিমিয়া", "রক্তস্বল্পতা", "হিমোগ্লোবিন কম"],
    bodySystems: ["blood", "cardiovascular"],
    specialties: ["Haematology", "Medicine & Diabetology"],
    summary: "An overview of anaemia, a condition in which red blood cells or haemoglobin are below the level needed for the body's needs.",
    summaryBn: "রক্তস্বল্পতার পরিচিতি — এমন অবস্থা, যেখানে লোহিত কণিকা বা হিমোগ্লোবিন শরীরের প্রয়োজনের মাত্রার নিচে নেমে যায়।",
    keyPoints: ["Anaemia has several possible causes, including nutritional deficiencies, blood loss, infections and chronic conditions.", "Possible features include tiredness, dizziness and breathlessness, but these are not specific to anaemia.", "A blood count and further tests may be used to investigate the cause.", "Care depends on the underlying cause and should be planned by a qualified professional."],
    overview: "Anaemia is a condition in which the number of red blood cells or the amount of haemoglobin is lower than expected for a person's circumstances. Haemoglobin carries oxygen around the body. Anaemia is a finding that can have different underlying causes rather than one single disease.",
    commonFeatures: "Some people notice tiredness, reduced energy, dizziness or shortness of breath. These features can also occur with many other conditions, and some people have few obvious symptoms.",
    causesAndRisk: "Possible causes include low iron, folate or vitamin B12, blood loss, infections, inflammation, chronic illness and inherited red blood cell conditions. The likely causes vary with age, health history and local context.",
    assessment: "A clinician may review symptoms and health history and request a complete blood count and additional tests such as iron studies or other investigations. The purpose is to identify the cause rather than assume every case is due to iron deficiency.",
    careAndPrevention: "Care depends on the cause. A clinician may discuss nutrition, investigation of blood loss or another health condition, and appropriate treatment. Do not start supplements or medicines based only on this overview.",
    sources: [{ title: "Anaemia", publisher: "World Health Organization", url: "https://www.who.int/news-room/fact-sheets/detail/ANAEMIA" }],
    relatedSlugs: ["complete-blood-count-cbc", "iron-studies-test", "ferritin-blood-test", "reticulocyte-count-test"]
  },
  {
    slug: "understanding-pneumonia",
    title: "Understanding Pneumonia",
    titleBn: "নিউমোনিয়া সম্পর্কে জানা",
    aliases: ["lung infection", "chest infection", "pneumonic infection"],
    aliasesBn: ["ফুসফুসের সংক্রমণ", "বুকে সংক্রমণ", "নিউমোনিয়া"],
    bodySystems: ["respiratory"],
    specialties: ["Pulmonology", "Paediatrics", "Medicine & Diabetology"],
    summary: "An introduction to pneumonia, an infection that inflames the air sacs in one or both lungs.",
    summaryBn: "নিউমোনিয়ার পরিচিতি — এটি এক বা দুই ফুসফুসের বায়ুথলিতে প্রদাহ সৃষ্টিকারী একটি সংক্রমণ।",
    keyPoints: ["Pneumonia can be caused by different germs, including bacteria and viruses.", "Features may include cough, fever, chest discomfort and breathing difficulty.", "The impact can range from mild illness to a serious condition.", "Assessment and care depend on age, health history and severity."],
    overview: "Pneumonia is an infection that causes inflammation in the air sacs of the lungs. The air sacs may fill with fluid or inflammatory material, which can make breathing more difficult.",
    commonFeatures: "Possible features include cough, fever, chills, chest discomfort, tiredness and shortness of breath. Symptoms and severity differ between people, and older adults or young children may show less typical signs.",
    causesAndRisk: "Pneumonia can be caused by bacteria, viruses and, less commonly, other organisms. Risk can be affected by age, underlying health conditions, immune status and environmental exposures.",
    assessment: "A healthcare professional may assess symptoms, breathing, oxygen levels and medical history. Depending on the situation, tests may include chest imaging or laboratory investigations.",
    careAndPrevention: "The appropriate care depends on the cause and severity and must be selected by a clinician. Vaccination where recommended, hand hygiene and reducing exposure to respiratory infections can help lower risk.",
    sources: [{ title: "Pneumonia", publisher: "World Health Organization", url: "https://www.who.int/news-room/fact-sheets/detail/pneumonia" }],
    relatedSlugs: ["chest-x-ray", "complete-blood-count-cbc", "understanding-copd"]
  },
  {
    slug: "understanding-dengue",
    title: "Understanding Dengue",
    titleBn: "ডেঙ্গু সম্পর্কে জানা",
    aliases: ["dengue fever", "breakbone fever", "dengue virus infection"],
    aliasesBn: ["ডেঙ্গু জ্বর", "ডেঙ্গু ভাইরাস সংক্রমণ"],
    bodySystems: ["infectious", "immune"],
    specialties: ["Infectious Disease", "Medicine & Diabetology", "Paediatrics"],
    summary: "A patient-friendly overview of dengue, a viral infection spread to people by infected mosquitoes.",
    summaryBn: "ডেঙ্গুর সহজ পরিচিতি — এটি একটি ভাইরাসজনিত সংক্রমণ, যা সংক্রমিত মশা মানুষের শরীরে ছড়িয়ে দেয়।",
    keyPoints: ["Dengue is transmitted by infected mosquitoes, not by ordinary person-to-person contact.", "Many infections are mild or have no symptoms, but some can become severe.", "Testing and clinical assessment depend on when symptoms began.", "Reducing mosquito breeding sites is an important community prevention measure."],
    overview: "Dengue is a viral infection caused by dengue viruses and transmitted mainly through the bite of infected Aedes mosquitoes. It is found in tropical and subtropical regions, including parts of South Asia.",
    commonFeatures: "When symptoms occur, they may include fever, headache, body aches, nausea and rash. A smaller number of people develop severe illness. Symptoms alone cannot confirm dengue.",
    causesAndRisk: "Dengue spreads through infected mosquitoes. Local mosquito activity, rainfall, water storage and community environmental conditions can influence exposure.",
    assessment: "A clinician considers the timing of symptoms, local dengue activity and examination findings. Blood tests may look for viral material, antigen or antibodies, with the most useful test depending on the stage of illness.",
    careAndPrevention: "People with possible dengue should follow advice from a qualified healthcare professional. Community mosquito control, removing standing water where safe and using locally recommended bite-prevention measures can reduce exposure. Do not self-prescribe medicines.",
    sources: [{ title: "Dengue and Severe Dengue", publisher: "World Health Organization", url: "https://www.who.int/news-room/fact-sheets/detail/dengue-and-severe-dengue" }],
    relatedSlugs: ["dengue-diagnostic-test", "complete-blood-count-cbc", "understanding-malaria"]
  },
  {
    slug: "understanding-malaria",
    title: "Understanding Malaria",
    titleBn: "ম্যালেরিয়া সম্পর্কে জানা",
    aliases: ["malaria infection", "plasmodium infection", "malarial fever"],
    aliasesBn: ["ম্যালেরিয়া জ্বর", "প্লাজমোডিয়াম সংক্রমণ"],
    bodySystems: ["infectious", "blood"],
    specialties: ["Infectious Disease", "Medicine & Diabetology", "Paediatrics"],
    summary: "An overview of malaria, a parasitic infection transmitted mainly through bites from infected Anopheles mosquitoes.",
    summaryBn: "ম্যালেরিয়ার পরিচিতি — এটি পরজীবীজনিত সংক্রমণ, যা মূলত সংক্রমিত অ্যানোফিলিস মশার কামড়ের মাধ্যমে ছড়ায়।",
    keyPoints: ["Malaria is caused by Plasmodium parasites.", "Early features can resemble other febrile illnesses.", "A blood test is needed to help confirm malaria.", "Some forms can become severe and require urgent medical care."],
    overview: "Malaria is an infection caused by Plasmodium parasites and spread mainly through bites from infected female Anopheles mosquitoes. It occurs in many tropical regions, with local risk varying by geography and season.",
    commonFeatures: "Early features can include fever, chills and headache. More serious illness can affect consciousness, breathing and other body systems. These features are not enough to diagnose malaria without appropriate assessment and testing.",
    causesAndRisk: "Exposure to infected mosquitoes is the main route of transmission. Risk is influenced by local malaria transmission, travel, housing and access to prevention and prompt diagnosis.",
    assessment: "A healthcare professional reviews symptoms and exposure history and arranges a blood test, such as microscopy or a rapid diagnostic test. Additional testing may be needed if concern remains.",
    careAndPrevention: "Malaria requires prompt professional assessment and clinician-directed treatment. Local public-health advice on mosquito exposure and prevention should be followed, especially in areas where malaria transmission occurs.",
    sources: [{ title: "Malaria", publisher: "World Health Organization", url: "https://www.who.int/news-room/fact-sheets/detail/malaria" }],
    relatedSlugs: ["malaria-diagnostic-test", "complete-blood-count-cbc", "understanding-anaemia"]
  },
  {
    slug: "understanding-tuberculosis",
    title: "Understanding Tuberculosis (TB)",
    titleBn: "যক্ষ্মা (টিবি) সম্পর্কে জানা",
    aliases: ["TB", "tuberculosis infection", "pulmonary tuberculosis"],
    aliasesBn: ["টিবি", "যক্ষ্মা", "ফুসফুসের যক্ষ্মা"],
    bodySystems: ["respiratory", "infectious"],
    specialties: ["Pulmonology", "Infectious Disease", "Medicine & Diabetology"],
    summary: "An overview of tuberculosis, an infectious disease caused by bacteria that most often affects the lungs.",
    summaryBn: "যক্ষ্মা (টিবি)-র পরিচিতি — ব্যাকটেরিয়াঘটিত এই সংক্রামক রোগ সবচেয়ে বেশি ফুসফুসেই হয়।",
    keyPoints: ["TB spreads through the air when a person with infectious TB disease releases bacteria.", "TB infection and active TB disease are not the same.", "Symptoms may include a prolonged cough, fever, tiredness or night sweats.", "Testing and treatment should be coordinated by qualified healthcare services."],
    overview: "Tuberculosis is an infectious disease caused by Mycobacterium tuberculosis. It most often affects the lungs but can involve other parts of the body. TB infection may remain inactive without symptoms, while active TB disease can cause illness and may spread to others.",
    commonFeatures: "Pulmonary TB may cause a prolonged cough, chest discomfort, fever, tiredness, night sweats or unexplained weight loss. Symptoms depend on which body part is affected and can be mild at first.",
    causesAndRisk: "TB spreads through the air from a person with infectious TB disease. Risk of developing disease after infection can be influenced by immune health, age, nutrition and other medical conditions.",
    assessment: "Assessment may include a clinical review, TB blood or skin testing, chest imaging and laboratory tests of sputum or other samples. The choice depends on whether the question is TB infection or active disease.",
    careAndPrevention: "TB is preventable and treatable through public-health and clinical services. Anyone concerned about possible exposure or symptoms should contact a qualified healthcare provider and follow local TB programme guidance. Do not stop prescribed treatment without professional advice.",
    sources: [{ title: "Tuberculosis", publisher: "World Health Organization", url: "https://www.who.int/news-room/fact-sheets/detail/tuberculosis" }],
    relatedSlugs: ["tuberculosis-screening-test", "chest-x-ray", "sputum-culture-test"]
  },
  {
    slug: "understanding-typhoid-fever",
    title: "Understanding Typhoid Fever",
    titleBn: "টাইফয়েড জ্বর সম্পর্কে জানা",
    aliases: ["typhoid", "enteric fever", "salmonella typhi infection"],
    aliasesBn: ["টাইফয়েড", "এন্টারিক জ্বর"],
    bodySystems: ["infectious", "digestive"],
    specialties: ["Infectious Disease", "Medicine & Diabetology", "Paediatrics"],
    summary: "An introduction to typhoid fever, a bacterial infection usually spread through contaminated food or water.",
    summaryBn: "টাইফয়েড জ্বরের পরিচিতি — এটি ব্যাকটেরিয়াঘটিত সংক্রমণ, যা সাধারণত দূষিত খাবার বা পানির মাধ্যমে ছড়ায়।",
    keyPoints: ["Typhoid is caused by Salmonella Typhi bacteria.", "It can cause prolonged fever and digestive symptoms.", "Diagnosis requires appropriate clinical assessment and testing.", "Safe water, sanitation, food hygiene and vaccination where recommended help prevent infection."],
    overview: "Typhoid fever is a systemic bacterial infection caused by Salmonella Typhi. It is usually transmitted when people consume food or water contaminated by the bacteria.",
    commonFeatures: "Possible features include prolonged fever, tiredness, headache, nausea and abdominal discomfort. Some people experience constipation or diarrhoea. These features overlap with other infections.",
    causesAndRisk: "Typhoid spreads through the faecal-oral route, often where safe water and sanitation are limited. Food handling and contaminated water can contribute to transmission.",
    assessment: "A clinician considers the illness history and local context and may request blood cultures or other laboratory investigations. Some rapid antibody tests have limitations and should not replace clinical assessment.",
    careAndPrevention: "Care must be selected by a qualified clinician, taking account of local antimicrobial resistance. Safe drinking water, sanitation, handwashing, food hygiene and vaccination where recommended are important prevention measures.",
    sources: [{ title: "Typhoid", publisher: "World Health Organization", url: "https://www.who.int/news-room/fact-sheets/detail/typhoid/" }],
    relatedSlugs: ["blood-culture-test", "understanding-diarrhoeal-disease", "safe-drinking-water"]
  },
  {
    slug: "understanding-diarrhoeal-disease",
    title: "Understanding Diarrhoeal Disease",
    titleBn: "ডায়রিয়াজনিত রোগ সম্পর্কে জানা",
    aliases: ["diarrhea", "diarrhoea", "acute gastroenteritis", "watery diarrhoea"],
    aliasesBn: ["ডায়রিয়া", "পাতলা পায়খানা", "গ্যাস্ট্রোএন্টেরাইটিস"],
    bodySystems: ["digestive", "infectious"],
    specialties: ["Gastroenterology & Hepatology", "Paediatrics", "Medicine & Diabetology"],
    summary: "An overview of diarrhoeal disease, which can be caused by infections and other conditions and may lead to fluid loss.",
    summaryBn: "পাতলা পায়খানা-জনিত রোগের পরিচিতি — সংক্রমণসহ নানা কারণে এটি হতে পারে এবং শরীর থেকে তরল বেরিয়ে যেতে পারে।",
    keyPoints: ["Diarrhoea is a symptom or illness pattern with several possible causes.", "Infections may spread through contaminated food or water.", "Dehydration is an important complication, especially in young children.", "Severe or persistent symptoms need professional assessment."],
    overview: "Diarrhoeal disease involves passing loose or watery stools more often than usual. It may be caused by viruses, bacteria, parasites, food-related illness or other health conditions.",
    commonFeatures: "A person may have loose stools, abdominal discomfort, nausea or vomiting. Fluid and electrolyte loss can occur, and the risk is greater for young children and people who are already unwell.",
    causesAndRisk: "Infectious causes can spread through contaminated water or food and through inadequate hand hygiene. Other causes include some medicines, food intolerance and digestive conditions.",
    assessment: "A clinician considers duration, symptoms, hydration, recent food or water exposure and other health information. Stool tests or other investigations may be considered when appropriate.",
    careAndPrevention: "The appropriate care depends on the person's age, condition and cause. Safe water, sanitation, handwashing and food hygiene help prevent many infections. Seek professional advice for severe, persistent or concerning symptoms rather than relying on an online guide.",
    sources: [{ title: "Diarrhoeal Disease", publisher: "World Health Organization", url: "https://www.who.int/news-room/fact-sheets/detail/diarrhoeal-disease" }],
    relatedSlugs: ["stool-ova-and-parasite-test", "calprotectin-stool-test", "safe-drinking-water"]
  },
  {
    slug: "understanding-migraine",
    title: "Understanding Migraine",
    titleBn: "মাইগ্রেন সম্পর্কে জানা",
    aliases: ["migraine headache", "migraine disorder", "recurrent migraine"],
    aliasesBn: ["মাইগ্রেন", "মাইগ্রেনের মাথাব্যথা"],
    bodySystems: ["neurological"],
    specialties: ["Neurology", "Medicine & Diabetology"],
    summary: "An overview of migraine, a neurological disorder that can cause recurring headache episodes and other symptoms.",
    summaryBn: "মাইগ্রেনের পরিচিতি — স্নায়ুতন্ত্র-সংক্রান্ত এই সমস্যায় বারবার মাথাব্যথার আক্রমণ ও অন্য উপসর্গ দেখা দিতে পারে।",
    keyPoints: ["Migraine is more than an ordinary headache.", "Episodes may include nausea or sensitivity to light and sound.", "Patterns and triggers differ between people.", "A clinician can assess recurring or changing headaches and rule out other causes."],
    overview: "Migraine is a primary headache disorder involving recurring episodes of head pain and sometimes other neurological or sensory symptoms. It can affect daily activities, school, work and quality of life.",
    commonFeatures: "An episode may involve moderate or severe head pain, nausea, sensitivity to light or sound, or visual and sensory symptoms. The pattern varies and not everyone experiences the same features.",
    causesAndRisk: "Migraine is associated with changes in brain and nervous-system activity. Family history, sleep patterns, stress, hormones and other factors may influence episodes, but triggers vary between individuals.",
    assessment: "A clinician may ask about the pattern, duration and associated features of headaches and perform an assessment to consider migraine and other possible causes. Further tests are used only when indicated.",
    careAndPrevention: "Care is individual and may include a clinician-guided plan for episodes and prevention. A headache diary may help a person discuss patterns with a healthcare professional. New, sudden or unusual severe headaches need prompt medical assessment.",
    sources: [{ title: "Migraine and Other Headache Disorders", publisher: "World Health Organization", url: "https://www.who.int/news-room/fact-sheets/detail/headache-disorders" }],
    relatedSlugs: ["understanding-stroke", "preparing-for-a-doctor-appointment"]
  },
  {
    slug: "understanding-osteoarthritis",
    title: "Understanding Osteoarthritis",
    titleBn: "অস্টিওআর্থ্রাইটিস সম্পর্কে জানা",
    aliases: ["OA", "degenerative joint disease", "wear and tear arthritis"],
    aliasesBn: ["অস্টিওআর্থ্রাইটিস", "জয়েন্টের ক্ষয়জনিত সমস্যা"],
    bodySystems: ["musculoskeletal", "joints"],
    specialties: ["Rheumatology", "Orthopaedics", "Rehabilitation Medicine"],
    summary: "An introduction to osteoarthritis, a joint condition that can cause pain, stiffness and difficulty with movement.",
    summaryBn: "অস্টিওআর্থ্রাইটিসের পরিচিতি — জয়েন্টের এই সমস্যায় ব্যথা, শক্ত ভাব ও নড়াচড়ায় অসুবিধা হতে পারে।",
    keyPoints: ["Osteoarthritis affects the whole joint, not only cartilage.", "It commonly affects knees, hips, hands and the spine.", "Symptoms and impact differ between people.", "Care may involve a team and should be tailored by qualified professionals."],
    overview: "Osteoarthritis is a chronic joint condition involving changes in cartilage, bone and other tissues around a joint. It can affect movement and everyday activities.",
    commonFeatures: "Possible features include joint pain, stiffness, swelling and reduced movement. Symptoms may develop gradually and can vary in intensity.",
    causesAndRisk: "Factors associated with osteoarthritis include previous joint injury, age, genetics and some other joint or metabolic conditions. It is not an inevitable part of ageing and can affect people at different ages.",
    assessment: "A clinician considers symptoms, movement, medical history and examination. Imaging may be used in selected situations, but a scan is not required for every person.",
    careAndPrevention: "A healthcare team can discuss a plan based on the affected joint, symptoms and daily needs. Rehabilitation, supportive strategies and other options may be considered; do not start a treatment programme based only on this overview.",
    sources: [{ title: "Osteoarthritis", publisher: "World Health Organization", url: "https://www.who.int/news-room/fact-sheets/detail/osteoarthritis" }],
    relatedSlugs: ["preparing-for-a-doctor-appointment", "managing-follow-up-appointments"]
  },
  {
    slug: "understanding-epilepsy",
    title: "Understanding Epilepsy",
    titleBn: "মৃগী রোগ সম্পর্কে জানা",
    aliases: ["epilepsy disorder", "seizure disorder", "recurrent seizures"],
    aliasesBn: ["মৃগী", "খিঁচুনি রোগ"],
    bodySystems: ["neurological"],
    specialties: ["Neurology", "Paediatrics", "Medicine & Diabetology"],
    summary: "An overview of epilepsy, a neurological condition involving a tendency to have recurrent seizures.",
    summaryBn: "মৃগীরোগ (এপিলেপসি)-র পরিচিতি — স্নায়ুতন্ত্র-সংক্রান্ত এই অবস্থায় বারবার খিঁচুনি হওয়ার প্রবণতা থাকে।",
    keyPoints: ["One seizure does not automatically mean a person has epilepsy.", "Seizure types and experiences vary widely.", "Causes may be structural, genetic, infectious, metabolic, immune-related or unknown.", "Assessment and ongoing care should be coordinated by qualified healthcare professionals."],
    overview: "Epilepsy is a neurological condition involving a lasting tendency to experience recurrent seizures. Seizures result from bursts of abnormal electrical activity in the brain and can affect movement, awareness, sensation or behaviour.",
    commonFeatures: "Seizure experiences vary. Some involve changes in awareness or brief movements, while others may affect a larger part of the body. A person may feel confused or tired afterwards, but experiences differ.",
    causesAndRisk: "Possible causes include brain injury, stroke, infections affecting the brain, genetic conditions, developmental differences and metabolic or immune conditions. In many people, the cause is not identified.",
    assessment: "A clinician reviews the person's history and any witness description and may arrange tests such as an EEG or brain imaging. The diagnosis depends on the overall clinical assessment rather than one test alone.",
    careAndPrevention: "Epilepsy care is individual and should be planned by a qualified clinician. People and families can ask the care team for an explanation of the diagnosis, safety planning and follow-up. Do not start, stop or change prescribed medicine without professional advice.",
    sources: [{ title: "Epilepsy", publisher: "World Health Organization", url: "https://www.who.int/news-room/fact-sheets/detail/epilepsy/" }],
    relatedSlugs: ["understanding-stroke", "preparing-for-a-doctor-appointment"]
  }
];

export const ARTICLES_BATCH12: Article[] = entries.map((entry) => ({
  ...entry,
  category: "medical-conditions",
  sections: [
    { heading: "Overview", body: entry.overview },
    { heading: "Common features", body: entry.commonFeatures },
    { heading: "Causes and risk factors", body: entry.causesAndRisk },
    { heading: "How it may be assessed", body: entry.assessment },
    { heading: "Care and prevention", body: entry.careAndPrevention }
  ],
  whenToSeekHelp: [
    "Contact a qualified healthcare professional if symptoms persist, worsen or interfere with daily activities.",
    "Seek urgent or emergency care for severe breathing difficulty, collapse, confusion, severe dehydration or another rapidly worsening condition.",
    "This page is educational and cannot diagnose a person or replace local clinical advice."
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
