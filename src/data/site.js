import { contactConfig, createDirectWhatsAppUrl } from "../config/contactConfig.js";

export const advocate = {
  name: "M. Tamilselvan, B.Com., LLB",
  title: "Advocate - Madras High Court",
  court: "Madras High Court",
  location: "Korukkupet, Chennai, Tamil Nadu",
  phones: ["7418787369", "9080276545"],
  email: contactConfig.email,
  address:
    "No.132/114, Ennore High Road, Karnesan Nagar, Korukkupet, Chennai - 600021",
  officeHours: "Monday to Saturday, 10:00 AM - 7:00 PM",
  whatsapp: contactConfig.whatsappNumber
};

export const disclaimerText =
  "This website is for informational purposes only and does not constitute solicitation, advertisement, legal advice, or advocate-client relationship. Visitors may contact the advocate voluntarily.";

export const socialLinks = [
  {
    key: "whatsapp",
    label: "WhatsApp",
    icon: "whatsapp",
    url: createDirectWhatsAppUrl(),
    color: "#25d366"
  },
  {
    key: "call",
    label: "Call",
    icon: "phone",
    url: `tel:+91${contactConfig.phoneDisplay}`,
    color: "#c8a75d"
  },
  {
    key: "facebook",
    label: "Facebook",
    icon: "facebook",
    url: "https://facebook.com/",
    color: "#1877f2"
  },
  {
    key: "instagram",
    label: "Instagram",
    icon: "instagram",
    url: "https://instagram.com/",
    color: "#e4405f"
  },
  {
    key: "linkedin",
    label: "LinkedIn",
    icon: "linkedin",
    url: "https://linkedin.com/",
    color: "#0a66c2"
  },
  {
    key: "youtube",
    label: "YouTube",
    icon: "youtube",
    url: "https://youtube.com/",
    color: "#ff0000"
  },
  {
    key: "x",
    label: "X",
    icon: "x",
    url: "https://x.com/",
    color: "#111111"
  },
  {
    key: "google",
    label: "Google Business Profile",
    icon: "google",
    url: "https://maps.google.com/",
    color: "#4285f4"
  }
];

