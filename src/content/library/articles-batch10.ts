import type { Article, ContentSource } from "../types";
import { CONTENT_AUTHOR } from "../types";

/**
 * Batch 10: patient-facing care-process explainers.
 * These describe common service pathways; local policies and legal requirements vary.
 */
type CareEntry = {
  /** Record-specific illustrative artwork (provenance recorded per record). */
  image?: string;
  imageAlt?: string;
  imageSourceUrl?: string;
  imageLicense?: string;
  imageAttribution?: string;
  imageOrigin?: "PROJECT_ORIGINAL_AI" | "THIRD_PARTY";
  imageReviewStatus?: "PENDING" | "APPROVED" | "REJECTED";
  slug: string; title: string; titleBn: string; aliases: string[]; aliasesBn: string[];
  summary: string; summaryBn?: string | null; keyPoints: string[]; keyPointsBn?: string[] | null; sections: { heading: string; body: string }[];
  sources: ContentSource[]; relatedSlugs: string[];
};

const entries: CareEntry[] = [
  {
    slug: "preparing-for-hospital-admission",
    image: "/images/library/articles/preparing-for-hospital-admission.png",
    imageAlt: "Illustration about preparing for a hospital admission: A general guide to understanding an admission notice, confirming where to go and communicating practical needs before a planned hospital stay.",
    imageSourceUrl: "https://github.com/psfaruk/medbriq/blob/main/public/images/library/articles/preparing-for-hospital-admission.png",
    imageLicense: "CC BY 4.0",
    imageAttribution: "MedBriq Health Library — AI-generated illustrative artwork",
    imageOrigin: "PROJECT_ORIGINAL_AI",
    imageReviewStatus: "PENDING",
    title: "Preparing for a Hospital Admission",
    titleBn: "হাসপাতালে ভর্তি হওয়ার প্রস্তুতি",
    aliases: ["hospital admission", "going into hospital", "inpatient admission"],
    aliasesBn: ["হাসপাতালে ভর্তি", "হাসপাতালে যাওয়ার প্রস্তুতি"],
    summary: "A general guide to understanding an admission notice, confirming where to go and communicating practical needs before a planned hospital stay.",
    summaryBn: "ভর্তি বিজ্ঞপ্তি বোঝা, কোথায় যেতে হবে তা নিশ্চিত করা এবং নির্ধারিত হাসপাতালে ভর্তির আগে ব্যবহারিক প্রয়োজনগুলো জানানো — এ নিয়ে সাধারণ একটি নির্দেশিকা।",
    keyPoints: [
      "Admission may be planned or arranged urgently by a healthcare team.",
      "The hospital should explain where and when to arrive and which department is responsible.",
      "Preparation instructions differ by admission, test and hospital.",
      "Ask the hospital directly if instructions are unclear or circumstances change."
    ],
    keyPointsBn: [
      "ভর্তি আগে থেকে নির্ধারিত হতে পারে, আবার চিকিৎসা দলের তরফে জরুরি ভিত্তিতেও হতে পারে।",
      "কখন, কোথায় পৌঁছাতে হবে এবং কোন বিভাগ দায়িত্বে থাকবে — তা হাসপাতালেরই ব্যাখ্যা করে দেওয়ার কথা।",
      "ভর্তি, পরীক্ষা ও হাসপাতাল অনুযায়ী প্রস্তুতির নির্দেশনা আলাদা হয়।",
      "নির্দেশনা অস্পষ্ট হলে বা পরিস্থিতি বদলালে হাসপাতালেই সরাসরি জিজ্ঞেস করুন।",
    ],
    sections: [
      { heading: "What hospital admission means", body: "Admission means a person is registered to receive hospital care. Depending on the plan, they may attend as an outpatient, a day patient or an inpatient who stays overnight. The admitting team explains which pathway applies." },
      { heading: "Understanding the admission information", body: "An admission letter or message may include the date, arrival time, department, contact details and any instructions supplied by the hospital. Read the information carefully and contact the hospital if details are missing or unclear." },
      { heading: "Sharing important information", body: "Tell the care team about relevant health conditions, allergies, communication needs, accessibility requirements and medicines. Bring previous reports or a current medicine list if the hospital asks for them." },
      { heading: "Local arrangements", body: "Transport, visiting rules, documents and preparation requirements vary between hospitals. Follow the instructions from the hospital that is providing care rather than relying on a general online checklist." }
    ],
    sources: [{ title: "Going into Hospital as a Patient", publisher: "NHS", url: "https://www.nhs.uk/nhs-services/hospitals/going-into-hospital/going-into-hospital-as-a-patient/" }],
    relatedSlugs: ["understanding-a-hospital-referral", "what-to-expect-at-an-outpatient-appointment", "understanding-pre-admission-assessment"]
  },
  {
    slug: "understanding-pre-admission-assessment",
    image: "/images/library/articles/understanding-pre-admission-assessment.png",
    imageAlt: "Illustration about understanding a pre-admission assessment: An explanation of why a hospital may arrange a conversation or assessment before a planned admission or procedure.",
    imageSourceUrl: "https://github.com/psfaruk/medbriq/blob/main/public/images/library/articles/understanding-pre-admission-assessment.png",
    imageLicense: "CC BY 4.0",
    imageAttribution: "MedBriq Health Library — AI-generated illustrative artwork",
    imageOrigin: "PROJECT_ORIGINAL_AI",
    imageReviewStatus: "PENDING",
    title: "Understanding a Pre-admission Assessment",
    titleBn: "ভর্তির আগে স্বাস্থ্য মূল্যায়ন",
    aliases: ["pre-admission assessment", "preoperative assessment", "preadmission clinic"],
    aliasesBn: ["প্রি-অ্যাডমিশন অ্যাসেসমেন্ট", "ভর্তির আগের পরীক্ষা"],
    summary: "An explanation of why a hospital may arrange a conversation or assessment before a planned admission or procedure.",
    summaryBn: "নির্ধারিত ভর্তি বা কোনো প্রক্রিয়ার আগে হাসপাতাল কেন একটি আলাপ বা মূল্যায়নের ব্যবস্থা করতে পারে — তার ব্যাখ্যা।",
    keyPoints: [
      "The assessment helps the team understand a person's health and practical needs before admission.",
      "It may take place in person, by phone or through another approved method.",
      "The questions and checks depend on the planned care.",
      "It is an opportunity to raise concerns and ask for clarification."
    ],
    keyPointsBn: [
      "মূল্যায়ন দলকে ভর্তির আগেই রোগীর স্বাস্থ্য ও ব্যবহারিক প্রয়োজন বুঝতে সাহায্য করে।",
      "এটি সরাসরি দেখা করে, ফোনে বা অন্য কোনো অনুমোদিত উপায়ে হতে পারে।",
      "প্রশ্ন ও পরীক্ষা নির্ভর করে পরিকল্পিত চিকিৎসার ওপর।",
      "উদ্বেগ জানানোর ও অস্পষ্ট বিষয় বুঝে নেওয়ার এটি একটি সুযোগ।",
    ],
    sections: [
      { heading: "Purpose of the assessment", body: "A pre-admission assessment gives the care team an opportunity to review relevant health history, current medicines, allergies, previous care experiences and support needs before a planned hospital visit." },
      { heading: "What may be discussed", body: "The team may ask about current health, previous procedures, mobility, communication, accessibility and home support. Some people may be asked to complete tests if these are relevant to their planned care." },
      { heading: "How to prepare", body: "Have the hospital's appointment information and any requested health records available. Make a note of questions and tell the team if an interpreter, carer or another communication support would help." },
      { heading: "Important limits", body: "The assessment is not a guarantee that a procedure or admission will go ahead. The clinical team may need more information or may change the plan if a person's circumstances change." }
    ],
    sources: [{ title: "Going into Hospital as a Patient", publisher: "NHS", url: "https://www.nhs.uk/nhs-services/hospitals/going-into-hospital/going-into-hospital-as-a-patient/" }],
    relatedSlugs: ["preparing-for-hospital-admission", "understanding-informed-treatment-consent"]
  },
  {
    slug: "understanding-an-inpatient-hospital-stay",
    image: "/images/library/articles/understanding-an-inpatient-hospital-stay.png",
    imageAlt: "Illustration about understanding an inpatient hospital stay: A patient-friendly overview of what an inpatient stay involves and how people can communicate with the ward team.",
    imageSourceUrl: "https://github.com/psfaruk/medbriq/blob/main/public/images/library/articles/understanding-an-inpatient-hospital-stay.png",
    imageLicense: "CC BY 4.0",
    imageAttribution: "MedBriq Health Library — AI-generated illustrative artwork",
    imageOrigin: "PROJECT_ORIGINAL_AI",
    imageReviewStatus: "PENDING",
    title: "Understanding an Inpatient Hospital Stay",
    titleBn: "হাসপাতালে ভর্তি থেকে চিকিৎসা নেওয়া",
    aliases: ["inpatient care", "hospital ward stay", "staying in hospital"],
    aliasesBn: ["ইনপেশেন্ট সেবা", "হাসপাতালের ওয়ার্ডে থাকা"],
    summary: "A patient-friendly overview of what an inpatient stay involves and how people can communicate with the ward team.",
    summaryBn: "ভর্তি রোগী হিসেবে হাসপাতালে থাকা কার্যত কী বোঝায় এবং ওয়ার্ডের দলের সঙ্গে যোগাযোগ কীভাবে করা যায় — রোগীর সুবিধা মাথায় রেখে সহজ একটি পরিচিতি।",
    keyPoints: [
      "An inpatient stays in hospital for at least one night.",
      "The ward team coordinates assessment, care and communication.",
      "Patients can ask who is coordinating their care and how to raise concerns.",
      "Daily routines and visiting arrangements vary by hospital."
    ],
    keyPointsBn: [
      "ভর্তি রোগী কমপক্ষে এক রাত হাসপাতালে থাকেন।",
      "ওয়ার্ডের দল মূল্যায়ন, চিকিৎসা ও যোগাযোগের সমন্বয় করে।",
      "রোগী জিজ্ঞেস করতে পারেন কে তাঁর চিকিৎসার সমন্বয় করছেন এবং অসুবিধার কথা কীভাবে জানাবেন।",
      "দৈনন্দিন রুটিন ও দর্শনার্থী ব্যবস্থা হাসপাতালভেদে আলাদা হয়।",
    ],
    sections: [
      { heading: "What inpatient care means", body: "An inpatient is someone who is admitted to hospital and stays for one or more nights. The length and type of stay depend on the person's needs and the care plan." },
      { heading: "The ward team", body: "Care may involve doctors, nurses, therapists, pharmacists and other staff. A person can ask which team is responsible for their care and who to contact with questions." },
      { heading: "Communication during the stay", body: "It can help to keep a short list of questions, tell staff about changes or concerns and ask for explanations in a language and format that are understood. A trusted support person may be involved where appropriate and with the person's agreement." },
      { heading: "Hospital routines", body: "Meal times, visiting arrangements, rounds and ward procedures differ between facilities. Staff should explain local routines and any rules relevant to the person's care." }
    ],
    sources: [{ title: "Staying in Hospital as an Inpatient", publisher: "NHS", url: "https://www.nhs.uk/nhs-services/hospitals/going-into-hospital/staying-in-hospital-as-an-inpatient/" }],
    relatedSlugs: ["preparing-for-hospital-admission", "understanding-hospital-discharge"]
  },
  {
    slug: "understanding-hospital-discharge",
    image: "/images/library/articles/understanding-hospital-discharge.png",
    imageAlt: "Illustration about understanding hospital discharge: An overview of the planning and communication that may take place when someone is ready to leave hospital or transfer to another care setting.",
    imageSourceUrl: "https://github.com/psfaruk/medbriq/blob/main/public/images/library/articles/understanding-hospital-discharge.png",
    imageLicense: "CC BY 4.0",
    imageAttribution: "MedBriq Health Library — AI-generated illustrative artwork",
    imageOrigin: "PROJECT_ORIGINAL_AI",
    imageReviewStatus: "PENDING",
    title: "Understanding Hospital Discharge",
    titleBn: "হাসপাতাল থেকে ছাড়পত্র বোঝা",
    aliases: ["hospital discharge", "leaving hospital", "discharge process"],
    aliasesBn: ["হাসপাতাল থেকে ছাড়া", "ডিসচার্জ প্রক্রিয়া"],
    summary: "An overview of the planning and communication that may take place when someone is ready to leave hospital or transfer to another care setting.",
    summaryBn: "হাসপাতাল থেকে ছাড়া পাওয়ার বা অন্য কোথাও স্থানান্তরের আগে কোন কোন পরিকল্পনা ও যোগাযোগ হতে পারে — তার ধারণা।",
    keyPoints: [
      "Discharge planning should consider the person's needs and destination after hospital.",
      "The care team may discuss transport, support, equipment and follow-up.",
      "A discharge letter or summary helps communicate the hospital stay to other providers.",
      "Ask who to contact if the plan or instructions are unclear."
    ],
    keyPointsBn: [
      "ছাড়ার পরিকল্পনায় রোগীর প্রয়োজন এবং হাসপাতালের পরে কোথায় যাবেন — তা বিবেচনায় রাখা উচিত।",
      "চিকিৎসা দল যাতায়াত, সহায়তা, যন্ত্রপাতি ও ফলো-আপ নিয়ে আলোচনা করতে পারে।",
      "ছাড়ার চিঠি বা সারাংশ অন্য চিকিৎসকদের কাছে হাসপাতালে থাকার তথ্য পৌঁছে দিতে সাহায্য করে।",
      "পরিকল্পনা বা নির্দেশনা অস্পষ্ট হলে জিজ্ঞেস করে নিন, কার সঙ্গে যোগাযোগ করবেন।",
    ],
    sections: [
      { heading: "What discharge means", body: "Discharge is the planned end of an inpatient stay or a transfer to another care setting. The timing and arrangements depend on clinical assessment and the person's support needs." },
      { heading: "Planning the next step", body: "The team may discuss whether the person is returning home or moving to another service, what support is needed, transport arrangements and whether equipment or follow-up care has been organised." },
      { heading: "Discharge information", body: "A discharge letter or summary may describe the reason for admission, key events, changes to the care plan, medicines and recommended follow-up. Ask for an explanation of any part that is not understood." },
      { heading: "If there are concerns", body: "Raise concerns about transport, home support, communication or the discharge plan with the ward team before leaving where possible. Local processes for review or advocacy vary." }
    ],
    sources: [
      { title: "Being Discharged from Hospital", publisher: "NHS", url: "https://www.nhs.uk/nhs-services/hospitals/going-into-hospital/being-discharged-from-hospital/" },
      { title: "Hospital Discharge and Community Support Guidance", publisher: "UK Government", url: "https://www.gov.uk/government/publications/hospital-discharge-and-community-support-guidance/hospital-discharge-and-community-support-guidance" }
    ],
    relatedSlugs: ["planning-post-hospital-care-and-support", "understanding-an-inpatient-hospital-stay"]
  },
  {
    slug: "planning-post-hospital-care-and-support",
    image: "/images/library/articles/planning-post-hospital-care-and-support.png",
    imageAlt: "Illustration about planning care and support after hospital: An introduction to the care plan, support arrangements and communication that may be needed after a hospital stay.",
    imageSourceUrl: "https://github.com/psfaruk/medbriq/blob/main/public/images/library/articles/planning-post-hospital-care-and-support.png",
    imageLicense: "CC BY 4.0",
    imageAttribution: "MedBriq Health Library — AI-generated illustrative artwork",
    imageOrigin: "PROJECT_ORIGINAL_AI",
    imageReviewStatus: "PENDING",
    title: "Planning Care and Support After Hospital",
    titleBn: "হাসপাতাল থেকে ফেরার পর যত্নের পরিকল্পনা",
    aliases: ["post-discharge care plan", "after hospital support", "community care handover"],
    aliasesBn: ["ডিসচার্জের পর যত্ন", "বাড়ি ফেরার পর সেবা"],
    summary: "An introduction to the care plan, support arrangements and communication that may be needed after a hospital stay.",
    summaryBn: "হাসপাতালে থাকার পরে কী ধরনের চিকিৎসা পরিকল্পনা, সহায়তা ব্যবস্থা ও যোগাযোগ দরকার হতে পারে — এ নিয়ে একটি ভূমিকা।",
    keyPoints: [
      "Some people need follow-up, community services or practical support after discharge.",
      "A care plan can describe who provides support and how to contact them.",
      "With permission, family or carers may take part in planning.",
      "The plan should be explained in a way the person can understand."
    ],
    keyPointsBn: [
      "ছাড়া পাওয়ার পর কারও কারও ফলো-আপ, এলাকাভিত্তিক সেবা বা ব্যবহারিক সহায়তা দরকার হয়।",
      "চিকিৎসা পরিকল্পনায় লেখা থাকতে পারে কে সহায়তা দেবে এবং কীভাবে যোগাযোগ করতে হবে।",
      "অনুমতি নিয়ে পরিবারের লোকজন বা দেখভালকারী পরিকল্পনায় অংশ নিতে পারেন।",
      "পরিকল্পনা এমনভাবে ব্যাখ্যা করা উচিত, যাতে রোগী নিজেই বুঝতে পারেন।",
    ],
    sections: [
      { heading: "Why aftercare planning matters", body: "Leaving hospital may be followed by appointments, community support, rehabilitation or help with everyday activities. The exact plan depends on the person's needs and local services." },
      { heading: "What a plan may include", body: "A plan may describe the support required, which service or person is responsible, when support is expected, how progress will be reviewed and who to contact if arrangements are not working." },
      { heading: "Sharing information", body: "Relevant information may need to pass between the hospital, primary-care team and community services. Ask which information will be shared and who will coordinate the next steps." },
      { heading: "Involving supporters", body: "Family members or carers can be included when the person agrees and local rules allow. The person's own questions, preferences and privacy should remain central to planning." }
    ],
    sources: [
      { title: "Planning to Leave Hospital", publisher: "NHS", url: "https://www.nhs.uk/social-care-and-support/care-after-a-hospital-stay/planning-to-leave-hospital/" },
      { title: "Hospital Discharge and Community Support Guidance", publisher: "UK Government", url: "https://www.gov.uk/government/publications/hospital-discharge-and-community-support-guidance/hospital-discharge-and-community-support-guidance" }
    ],
    relatedSlugs: ["understanding-hospital-discharge", "managing-follow-up-appointments"]
  },
  {
    slug: "preparing-for-a-doctor-appointment",
    image: "/images/library/articles/preparing-for-a-doctor-appointment.png",
    imageAlt: "Illustration about preparing for a doctor appointment: A simple guide to organising questions and relevant information before a healthcare appointment.",
    imageSourceUrl: "https://github.com/psfaruk/medbriq/blob/main/public/images/library/articles/preparing-for-a-doctor-appointment.png",
    imageLicense: "CC BY 4.0",
    imageAttribution: "MedBriq Health Library — AI-generated illustrative artwork",
    imageOrigin: "PROJECT_ORIGINAL_AI",
    imageReviewStatus: "PENDING",
    title: "Preparing for a Doctor Appointment",
    titleBn: "ডাক্তারের অ্যাপয়েন্টমেন্টের প্রস্তুতি",
    aliases: ["doctor visit preparation", "clinic appointment preparation", "medical appointment checklist"],
    aliasesBn: ["ডাক্তারের কাছে যাওয়ার প্রস্তুতি", "চিকিৎসকের অ্যাপয়েন্টমেন্ট"],
    summary: "A simple guide to organising questions and relevant information before a healthcare appointment.",
    summaryBn: "চিকিৎসকের কাছে যাওয়ার আগে প্রশ্ন ও দরকারি তথ্য গুছিয়ে নেওয়ার একটি সহজ নির্দেশিকা।",
    keyPoints: [
      "Writing down questions can help make the appointment more useful.",
      "Bring relevant reports and a current list of medicines if requested.",
      "Describe concerns honestly and ask for explanations when needed.",
      "Ask what the next step is before the appointment ends."
    ],
    keyPointsBn: [
      "প্রশ্নগুলো লিখে নিলে সাক্ষাৎটি আরও কাজে লাগে।",
      "চাইলে সংশ্লিষ্ট রিপোর্ট এবং বর্তমান ওষুধের তালিকা সঙ্গে আনুন।",
      "সমস্যার কথা সৎভাবে বলুন এবং দরকার হলে ব্যাখ্যা চেয়ে নিন।",
      "সাক্ষাৎ শেষ হওয়ার আগেই জেনে নিন পরের ধাপ কী।",
    ],
    sections: [
      { heading: "Before the appointment", body: "Write down the main questions or concerns you want to discuss. If symptoms or changes are relevant, note when they began and what information the clinician has asked you to bring." },
      { heading: "Information to have available", body: "A current list of medicines, allergies, previous reports and relevant medical history may help the clinician understand the situation. Bring only information relevant to the appointment and follow the clinic's instructions." },
      { heading: "During the conversation", body: "Explain your concerns in your own words, ask what unfamiliar terms mean and request clarification if something is unclear. You can ask whether there are alternative ways to receive information or communication support." },
      { heading: "Before leaving", body: "Check that you understand the agreed next steps, whether any tests or referrals are planned, how results will be communicated and whom to contact if you have questions later." }
    ],
    sources: [{ title: "Make the Most of Your Doctor Visit", publisher: "MedlinePlus, U.S. National Library of Medicine", url: "https://medlineplus.gov/ency/patientinstructions/000860.htm" }],
    relatedSlugs: ["what-to-expect-at-an-outpatient-appointment", "understanding-a-hospital-referral", "keeping-an-updated-medicine-list"]
  },
  {
    slug: "keeping-an-updated-medicine-list",
    image: "/images/library/articles/keeping-an-updated-medicine-list.png",
    imageAlt: "Illustration about keeping an updated medicine list: A guide to keeping an accurate record of medicines and sharing it with healthcare professionals during care transitions.",
    imageSourceUrl: "https://github.com/psfaruk/medbriq/blob/main/public/images/library/articles/keeping-an-updated-medicine-list.png",
    imageLicense: "CC BY 4.0",
    imageAttribution: "MedBriq Health Library — AI-generated illustrative artwork",
    imageOrigin: "PROJECT_ORIGINAL_AI",
    imageReviewStatus: "PENDING",
    title: "Keeping an Updated Medicine List",
    titleBn: "ওষুধের হালনাগাদ তালিকা রাখা",
    aliases: ["medicine list", "medication record", "medicine reconciliation", "current medicines"],
    aliasesBn: ["ওষুধের তালিকা", "মেডিসিন রেকর্ড", "ওষুধের হিসাব"],
    summary: "A guide to keeping an accurate record of medicines and sharing it with healthcare professionals during care transitions.",
    summaryBn: "ওষুধের সঠিক হিসাব রাখা এবং চিকিৎসা বদলের সময় স্বাস্থ্যকর্মীদের সঙ্গে তা ভাগ করে নেওয়ার নির্দেশিকা।",
    keyPoints: [
      "A medicine list can include prescribed and non-prescribed products.",
      "The list should be checked and updated when a clinician changes the plan.",
      "Sharing the list can help different care teams communicate.",
      "Never use a general list to change a prescribed medicine yourself."
    ],
    keyPointsBn: [
      "ওষুধের তালিকায় ডাক্তারের নির্ধারিত ও অন্যান্য ওষুধ-ধন অন্তর্ভুক্ত থাকতে পারে।",
      "চিকিৎসক পরিকল্পনা বদলালে তালিকাটি দেখে হালনাগাদ করা উচিত।",
      "তালিকা ভাগ করে নিলে ভিন্ন ভিন্ন চিকিৎসা দলের মধ্যে যোগাযোগ সহজ হয়।",
      "সাধারণ কোনো তালিকা দেখে নিজে থেকে ডাক্তারের দেওয়া ওষুধ বদলাবেন না।",
    ],
    sections: [
      { heading: "Why keep a list", body: "An up-to-date medicine list can help a healthcare professional understand what a person currently takes, especially when care involves more than one clinic or hospital." },
      { heading: "What information may be recorded", body: "A list may include the name of each medicine, its strength or form as shown on the package or prescription, how it was prescribed to be taken and who prescribed it. Include non-prescription medicines, vitamins and supplements when sharing the list with a clinician." },
      { heading: "Reviewing the list", body: "Check the list with a doctor or pharmacist when medicines are started, stopped or changed. If the list and a prescription do not match, ask the healthcare professional to clarify rather than guessing." },
      { heading: "Privacy and safe use", body: "Keep the record private and share it only with trusted healthcare professionals or a support person when appropriate. The list is a communication aid, not a source of instructions to change treatment." }
    ],
    sources: [{ title: "Keeping Your Medicines Organized", publisher: "MedlinePlus, U.S. National Library of Medicine", url: "https://www.medlineplus.gov/ency/patientinstructions/000600.htm" }],
    relatedSlugs: ["preparing-for-a-doctor-appointment", "understanding-hospital-discharge"]
  },
  {
    slug: "understanding-informed-treatment-consent",
    image: "/images/library/articles/understanding-informed-treatment-consent.png",
    imageAlt: "Illustration about understanding informed consent for treatment: A general explanation of how healthcare professionals discuss a proposed examination, test or treatment before asking for permission.",
    imageSourceUrl: "https://github.com/psfaruk/medbriq/blob/main/public/images/library/articles/understanding-informed-treatment-consent.png",
    imageLicense: "CC BY 4.0",
    imageAttribution: "MedBriq Health Library — AI-generated illustrative artwork",
    imageOrigin: "PROJECT_ORIGINAL_AI",
    imageReviewStatus: "PENDING",
    title: "Understanding Informed Consent for Treatment",
    titleBn: "চিকিৎসার জন্য informed consent বোঝা",
    aliases: ["informed consent", "consent form", "permission for treatment"],
    aliasesBn: ["ইনফর্মড কনসেন্ট", "চিকিৎসার সম্মতি", "সম্মতিপত্র"],
    summary: "A general explanation of how healthcare professionals discuss a proposed examination, test or treatment before asking for permission.",
    summaryBn: "প্রস্তাবিত কোনো পরীক্ষা, টেস্ট বা চিকিৎসার অনুমতি চাওয়ার আগে স্বাস্থ্যকর্মীরা কীভাবে তা নিয়ে আলোচনা করেন — তার সাধারণ ব্যাখ্যা।",
    keyPoints: [
      "Consent involves understanding what is being proposed and having a chance to ask questions.",
      "Information may include expected benefits, possible risks and alternatives.",
      "The person should be able to communicate a voluntary decision.",
      "Legal rules and processes differ by country, age and situation."
    ],
    keyPointsBn: [
      "সম্মতি মানে প্রস্তাবিত বিষয়টি বোঝা এবং প্রশ্ন করার সুযোগ পাওয়া।",
      "তথ্যের মধ্যে সম্ভাব্য উপকার, ঝুঁকি ও বিকল্প জানানো হতে পারে।",
      "রোগীর নিজের ইচ্ছায় সিদ্ধান্ত জানানোর সুযোগ থাকা উচিত।",
      "আইনি নিয়ম ও প্রক্রিয়া দেশ, বয়স ও পরিস্থিতিভেদে আলাদা হয়।",
    ],
    sections: [
      { heading: "What informed consent means", body: "Informed consent is a process in which a healthcare professional explains a proposed examination, test or treatment and checks that the person understands enough to make a decision under the rules that apply." },
      { heading: "Information to discuss", body: "Depending on the situation, the conversation may cover the purpose, expected benefits, important risks, reasonable alternatives and what may happen if the proposed care is not chosen." },
      { heading: "Questions and decisions", body: "A person can ask for more explanation, request an interpreter or communication support and ask for time when the situation allows. A consent form records part of the process but does not replace a conversation." },
      { heading: "Local rules matter", body: "Requirements for children and young people, urgent care and decision-making support vary between countries and circumstances. This general guide is not legal advice; ask the treating team to explain the local process." }
    ],
    sources: [{ title: "Consent to Treatment", publisher: "NHS", url: "https://www.nhs.uk/tests-and-treatments/consent-to-treatment/" }],
    relatedSlugs: ["preparing-for-hospital-admission", "understanding-pre-admission-assessment"]
  },
  {
    slug: "preparing-for-a-video-consultation",
    image: "/images/library/articles/preparing-for-a-video-consultation.png",
    imageAlt: "Illustration about preparing for a video consultation: A guide to what a remote video appointment may involve and how to plan for communication and privacy.",
    imageSourceUrl: "https://github.com/psfaruk/medbriq/blob/main/public/images/library/articles/preparing-for-a-video-consultation.png",
    imageLicense: "CC BY 4.0",
    imageAttribution: "MedBriq Health Library — AI-generated illustrative artwork",
    imageOrigin: "PROJECT_ORIGINAL_AI",
    imageReviewStatus: "PENDING",
    title: "Preparing for a Video Consultation",
    titleBn: "ভিডিও কনসালটেশনের প্রস্তুতি",
    aliases: ["telehealth appointment", "video doctor visit", "remote consultation"],
    aliasesBn: ["ভিডিও ডাক্তার দেখানো", "অনলাইন চিকিৎসা পরামর্শ"],
    summary: "A guide to what a remote video appointment may involve and how to plan for communication and privacy.",
    summaryBn: "ভিডিওতে চিকিৎসকের সঙ্গে দূর থেকে সাক্ষাতে কী থাকতে পারে এবং যোগাযোগ ও গোপনীয়তার পরিকল্পনা কীভাবে করবেন — তার নির্দেশিকা।",
    keyPoints: [
      "A video appointment is a remote conversation with a healthcare professional.",
      "The service should explain how to join and what to do if the connection fails.",
      "A video call may not be suitable for every clinical need.",
      "A face-to-face appointment may be arranged if an examination is needed."
    ],
    keyPointsBn: [
      "ভিডিও অ্যাপয়েন্টমেন্ট মানে স্বাস্থ্যকর্মীর সঙ্গে দূর থেকে কথা বলা।",
      "কীভাবে যুক্ত হবেন এবং সংযোগ কাটা পড়লে কী করবেন — তা সেবাটিরই ব্যাখ্যা করে দেওয়ার কথা।",
      "প্রতিটি চিকিৎসা প্রয়োজনের জন্য ভিডিও কল উপযুক্ত নাও হতে পারে।",
      "শরীর পরীক্ষা করা দরকার হলে সরাসরি দেখা করার ব্যবস্থা হতে পারে।",
    ],
    sections: [
      { heading: "What a video consultation is", body: "A video consultation allows a person to speak with a healthcare professional using a supported phone, tablet or computer. The provider explains which service or secure link will be used." },
      { heading: "Before the appointment", body: "Check the appointment time and the instructions supplied by the clinic. Choose a private place where you can speak comfortably and ask the provider what to do if the connection does not work." },
      { heading: "During the call", body: "The clinician may ask questions, review information and discuss next steps. Let them know if you cannot hear or understand something, or if you need another communication method." },
      { heading: "When another appointment is needed", body: "Some concerns require a physical examination, a test or another form of assessment. The clinician may arrange a face-to-face visit or a different service if video is not suitable." }
    ],
    sources: [{ title: "Video Consultations", publisher: "NHS", url: "https://www.nhs.uk/nhs-services/gps/video-consultations/" }],
    relatedSlugs: ["preparing-for-a-doctor-appointment", "what-to-expect-at-an-outpatient-appointment"]
  },
  {
    slug: "managing-follow-up-appointments",
    image: "/images/library/articles/managing-follow-up-appointments.png",
    imageAlt: "Illustration about managing follow-up appointments: An overview of why a care team may arrange another appointment and how to keep track of the next steps.",
    imageSourceUrl: "https://github.com/psfaruk/medbriq/blob/main/public/images/library/articles/managing-follow-up-appointments.png",
    imageLicense: "CC BY 4.0",
    imageAttribution: "MedBriq Health Library — AI-generated illustrative artwork",
    imageOrigin: "PROJECT_ORIGINAL_AI",
    imageReviewStatus: "PENDING",
    title: "Managing Follow-up Appointments",
    titleBn: "ফলো-আপ অ্যাপয়েন্টমেন্ট পরিচালনা",
    aliases: ["follow up visit", "review appointment", "clinic follow-up"],
    aliasesBn: ["ফলোআপ ভিজিট", "পরবর্তী সাক্ষাৎ", "রিভিউ অ্যাপয়েন্টমেন্ট"],
    summary: "An overview of why a care team may arrange another appointment and how to keep track of the next steps.",
    summaryBn: "চিকিৎসা দল কেন আরেকটি সাক্ষাতের ব্যবস্থা করতে পারে এবং পরের ধাপগুলো কীভাবে খেয়াল রাখবেন — তার ধারণা।",
    keyPoints: [
      "A follow-up visit may review progress, discuss results or coordinate further care.",
      "The date and booking method depend on the provider.",
      "Ask how results will be shared and whom to contact if the appointment details are missing.",
      "If an appointment cannot be attended, contact the service to ask about rearranging it."
    ],
    keyPointsBn: [
      "ফলো-আপ সাক্ষাতে অগ্রগতি দেখা, রিপোর্ট নিয়ে আলোচনা বা পরবর্তী চিকিৎসার সমন্বয় হতে পারে।",
      "তারিখ ও বুকিংয়ের পদ্ধতি নির্ভর করে সেবাদাতার ওপর।",
      "জিজ্ঞেস করুন রিপোর্ট কীভাবে জানানো হবে এবং সাক্ষাতের তথ্য না পেলে কার সঙ্গে যোগাযোগ করবেন।",
      "সাক্ষাতে আসতে না পারলে সেবার সঙ্গে যোগাযোগ করে নতুন সময়ের ব্যবস্থা করুন।",
    ],
    sections: [
      { heading: "Why follow-up may be arranged", body: "A healthcare professional may arrange another appointment to review symptoms, discuss test results, check how a care plan is working or coordinate a referral or further assessment." },
      { heading: "Keeping track", body: "Record the appointment date, time, location or joining details and the department's contact information. Keep any requested reports or questions ready for the next discussion." },
      { heading: "Changes to an appointment", body: "If the date or time is unsuitable, contact the clinic as early as possible and ask how to rearrange it. Local waiting times and booking processes vary." },
      { heading: "After the follow-up", body: "Before the conversation ends, ask what has been agreed, whether another appointment is needed and how to get help if the plan is unclear." }
    ],
    sources: [{ title: "Hospital and Specialist Appointments in the NHS App", publisher: "NHS England Digital", url: "https://digital.nhs.uk/services/nhs-app/nhs-app-features/hospital-referrals-and-appointments-in-the-nhs-app" }],
    relatedSlugs: ["understanding-a-hospital-referral", "planning-post-hospital-care-and-support", "preparing-for-a-doctor-appointment"]
  }
];

export const ARTICLES_BATCH10: Article[] = entries.map((entry) => ({
  ...entry,
  category: "care-processes",
  whenToSeekHelp: [
    "Ask the healthcare service responsible for your care to explain local procedures, timelines and contact details.",
    "If instructions are unclear or your circumstances change, contact the care team rather than relying on a general online guide."
  ],
  author: CONTENT_AUTHOR,
  medicalReviewer: null,
  status: "PUBLISHED",
  publishedAt: "2026-12-02",
  updatedAt: "2026-12-02",
  reviewedAt: null,
  emergencyNote: null
}));
