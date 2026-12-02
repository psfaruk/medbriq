import type { Article, ContentSource } from "../types";
import { CONTENT_AUTHOR } from "../types";

/**
 * Batch 11: patient access, communication and shared-care processes.
 * Sources include UK service guidance; local processes and legal requirements vary.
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
    slug: "requesting-a-copy-of-medical-records",
    image: "/images/library/articles/requesting-a-copy-of-medical-records.png",
    imageAlt: "Illustration about requesting a copy of medical records: A general guide to asking the organisation that holds a person's records how to access a copy of them.",
    imageSourceUrl: "https://github.com/psfaruk/medbriq/blob/main/public/images/library/articles/requesting-a-copy-of-medical-records.png",
    imageLicense: "CC BY 4.0",
    imageAttribution: "MedBriq Health Library — AI-generated illustrative artwork",
    imageOrigin: "PROJECT_ORIGINAL_AI",
    imageReviewStatus: "PENDING",
    title: "Requesting a Copy of Medical Records",
    titleBn: "মেডিকেল রেকর্ডের কপি চাওয়া",
    aliases: ["access medical records", "health records request", "copy of patient records"],
    aliasesBn: ["মেডিকেল রেকর্ড সংগ্রহ", "স্বাস্থ্য নথির কপি"],
    summary: "A general guide to asking the organisation that holds a person's records how to access a copy of them.",
    summaryBn: "আপনার রেকর্ড যে প্রতিষ্ঠানের কাছে আছে, সেখান থেকে কপি পাওয়ার উপায় কীভাবে জানতে চাইবেন — তার সাধারণ নির্দেশিকা।",
    keyPoints: ["Records are usually held by the clinic, hospital or provider that created them.", "The provider explains its identity-check and request process.", "Some information may have special privacy or access rules.", "Keep copies secure and share them only with appropriate people."],
    sections: [
      { heading: "Who holds the records", body: "Medical records may be held by a hospital, clinic, laboratory or other healthcare organisation. Start by asking the organisation that provided the care which team manages record requests." },
      { heading: "How to make a request", body: "The organisation can explain whether it accepts requests online, in writing or through a records office. It may need to confirm the person's identity and clarify which dates, visits or documents are being requested." },
      { heading: "Privacy and representation", body: "Rules about access by parents, guardians, family members or another representative vary by country, age and circumstance. A provider may need the patient's permission or other documentation before sharing records." },
      { heading: "Keeping records secure", body: "Store copies in a private place and share them only with trusted healthcare professionals or another person when appropriate. Ask the provider how to report a missing or incorrect document." }
    ],
    sources: [{ title: "Getting Copies of Medical Records", publisher: "NHS England", url: "https://www.england.nhs.uk/contact-us/common-questions/how-do-i-get-a-copy-of-my-health-medical-records/" }],
    relatedSlugs: ["preparing-for-a-doctor-appointment", "understanding-hospital-discharge"]
  },
  {
    slug: "understanding-lab-results-and-reference-ranges",
    title: "Understanding Lab Results and Reference Ranges",
    titleBn: "ল্যাব রিপোর্ট ও রেফারেন্স রেঞ্জ বোঝা",
    aliases: ["read lab results", "test report explanation", "reference interval", "abnormal lab result"],
    aliasesBn: ["ল্যাব রিপোর্ট বোঝা", "রেফারেন্স রেঞ্জ", "পরীক্ষার ফলাফল"],
    summary: "A patient-friendly guide to reading the layout of a laboratory report without treating a number as a diagnosis.",
    summaryBn: "ল্যাব রিপোর্টের গঠন যেভাবে পড়বেন — একটি সহজ নির্দেশিকা, যাতে কোনো একটি সংখ্যাকেই রোগ নির্ণয় ভেবে নেওয়া না হয়।",
    keyPoints: ["Reference ranges can differ between laboratories and test methods.", "A result outside a range does not always mean disease.", "A result within a range does not rule out every health concern.", "Discuss the report with the clinician who requested it."],
    sections: [
      { heading: "What a report may show", body: "A laboratory report may include the test name, result, measurement unit, reference range and a flag that indicates a value outside the laboratory's stated interval. The exact layout varies." },
      { heading: "Why reference ranges differ", body: "Laboratories may use different equipment, methods and reference populations. Some ranges also differ by age or other relevant factors. Compare a result with the range printed on that specific report rather than a number found elsewhere." },
      { heading: "What an unusual result means", body: "A value outside a reference range may or may not indicate a health problem. A value inside the range does not guarantee that everything is normal. The clinician considers symptoms, history, examination and other tests." },
      { heading: "Discussing the report", body: "Ask the clinician what the test was intended to assess, whether the result needs follow-up and how you will receive any next steps. Do not diagnose yourself or change treatment based on a report alone." }
    ],
    sources: [{ title: "How to Understand Your Lab Results", publisher: "MedlinePlus, U.S. National Library of Medicine", url: "https://www.medlineplus.gov/lab-tests/how-to-understand-your-lab-results/" }],
    relatedSlugs: ["preparing-for-a-doctor-appointment", "managing-follow-up-appointments", "complete-blood-count-cbc"]
  },
  {
    slug: "giving-feedback-about-healthcare",
    title: "Giving Feedback or Raising a Concern About Healthcare",
    titleBn: "স্বাস্থ্যসেবা নিয়ে মতামত বা অভিযোগ জানানো",
    aliases: ["patient feedback", "healthcare complaint", "raise a care concern"],
    aliasesBn: ["রোগীর মতামত", "চিকিৎসাসেবা নিয়ে অভিযোগ", "সেবার মান নিয়ে কথা বলা"],
    summary: "An overview of how a patient can ask a provider about its feedback or concern process.",
    summaryBn: "সেবাদাতার কাছে মতামত বা অভিযোগ জানানোর প্রক্রিয়া কী, তা রোগী কীভাবে জেনে নিতে পারেন — তার ধারণা।",
    keyPoints: ["Providers usually have a process for receiving feedback and concerns.", "It may help to describe what happened and what response is being requested.", "A trusted support person or advocate may help where appropriate.", "Complaint procedures and external review routes differ by country and provider."],
    sections: [
      { heading: "Starting a conversation", body: "If a person has a concern about communication, an appointment or a service, they may first ask the provider which team can discuss it. Some concerns can be clarified directly with the staff involved." },
      { heading: "Preparing the information", body: "It may help to note the date, location, service involved and a clear description of the concern. Keep copies of relevant letters or messages and avoid sharing unnecessary personal information." },
      { heading: "Getting support", body: "A trusted person or an independent patient-support service may help someone understand the local process or communicate their concerns. Rules about making a complaint on behalf of another person vary." },
      { heading: "What happens next", body: "The provider should explain how it acknowledges, reviews and responds to concerns under its own policy. This guide uses NHS England material as an example; it does not describe the complaint rights or deadlines in Bangladesh or other countries." }
    ],
    sources: [{ title: "Feedback and Complaints About NHS Services", publisher: "NHS England", url: "https://www.england.nhs.uk/contact-us/feedback-and-complaints/complaint/" }],
    relatedSlugs: ["preparing-for-a-doctor-appointment", "understanding-hospital-discharge"]
  },
  {
    slug: "requesting-interpreter-and-communication-support",
    title: "Requesting Interpreter and Communication Support",
    titleBn: "দোভাষী ও যোগাযোগ সহায়তা চাওয়া",
    aliases: ["medical interpreter", "language support", "communication assistance", "sign language interpreter"],
    aliasesBn: ["হাসপাতালে দোভাষী", "ভাষাগত সহায়তা", "যোগাযোগ সহায়তা"],
    summary: "A guide to telling a healthcare service about language, hearing, vision or other communication needs before an appointment.",
    summaryBn: "সাক্ষাতের আগে ভাষা, শোনা, দেখা বা অন্য কোনো যোগাযোগের প্রয়োজন চিকিৎসা সেবাকে জানানোর নির্দেশিকা।",
    keyPoints: ["Tell the provider what support would help as early as possible.", "Support may include an interpreter or another communication format.", "Do not assume a family member must interpret sensitive clinical information.", "Available services and costs depend on the provider and local rules."],
    sections: [
      { heading: "Why communication support matters", body: "People need to understand information about their care and be able to ask questions. An interpreter or another communication adjustment may help a person take part in a consultation." },
      { heading: "How to request support", body: "Contact the clinic or department before the appointment and explain the language or communication support needed. Ask what options are available and whether the support has been arranged." },
      { heading: "During the appointment", body: "Tell the care team if the interpretation or communication method is not clear. Ask for important information to be repeated or provided in a format that can be understood." },
      { heading: "Privacy and local availability", body: "Professional interpreting arrangements, costs and eligibility vary between health systems. Ask the provider how confidentiality is handled and what alternatives exist if the preferred support is unavailable." }
    ],
    sources: [{ title: "Interpreting and Communication Support", publisher: "Chelsea and Westminster Hospital NHS Foundation Trust", url: "https://www.chelwest.nhs.uk/your-visit/advice-and-support/interpreting-services" }],
    relatedSlugs: ["preparing-for-a-doctor-appointment", "preparing-for-a-video-consultation"]
  },
  {
    slug: "requesting-a-second-medical-opinion",
    image: "/images/library/articles/requesting-a-second-medical-opinion.png",
    imageAlt: "Illustration about requesting a second medical opinion: A general explanation of discussing uncertainty about a diagnosis or care plan and asking how another clinician's opinion may be arranged.",
    imageSourceUrl: "https://github.com/psfaruk/medbriq/blob/main/public/images/library/articles/requesting-a-second-medical-opinion.png",
    imageLicense: "CC BY 4.0",
    imageAttribution: "MedBriq Health Library — AI-generated illustrative artwork",
    imageOrigin: "PROJECT_ORIGINAL_AI",
    imageReviewStatus: "PENDING",
    title: "Requesting a Second Medical Opinion",
    titleBn: "দ্বিতীয় চিকিৎসকের মতামত চাওয়া",
    aliases: ["second opinion", "another specialist opinion", "independent medical opinion"],
    aliasesBn: ["দ্বিতীয় মতামত", "অন্য চিকিৎসকের পরামর্শ"],
    summary: "A general explanation of discussing uncertainty about a diagnosis or care plan and asking how another clinician's opinion may be arranged.",
    summaryBn: "রোগ নির্ণয় বা চিকিৎসা পরিকল্পনা নিয়ে অনিশ্চয়তা জানানো এবং অন্য চিকিৎসকের মতামত কীভাবে নেওয়া যায় — তার সাধারণ ব্যাখ্যা।",
    keyPoints: ["A second opinion is a review by another qualified clinician.", "Start by asking the current team to explain anything that is unclear.", "A second opinion may require a referral and access to relevant records.", "Do not delay urgent assessment or change treatment while waiting without clinical advice."],
    sections: [
      { heading: "What a second opinion means", body: "A second opinion is an assessment by another clinician who reviews the available information and provides an additional professional view. The second clinician may agree with the first opinion or reach a different conclusion." },
      { heading: "Discussing the request", body: "A person can explain what they are uncertain about and ask the current clinician what options exist for another review. The clinician or provider can explain whether a referral is needed and how records may be shared." },
      { heading: "Preparing for another review", body: "Relevant reports, previous test results and a clear list of questions may help the next clinician understand the situation. Ask which records will be transferred and who coordinates ongoing care." },
      { heading: "Continuity and local rules", body: "Access, funding, referral requirements and patient rights differ between health systems. Do not stop or delay urgent care while waiting for another opinion; ask the treating team how to manage care during the process." }
    ],
    sources: [{ title: "Getting a Second Opinion", publisher: "The Patients Association", url: "https://www.patients-association.org.uk/getting-a-second-opinion" }],
    relatedSlugs: ["understanding-a-hospital-referral", "requesting-a-copy-of-medical-records", "managing-follow-up-appointments"]
  },
  {
    slug: "shared-decision-making-with-care-team",
    image: "/images/library/articles/shared-decision-making-with-care-team.png",
    imageAlt: "Illustration about shared decision-making with the care team: An introduction to conversations that combine clinical evidence with a person's questions, priorities and preferences.",
    imageSourceUrl: "https://github.com/psfaruk/medbriq/blob/main/public/images/library/articles/shared-decision-making-with-care-team.png",
    imageLicense: "CC BY 4.0",
    imageAttribution: "MedBriq Health Library — AI-generated illustrative artwork",
    imageOrigin: "PROJECT_ORIGINAL_AI",
    imageReviewStatus: "PENDING",
    title: "Shared Decision-Making With the Care Team",
    titleBn: "চিকিৎসক দলের সঙ্গে যৌথ সিদ্ধান্ত নেওয়া",
    aliases: ["shared decision making", "care choices", "treatment discussion"],
    aliasesBn: ["যৌথ সিদ্ধান্ত", "চিকিৎসার বিকল্প নিয়ে আলোচনা"],
    summary: "An introduction to conversations that combine clinical evidence with a person's questions, priorities and preferences.",
    summaryBn: "এমন আলোচনার পরিচিতি, যেখানে চিকিৎসাগত প্রমাণের সঙ্গে রোগীর নিজের প্রশ্ন, অগ্রাধিকার ও পছন্দকেও জায়গা দেওয়া হয়।",
    keyPoints: ["The clinician explains relevant options and evidence.", "The person can describe what matters to them and ask questions.", "Family or carers may be involved if the person wants and rules allow.", "The agreed plan and review point should be made clear."],
    sections: [
      { heading: "What shared decision-making means", body: "Shared decision-making is a conversation in which a healthcare professional explains relevant options and evidence while listening to the person's priorities, circumstances and preferences." },
      { heading: "Discussing options", body: "Depending on the situation, the discussion may cover the purpose of each option, possible benefits and risks, practical consequences and what may happen if a person chooses to wait or not proceed." },
      { heading: "Involving supporters", body: "A person may want a family member, friend, carer or advocate to help them understand information or remember the discussion. Involvement should respect the person's wishes, privacy and applicable safeguarding or consent rules." },
      { heading: "Recording the plan", body: "Before the discussion ends, check that everyone understands what has been agreed, who is responsible for the next step and when the plan will be reviewed. Ask for a written summary when available." }
    ],
    sources: [
      { title: "Shared Decision-Making", publisher: "NHS England", url: "https://www.england.nhs.uk/personalisedcare/shared-decision-making/" },
      { title: "Shared Decision-Making Recommendations", publisher: "National Institute for Health and Care Excellence (NICE)", url: "https://www.nice.org.uk/guidance/ng197/chapter/Recommendations" }
    ],
    relatedSlugs: ["understanding-informed-treatment-consent", "preparing-for-a-doctor-appointment"]
  },
  {
    slug: "arranging-a-medicine-review",
    title: "Arranging a Medicine Review",
    titleBn: "ওষুধের পর্যালোচনার ব্যবস্থা করা",
    aliases: ["medication review", "structured medicine review", "pharmacist review"],
    aliasesBn: ["ওষুধ পর্যালোচনা", "ফার্মাসিস্টের সঙ্গে ওষুধ নিয়ে আলোচনা"],
    summary: "An overview of a planned conversation with a pharmacist or clinician to review a person's current medicines.",
    summaryBn: "ফার্মাসিস্ট বা চিকিৎসকের সঙ্গে বর্তমান ওষুধ নিয়ে আগাম পরিকল্পিত আলোচনার একটি ধারণা।",
    keyPoints: ["A review can check whether the medicine list is accurate and understood.", "Bring a current list of medicines and relevant hospital letters if requested.", "The clinician may discuss questions or concerns about medicines.", "Do not stop or change medicines based on this general guide."],
    sections: [
      { heading: "What a medicine review is", body: "A medicine review is a structured conversation with a pharmacist or another qualified healthcare professional about the medicines a person currently uses and any questions or concerns they have." },
      { heading: "Preparing for the discussion", body: "A current list can include prescribed medicines, non-prescription products, vitamins and supplements. If available, bring relevant prescription information or hospital discharge documents." },
      { heading: "Topics to discuss", body: "The reviewer may check whether the list is up to date, explain the purpose of medicines, discuss possible unwanted effects or interactions and clarify who to contact with further questions." },
      { heading: "Changes and follow-up", body: "Only the responsible healthcare professional should advise whether a medicine should be changed. Ask who will update the record, how any agreed change will be communicated and whether another review is needed." }
    ],
    sources: [{ title: "Medicines and How to Manage Them", publisher: "Guy's and St Thomas' NHS Foundation Trust", url: "https://www.guysandstthomas.nhs.uk/health-information/medicines-and-how-to-manage-them" }],
    relatedSlugs: ["keeping-an-updated-medicine-list", "preparing-for-a-doctor-appointment"]
  },
  {
    slug: "booking-a-specialist-referral-appointment",
    title: "Booking a Specialist Appointment After Referral",
    titleBn: "রেফারেলের পর বিশেষজ্ঞের অ্যাপয়েন্টমেন্ট নেওয়া",
    aliases: ["specialist referral booking", "hospital referral appointment", "e-referral"],
    aliasesBn: ["বিশেষজ্ঞের অ্যাপয়েন্টমেন্ট", "হাসপাতালের রেফারেল বুকিং"],
    summary: "A general guide to confirming what happens after a clinician refers someone to a specialist service.",
    summaryBn: "চিকিৎসক বিশেষজ্ঞ সেবায় রেফার করার পরে কী হয় — তা জেনে নিশ্চিত করার সাধারণ নির্দেশিকা।",
    keyPoints: ["The referral service or clinic explains how the first appointment is arranged.", "Keep the referral details and contact information available.", "Ask how to change an appointment or what to do if no details arrive.", "Digital booking systems and eligibility differ by provider."],
    sections: [
      { heading: "What happens after referral", body: "A referral sends relevant information from one healthcare service to another so a specialist team can consider the person's needs. The receiving service explains whether it will contact the person or whether another booking step is required." },
      { heading: "Confirming appointment details", body: "Check the clinic name, date, time, location or joining instructions and any information the service asks you to bring. Contact the referring or receiving service if the booking information is missing." },
      { heading: "Questions before the visit", body: "Ask whether previous reports will be shared, whether any preparation is required and who to contact if the appointment needs to change. Requirements depend on the specialist service." },
      { heading: "Digital services and local differences", body: "Some health systems provide online referral portals or apps. Access rules, identity checks and booking options vary; use only the official service named by the provider." }
    ],
    sources: [{ title: "Book a Hospital or Clinic Appointment Using the NHS e-Referral Service", publisher: "NHS", url: "https://www.nhs.uk/nhs-services/hospitals/book-an-appointment/" }],
    relatedSlugs: ["understanding-a-hospital-referral", "managing-follow-up-appointments", "preparing-for-a-doctor-appointment"]
  },
  {
    slug: "changing-or-cancelling-a-hospital-appointment",
    title: "Changing or Cancelling a Hospital Appointment",
    titleBn: "হাসপাতালের অ্যাপয়েন্টমেন্ট পরিবর্তন বা বাতিল",
    aliases: ["reschedule hospital appointment", "cancel clinic appointment", "missed appointment"],
    aliasesBn: ["অ্যাপয়েন্টমেন্টের তারিখ বদলানো", "হাসপাতালের সাক্ষাৎ বাতিল"],
    summary: "A practical overview of contacting a clinic when an appointment cannot be attended or needs to be rearranged.",
    summaryBn: "সাক্ষাতে আসতে না পারলে বা সময় বদলাতে হলে ক্লিনিকের সঙ্গে কীভাবে যোগাযোগ করবেন — ব্যবহারিক একটি ধারণা।",
    keyPoints: ["Use the contact route supplied by the clinic or appointment notice.", "Contact the service as early as possible if plans change.", "Ask whether the referral or waiting-list status is affected.", "Keep confirmation of any new date or cancellation."],
    sections: [
      { heading: "When plans change", body: "Illness, transport problems, school or work commitments and other circumstances can make an appointment difficult to attend. Contact the clinic or booking service as soon as possible rather than simply not attending." },
      { heading: "What information to provide", body: "The service may ask for the appointment reference, patient details and preferred alternative dates. Use the contact information in the official appointment notice." },
      { heading: "Confirming the new arrangement", body: "Ask whether the appointment has been cancelled, moved or placed back into a queue. Keep any confirmation message and check the new date, time and location." },
      { heading: "If an appointment was missed", body: "Contact the service to ask what happens next and whether a new referral or booking is required. Waiting-time and rebooking rules vary by provider and country." }
    ],
    sources: [
      { title: "Book a Hospital or Clinic Appointment Using the NHS e-Referral Service", publisher: "NHS", url: "https://www.nhs.uk/nhs-services/hospitals/book-an-appointment/" },
      { title: "Hospital Referrals and Appointments", publisher: "NHS App Help", url: "https://www.nhs.uk/nhs-app/help/appointments/hospital-and-other-appointments/" }
    ],
    relatedSlugs: ["booking-a-specialist-referral-appointment", "managing-follow-up-appointments"]
  },
  {
    slug: "involving-family-or-carers-in-care-decisions",
    title: "Involving Family or Carers in Care Decisions",
    titleBn: "চিকিৎসার সিদ্ধান্তে পরিবার বা পরিচর্যাকারীকে যুক্ত করা",
    aliases: ["family involvement in care", "carer participation", "support person at appointment"],
    aliasesBn: ["চিকিৎসায় পরিবারের অংশগ্রহণ", "কেয়ারগিভারকে যুক্ত করা"],
    summary: "An explanation of how a person may ask to involve a trusted supporter in conversations about their care while respecting privacy and consent.",
    summaryBn: "গোপনীয়তা ও সম্মতির মর্যাদা রেখে নিজের চিকিৎসা-আলোচনায় বিশ্বস্ত কাউকে যুক্ত করার ইচ্ছা কীভাবে জানানো যায় — তার ব্যাখ্যা।",
    keyPoints: ["The patient should be asked whom they want involved when possible.", "A supporter may help remember information and communicate questions.", "Health information should be shared with permission and under local rules.", "The person's own preferences and privacy remain important."],
    sections: [
      { heading: "Why involve a supporter", body: "A family member, friend or carer may help someone prepare questions, understand information or remember the next steps from an appointment. The person receiving care should be asked whether they want this support." },
      { heading: "Agreeing what can be shared", body: "Before sharing private health information, the care team should follow the applicable consent, confidentiality and safeguarding rules. A person can explain which supporter may be involved and what information they are comfortable sharing." },
      { heading: "During care discussions", body: "A supporter can help the person express their questions and preferences, but should not replace the person's own voice when they can take part. Ask the clinician to explain information directly to the patient as well." },
      { heading: "When the person needs decision support", body: "Rules for children, young people and people who need help making a decision vary by jurisdiction and situation. Ask the treating team to explain the local process; this guide is not legal advice." }
    ],
    sources: [
      { title: "Shared Decision-Making Recommendations", publisher: "National Institute for Health and Care Excellence (NICE)", url: "https://www.nice.org.uk/guidance/ng197/chapter/Recommendations" },
      { title: "Consent to Treatment", publisher: "NHS", url: "https://www.nhs.uk/tests-and-treatments/consent-to-treatment/" }
    ],
    relatedSlugs: ["shared-decision-making-with-care-team", "understanding-informed-treatment-consent", "preparing-for-a-doctor-appointment"]
  }
];

export const ARTICLES_BATCH11: Article[] = entries.map((entry) => ({
  ...entry,
  category: "care-processes",
  whenToSeekHelp: [
    "Ask the healthcare service responsible for your care to explain its local process, contact details and any required documents.",
    "If instructions or privacy arrangements are unclear, ask the provider before sharing information or making a decision."
  ],
  author: CONTENT_AUTHOR,
  medicalReviewer: null,
  status: "PUBLISHED",
  publishedAt: "2026-12-02",
  updatedAt: "2026-12-02",
  reviewedAt: null,
  emergencyNote: null
}));