export const practiceAreas = [
  {
    title: "Civil Litigation",
    slug: "civil-litigation",
    icon: "scales",
    keywords: "Civil Lawyer Chennai, Advocate in Chennai",
    description:
      "Information and representation support for civil disputes, claims, injunctions, and related court proceedings.",
    intro:
      "Civil litigation concerns disputes between individuals, families, businesses, or institutions where legal rights, obligations, property, contracts, or remedies are examined by a court.",
    whoNeeds:
      "People facing civil notices, injunction issues, recovery claims, property-related disputes, or contested rights may seek legal guidance.",
    process: ["Initial fact discussion", "Document review", "Legal notice or reply", "Filing or defence", "Court representation"],
    faqs: [
      ["What documents are useful in a civil case?", "Notices, agreements, receipts, ownership papers, communication records, and prior court documents are commonly reviewed."],
      ["Can every civil dispute go to court immediately?", "The suitable remedy depends on facts, documents, limitation, jurisdiction, and urgency."]
    ]
  },
  {
    title: "Criminal Law",
    slug: "criminal-law",
    icon: "court",
    keywords: "Criminal Lawyer Chennai, High Court Advocate Chennai",
    description:
      "Legal guidance for criminal matters, procedural rights, case preparation, and court representation.",
    intro:
      "Criminal law matters require timely attention to procedure, facts, rights, and the available legal remedies before the appropriate court.",
    whoNeeds:
      "Individuals involved in complaints, FIR-related concerns, summons, trial proceedings, or criminal appeals may require legal assistance.",
    process: ["Understand allegations", "Review available records", "Assess legal remedy", "Prepare application or response", "Representation before court"],
    faqs: [
      ["What should I do after receiving a criminal summons?", "Read the summons carefully, preserve records, and seek legal guidance before the listed date."],
      ["Is early legal advice important?", "Early advice can help a person understand procedure, documents, and available lawful options."]
    ]
  },
  {
    title: "Family Law",
    slug: "family-law",
    icon: "people",
    keywords: "Family Lawyer Chennai, Advocate in Korukkupet",
    description:
      "Assistance with family-related legal concerns handled with confidentiality and careful attention.",
    intro:
      "Family law matters involve sensitive personal issues and require careful, confidential, and legally informed handling.",
    whoNeeds:
      "People dealing with matrimonial disputes, maintenance, custody, domestic concerns, or settlement discussions may seek guidance.",
    process: ["Confidential consultation", "Fact and document review", "Legal option discussion", "Drafting or filing", "Court or mediation support"],
    faqs: [
      ["Are family matters kept confidential?", "Client confidentiality is treated as a core professional responsibility."],
      ["Can documents help in family disputes?", "Yes. Identity documents, marriage records, communication records, and financial records may be relevant."]
    ]
  },
  {
    title: "Property Disputes",
    slug: "property-disputes",
    icon: "document",
    keywords: "Property Advocate Chennai, Agreement Verification Chennai",
    description:
      "Guidance on property disputes, verification, title-related concerns, and document review.",
    intro:
      "Property matters often depend on title documents, possession, encumbrance records, approvals, and transaction history.",
    whoNeeds:
      "Buyers, sellers, landlords, tenants, heirs, and parties in ownership or possession disputes may require document-based guidance.",
    process: ["Collect title records", "Verify ownership chain", "Review encumbrance and tax records", "Identify legal concerns", "Provide document guidance"],
    faqs: [
      ["What is reviewed in property verification?", "Title deeds, encumbrance certificates, tax receipts, approvals, and possession documents are commonly examined."],
      ["Can property disputes be urgent?", "Some matters involving possession, injunctions, or limitation may require prompt attention."]
    ]
  },
  {
    title: "Legal Notice",
    slug: "legal-notice",
    icon: "notice",
    keywords: "Legal Notice Chennai, Documentation Lawyer",
    description:
      "Drafting and response guidance for legal notices based on the facts and applicable law.",
    intro:
      "A legal notice is a formal communication that records facts, grievances, demands, and the legal position of the sender or recipient.",
    whoNeeds:
      "People who need to send a notice or respond to one in civil, property, consumer, family, or contractual matters may seek drafting support.",
    process: ["Understand facts", "Review supporting records", "Prepare draft", "Finalize after review", "Dispatch or respond"],
    faqs: [
      ["Should a legal notice include documents?", "Relevant details from documents may be referred to, depending on the matter."],
      ["Can I ignore a legal notice?", "It is generally better to understand the notice and available options before deciding how to respond."]
    ]
  },
  {
    title: "Documentation",
    slug: "documentation",
    icon: "file",
    keywords: "Documentation Lawyer, Agreement Verification Chennai",
    description:
      "Review of agreements, affidavits, undertakings, and legal documents for clarity and legal relevance.",
    intro:
      "Legal documentation requires clear language, accurate facts, enforceable clauses, and awareness of possible legal consequences.",
    whoNeeds:
      "Individuals and businesses preparing affidavits, agreements, undertakings, notices, or replies may need document review.",
    process: ["Collect draft or facts", "Review legal purpose", "Check clauses and risks", "Revise language", "Finalize document"],
    faqs: [
      ["Why review an agreement before signing?", "Review helps identify unclear clauses, missing terms, and possible legal concerns."],
      ["Can old documents be reviewed?", "Yes. Existing agreements and records may be reviewed to understand rights and obligations."]
    ]
  },
  {
    title: "Bail Matters",
    slug: "bail-matters",
    icon: "shield",
    keywords: "Bail Lawyer Chennai, Criminal Lawyer Chennai",
    description:
      "Legal assistance with bail-related applications and procedural requirements before appropriate courts.",
    intro:
      "Bail matters involve liberty, procedural requirements, case facts, allegations, and the jurisdiction of the appropriate court.",
    whoNeeds:
      "Individuals or families dealing with arrest concerns, remand, FIR-related issues, or pending criminal proceedings may need bail guidance.",
    process: ["Review FIR or records", "Assess jurisdiction", "Prepare application", "File before court", "Represent hearing"],
    faqs: [
      ["Which court handles bail?", "The appropriate court depends on the offence, stage, jurisdiction, and facts."],
      ["Are documents needed for bail?", "Case records, identity documents, and supporting facts may be required."]
    ]
  },
  {
    title: "Consumer Cases",
    slug: "consumer-cases",
    icon: "balance",
    keywords: "Consumer Court Lawyer, Legal Consultation Chennai",
    description:
      "Guidance for consumer complaints, service concerns, and documentation for dispute proceedings.",
    intro:
      "Consumer matters may involve service deficiency, defective goods, unfair trade practices, billing issues, or delayed delivery.",
    whoNeeds:
      "Consumers with invoices, complaints, service records, warranty papers, or written communication may seek legal guidance.",
    process: ["Review purchase records", "Assess complaint history", "Prepare notice or complaint", "File before forum", "Attend proceedings"],
    faqs: [
      ["What records help in consumer disputes?", "Bills, warranty cards, emails, messages, photos, and service complaint numbers are useful."],
      ["Can service issues become consumer cases?", "Yes, where facts and documents support a consumer law remedy."]
    ]
  },
  {
    title: "High Court Matters",
    slug: "high-court-matters",
    icon: "columns",
    keywords: "High Court Advocate Chennai, Madras High Court Advocate",
    description:
      "Representation and legal guidance for matters before the Madras High Court, subject to case facts.",
    intro:
      "High Court matters require careful preparation, procedural clarity, and focused presentation before the court.",
    whoNeeds:
      "Parties with writs, appeals, revisions, petitions, or other High Court-related proceedings may require guidance.",
    process: ["Assess maintainability", "Review records", "Draft petition or response", "File matter", "Court appearance"],
    faqs: [
      ["Can every issue be filed in High Court?", "Maintainability depends on the facts, legal remedy, jurisdiction, and procedural requirements."],
      ["Are certified copies useful?", "Certified copies and complete case records are often important for High Court proceedings."]
    ]
  },
  {
    title: "Cheque Bounce",
    slug: "cheque-bounce",
    icon: "notice",
    keywords: "Cheque Bounce Advocate Chennai, Legal Notice Chennai",
    description: "Guidance on cheque dishonour notices, complaint preparation, and related court procedure.",
    intro: "Cheque dishonour matters involve statutory timelines, notice requirements, documents, and court procedure.",
    whoNeeds: "Payees or drawers involved in dishonoured cheque transactions may need advice on notices, replies, or complaints.",
    process: ["Review cheque and memo", "Check limitation", "Draft notice or reply", "Prepare complaint", "Court representation"],
    faqs: [["Is timeline important?", "Yes. Cheque dishonour matters are strongly timeline-dependent."], ["What documents are needed?", "Cheque copy, bank return memo, notice records, and transaction details are commonly reviewed."]]
  },
  {
    title: "Agreement Verification",
    slug: "agreement-verification",
    icon: "file",
    keywords: "Agreement Verification Chennai, Documentation Lawyer",
    description: "Review support for rental, business, property, and personal agreements before signing.",
    intro: "Agreement verification helps parties understand clauses, obligations, risks, and missing terms before signing.",
    whoNeeds: "Tenants, landlords, buyers, sellers, partners, and businesses may request agreement review.",
    process: ["Review draft", "Identify obligations", "Check risk clauses", "Suggest revisions", "Finalize after discussion"],
    faqs: [["Can rental agreements be reviewed?", "Yes. Rent, deposit, lock-in, maintenance, and termination clauses are commonly checked."], ["Is verbal understanding enough?", "Written terms usually provide clearer evidence of obligations."]]
  },
  {
    title: "Labour Law",
    slug: "labour-law",
    icon: "people",
    keywords: "Labour Lawyer Chennai, Advocate in Chennai",
    description: "Guidance for employment disputes, workplace documentation, and labour-related legal concerns.",
    intro: "Labour and employment matters involve rights, duties, contracts, records, and statutory processes.",
    whoNeeds: "Employees, employers, and workers dealing with workplace disputes or documentation may seek legal guidance.",
    process: ["Understand employment facts", "Review records", "Assess forum and remedy", "Draft communication", "Proceed as required"],
    faqs: [["Are employment documents important?", "Offer letters, salary records, communications, and termination letters may be relevant."], ["Can both employers and employees seek guidance?", "Yes. The legal position depends on facts and records."]]
  },
  {
    title: "Corporate Consultation",
    slug: "corporate-consultation",
    icon: "court",
    keywords: "Corporate Legal Consultation Chennai, Documentation Lawyer",
    description: "Legal guidance for business documentation, notices, agreements, and dispute prevention.",
    intro: "Corporate consultation focuses on documents, compliance awareness, transaction clarity, and dispute management.",
    whoNeeds: "Small businesses, founders, traders, and service providers may need legal document and dispute guidance.",
    process: ["Discuss business need", "Review records", "Identify legal exposure", "Draft or revise documents", "Plan next steps"],
    faqs: [["Can small businesses request consultation?", "Yes. Clear documents and notices can help manage risk."], ["Are contracts reviewed?", "Business contracts may be reviewed for clarity, obligations, and risk areas."]]
  },
  {
    title: "Motor Accident Claims",
    slug: "motor-accident-claims",
    icon: "shield",
    keywords: "Motor Accident Claims Chennai, Legal Consultation Chennai",
    description: "Assistance with motor accident claim documents, procedure, and tribunal-related guidance.",
    intro: "Motor accident claims require accident records, medical documents, insurance details, and tribunal procedure.",
    whoNeeds: "Injured persons, families, or parties involved in accident claim proceedings may need legal assistance.",
    process: ["Collect accident records", "Review medical documents", "Assess claim documents", "Prepare petition", "Tribunal proceedings"],
    faqs: [["What documents are useful?", "FIR, accident records, insurance details, medical bills, and income records may be useful."], ["Is timing important?", "Prompt document collection helps preserve important claim records."]]
  },
  {
    title: "Inheritance Matters",
    slug: "inheritance-matters",
    icon: "document",
    keywords: "Inheritance Lawyer Chennai, Property Advocate Chennai",
    description: "Legal guidance on succession, heirship, property transfer concerns, and family property documentation.",
    intro: "Inheritance matters can involve family records, succession documents, property papers, and competing claims.",
    whoNeeds: "Legal heirs, family members, and property holders dealing with succession or transfer questions may seek guidance.",
    process: ["Review family and property records", "Identify legal heirs", "Assess required documents", "Prepare applications or notices", "Proceed before authority or court"],
    faqs: [["What records are needed?", "Death certificate, legal heir documents, title records, and family details may be reviewed."], ["Can inheritance affect property sale?", "Yes. Clear succession and title records are often important before transfer."]]
  }
];

export const blogPosts = [
  {
    slug: "legal-notice-basics",
    category: "Legal Awareness",
    title: "What to Know Before Sending a Legal Notice",
    author: "Advocate M. Tamilselvan",
    readingTime: "4 min read",
    excerpt:
      "A legal notice should clearly state the facts, grievance, requested action, and supporting documents before it is issued.",
    body:
      "A legal notice is a formal written communication. It should be based on accurate facts, relevant documents, and a clear request. Before sending one, it is useful to collect agreements, receipts, messages, emails, and any prior communication connected with the dispute."
  },
  {
    slug: "civil-case-basic-steps",
    category: "Civil Law",
    title: "Basic Steps in a Civil Case",
    author: "Advocate M. Tamilselvan",
    readingTime: "5 min read",
    excerpt:
      "Civil proceedings usually involve pleadings, notices, evidence, hearings, and orders, depending on the nature of the dispute.",
    body:
      "Civil cases generally begin with facts and documents. The process may include legal notice, plaint or petition, written statement, interim applications, evidence, arguments, and orders. The actual path depends on jurisdiction, limitation, relief sought, and urgency."
  },
  {
    slug: "property-verification-documents",
    category: "Property Law",
    title: "Important Documents for Property Legal Verification",
    author: "Advocate M. Tamilselvan",
    readingTime: "5 min read",
    excerpt:
      "Title deeds, encumbrance records, tax receipts, approvals, and possession documents are commonly reviewed in property matters.",
    body:
      "Property verification usually involves title deeds, parent documents, encumbrance certificates, tax records, approvals, patta or revenue records, possession documents, and identity details of parties. Missing or inconsistent records should be reviewed carefully."
  },
  {
    slug: "family-dispute-advocate-guidance",
    category: "Family Law",
    title: "When to Consult an Advocate for Family Disputes",
    author: "Advocate M. Tamilselvan",
    readingTime: "4 min read",
    excerpt:
      "Early legal guidance can help parties understand rights, obligations, documents, and lawful dispute resolution options.",
    body:
      "Family disputes often involve sensitive facts and personal records. Early legal guidance can help a person understand available remedies, relevant documents, confidentiality, and the proper forum for resolution."
  }
];

export const faqs = [
  ["How can I contact an advocate in Chennai?", "You may contact Advocate M. Tamilselvan by phone, WhatsApp, email, or the enquiry form on this website."],
  ["Does contacting through this website create an advocate-client relationship?", "No. Contacting through this website does not by itself create an advocate-client relationship."],
  ["What documents should I bring for legal consultation?", "Bring notices, agreements, receipts, identity documents, court papers, communication records, and any other documents connected with the issue."],
  ["Does the advocate handle Madras High Court matters?", "Yes, matters connected with the Madras High Court may be discussed subject to facts, documents, and maintainability."],
  ["Is client information kept confidential?", "Client confidentiality and professional ethics guide the handling of legal enquiries and matters."],
  ["Can I get help with property document verification?", "Yes. Property papers, title records, encumbrance records, and related documents may be reviewed."]
];

export const legalGuides = [
  "Property Checklist",
  "Rental Agreement Checklist",
  "Consumer Complaint Guide",
  "Legal Notice Guide"
];
