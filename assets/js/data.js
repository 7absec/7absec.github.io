/* =========================================================================
   PORTFOLIO DATA — edit this file to update the site. No build step needed.
   Dates: "YYYY-MM" or "YYYY-MM-DD". Use null for "Present" / "N/A".
   ========================================================================= */
window.PORTFOLIO = {
  profile: {
    name: "Aaftab Khan",
    handle: "7absec",
    title: "Cybersecurity Consultant",
    tagline: "Offensive security, identity & AI security, from red team labs to enterprise consulting.",
    location: "Mumbai, Maharashtra, India",
    about:
      "Cybersecurity professional with 6+ years of hands-on experience across information security analysis, " +
      "penetration testing and enterprise consulting at KPMG. 30+ industry certifications spanning web, API, " +
      "mobile and Active Directory attacks, cloud and identity security, and agentic AI architecture.",
    focus: ["Offensive Security", "Identity & Access", "Cloud Security", "AI Security", "GRC"],
    /* group: professional | security | social */
    links: [
      { label: "LinkedIn",  url: "https://www.linkedin.com/in/7absec",  icon: "linkedin",  group: "professional" },
      { label: "GitHub",    url: "https://github.com/7absec",           icon: "github",    group: "professional" },
      { label: "Amazon Author", url: "https://www.amazon.com/stores/author/B0HPXFSPXR", icon: "amazon", group: "professional", handle: "Author page · Amazon" },
      { label: "HackerOne", url: "https://hackerone.com/7absec",        icon: "hackerone", group: "security" },
      { label: "TryHackMe", url: "https://tryhackme.com/p/7absec",      icon: "tryhackme", group: "security" },
      { label: "YouTube",   url: "https://www.youtube.com/@7absec",     icon: "youtube",   group: "social" },
      { label: "Instagram", url: "https://www.instagram.com/7absec",    icon: "instagram", group: "social" },
      { label: "Facebook",  url: "https://www.facebook.com/7absec",     icon: "facebook",  group: "social" }
      // { label: "Email", url: "mailto:you@example.com", icon: "mail", group: "professional" }
    ]
  },

  experience: [
    {
      id: "kpmg",
      company: "KPMG Assurance and Consulting Services LLP", short: "KPMG",
      location: "Mumbai, Maharashtra · Onsite",
      roles: [
        { title: "Consultant",           start: "2026-04", end: null },
        { title: "Associate Consultant", start: "2025-04", end: "2026-03" },
        { title: "Analyst",              start: "2023-11", end: "2025-03" }
      ]
    },
    {
      company: "MapleCloud Technologies", short: "MCT",
      location: "Navi Mumbai, Maharashtra · Hybrid",
      roles: [{ title: "Cybersecurity Analyst", start: "2022-03", end: "2022-10" }]
    },
    {
      company: "CyberSmithSECURE Pvt. Ltd.", short: "CSS",
      location: "Mumbai, Maharashtra · Remote",
      roles: [{ title: "Information Security Analyst", start: "2020-09", end: "2022-03" }]
    }
  ],

  education: [
    { id: "amity",      program: "MBA, Data Science", school: "Amity University Online, Noida", grade: "8.26 CGPA", start: "2024-01", end: "2026-01" },
    { id: "aiktc",      program: "B.E., Computer Engineering", school: "Anjuman-I-Islam's Kalsekar Technical Campus, Panvel", grade: "8.84 CGPA", start: "2019-08", end: "2023-06" },
    { id: "ses-college", program: "HSC (Science)", school: "S.E.S. Jr. College, Kalamboli", grade: "86.92%", start: "2018-06", end: "2019-03" },
    { id: "ses-school", program: "SSC", school: "S.E.S. High School, Kalamboli", grade: "93.20%", start: "2016-06", end: "2017-03" }
  ],

  /* category: offensive | defensive | cloud | ai | foundation */
  certifications: [
    { name: "Microsoft Certified: Cybersecurity Architect Expert (SC-100)", issuer: "Microsoft", issued: "2026-07-11", expires: "2027-07-26", category: "cloud" },
    { name: "Microsoft Certified: Cloud and AI Security Engineer Associate (SC-500)", issuer: "Microsoft", issued: "2026-07-25", expires: "2027-07-26", category: "cloud" },
    { name: "Claude Certified Associate - Foundations", issuer: "Anthropic", issued: "2026-11-20", expires: "2027-11-20", category: "ai" },
    { name: "Claude Certified Architect - Professional", issuer: "Anthropic", issued: "2026-10-30", expires: "2027-10-30", category: "ai" },
    { name: "Microsoft Certified: AI Transformation Leader (AB-731)", issuer: "Microsoft", issued: "2026-09-21", expires: null, category: "ai" },
    { name: "Microsoft Certified: AI Business Professional (AB-730)", issuer: "Microsoft", issued: "2026-09-19", expires: null, category: "ai" },
    { name: "Microsoft Certified: Azure AI Apps and Agents Developer Associate (AI-103)", issuer: "Microsoft", issued: "2026-06-23", expires: "2027-06-24", category: "ai" },
    { name: "Microsoft Certified: Agentic AI Business Solutions Architect (AB-100)", issuer: "Microsoft", issued: "2026-06-23", expires: "2027-06-24", category: "ai" },
    { name: "Certified Partner Specialist Gemini Enterprise Agent Development", issuer: "Google", issued: "2026-06-23", expires: "2026-12-23", category: "ai" },
    { name: "Certified Partner Specialist Gemini Enterprise Deployment", issuer: "Google", issued: "2026-06-19", expires: "2026-12-19", category: "ai" },
    { name: "Claude Certified Architect - Foundation", issuer: "Anthropic", issued: "2026-06-12", expires: "2027-06-12", category: "ai" },
    { name: "Microsoft Certified: Identity and Access Administrator Associate (SC-300)", issuer: "Microsoft", issued: "2026-06-07", expires: "2027-06-08", category: "cloud" },
    { name: "Microsoft Certified: Security, Compliance, and Identity Fundamentals (SC-900)", issuer: "Microsoft", issued: "2026-04-24", expires: null, category: "cloud" },
    { name: "Certified Binary Fuzzing and Reversing Professional (CBFRPro)", issuer: "The SecOps Group", issued: "2026-01-26", expires: null, category: "offensive" },
    { name: "Certified Red Team Professional (CRTP)", issuer: "Altered Security", issued: "2025-02-04", expires: null, category: "offensive" },
    { name: "Fortinet Certified Associate (FCA)", issuer: "Fortinet · IBM", issued: "2025-02", expires: null, category: "defensive" },
    { name: "FCA - FortiGate Operator", issuer: "Fortinet · IBM", issued: "2025-02", expires: null, category: "defensive" },
    { name: "Certified API Pentester (C-APIPen)", issuer: "The SecOps Group", issued: "2025-01-31", expires: null, category: "offensive" },
    { name: "Certified Mobile Pentester (CMPen-Android)", issuer: "The SecOps Group", issued: "2024-11-09", expires: null, category: "offensive" },
    { name: "Certified Blockchain Practitioner (CBP)", issuer: "The SecOps Group", issued: "2024-11-07", expires: null, category: "offensive" },
    { name: "Multi-Cloud Red Team Analyst (MCRTA)", issuer: "CyberWarFare Labs", issued: "2024-10-20", expires: null, category: "offensive" },
    { name: "OWASP SAMM v2.0", issuer: "OWASP SAMM", issued: "2024-09-30", expires: null, category: "defensive" },
    { name: "Google IT Support Professional Certificate", issuer: "Google · Coursera", issued: "2024-08-19", expires: null, category: "foundation" },
    { name: "Certified Network Security Practitioner (CNSP)", issuer: "The SecOps Group", issued: "2024-06-08", expires: null, category: "defensive" },
    { name: "Google Cybersecurity Professional Certificate", issuer: "Google · Coursera", issued: "2023-12-17", expires: null, category: "foundation" },
    { name: "Cyber Crime Investigation Officer (CCIO)", issuer: "Information Sharing and Analysis Centre", issued: "2023-11-03", expires: null, category: "defensive" },
    { name: "API Penetration Testing", issuer: "APIsec University", issued: "2023-07-25", expires: null, category: "offensive" },
    { name: "CWL Certified Cyber Security Analyst (C3SA)", issuer: "CyberWarFare Labs", issued: "2023-07-20", expires: null, category: "defensive" },
    { name: "Certified in Cybersecurity (CC)", issuer: "(ISC)²", issued: "2023-05-29", expires: null, category: "foundation" },
    { name: "Certified Ethical Hacker (CEH) Practical", issuer: "EC-Council", issued: "2023-01-31", expires: "2026-01-30", category: "offensive" },
    { name: "Certified AppSec Practitioner (CAP)", issuer: "The SecOps Group", issued: "2022-12-28", expires: null, category: "offensive" },
    { name: "DLP 9.0: Administrator", issuer: "Forcepoint", issued: "2022-10-03", expires: null, category: "defensive" }
  ],

  /* Shown in its own subsection, separate from the cybersecurity certifications */
  otherCertifications: [
    { name: "Certified Personal Trainer", issuer: "Institute of Nutrition and Fitness Sciences (INFS)", issued: "2025-09", expires: "2029-09" },
    { name: "Certificate Course in Entrepreneurship", issuer: "Indian School of Business & CSC Academy", issued: "2024-06", expires: null },
    { name: "KLiC Web Designing", issuer: "Maharashtra Knowledge Corporation Limited (MKCL)", issued: "2019-03", expires: null },
    { name: "MS-CIT", issuer: "Maharashtra Knowledge Corporation Limited (MKCL)", issued: "2017-07", expires: null }
  ],

  certCategories: {
    offensive:  { label: "Offensive Security", color: "#ff6b8b" },
    defensive:  { label: "Defensive & Network", color: "#4fd1c5" },
    cloud:      { label: "Cloud & Identity", color: "#63a4ff" },
    ai:         { label: "AI & Agentic", color: "#b388ff" },
    foundation: { label: "Foundations", color: "#f6c453" }
  },

  /* Books (self-published). Every book shows an AI-assistance disclosure.
     Fields: title (required), subtitle, date "YYYY-MM-DD", formats ["Kindle","Paperback"],
     url (Amazon/store link), cover (image URL or assets/img/... path), description,
     ai (optional custom disclosure text; defaults to aiDisclosure below). */
  aiDisclosure: "Written with AI assistance. Drafted with AI tools, then reviewed, edited and fact-checked by the author.",
  books: [
    // { title: "Book title", subtitle: "", date: "2026-11-01", formats: ["Kindle", "Paperback"],
    //   url: "https://www.amazon.com/dp/XXXXXXXXXX", cover: "", description: "" }
  ],

  publications: [
    { title: "ML-Based Phishing Website Detection Using Domain Name Features", journal: "International Journal of Computer Techniques (IJCT)", date: "2025-10-28" },
    { title: "Leveraging Blockchain Technology for Enhanced IT Governance and Compliance Management", journal: "International Journal for Research in Applied Science and Engineering Technology (IJRASET)", date: "2024-05-31" },
    { title: "Didactic Solutions: A Service-based Application for Corporate Training Program and eLearning Modality", journal: "International Journal of Science & Engineering Development Research (IJSDR)", date: "2023-04-16" }
  ],

  /* category: professional | academic   kind: award | achievement
     assoc: id of the experience/education entry it is associated with
     (kpmg | aiktc | ses-college | ses-school | amity). Omit if none. */
  awards: [
    { title: "Cyber Guardian", issuer: "KPMG", date: "2026-03", category: "professional", kind: "award", assoc: "kpmg" },
    { title: "SPOT Award", issuer: "KPMG", date: "2025-09", category: "professional", kind: "award", assoc: "kpmg" },
    { title: "1st Runner-Up, Web Solving", issuer: "Anjuman-I-Islam's Kalsekar Technical Campus, Panvel", date: "2023-03", category: "academic", kind: "award", assoc: "aiktc" },
    { title: "2nd Rank in HSC", issuer: "S.E.S. Jr. College, Kalamboli", date: "2019-05", category: "academic", kind: "achievement", assoc: "ses-college" },
    { title: "Scholarship for Higher Education (INSPIRE Scheme)", issuer: "Department of Science & Technology, Govt. of India", date: "2019-05", category: "academic", kind: "achievement" },
    { title: "Certificate of Appreciation for Educational Excellence", issuer: "Rotary Club of Kalamboli", date: "2017-07", category: "academic", kind: "award", assoc: "ses-school" },
    { title: "Certificate of Appreciation for Educational Excellence", issuer: "Balwant Phalke Natyagrah, Panvel", date: "2017-07", category: "academic", kind: "award", assoc: "ses-school" },
    { title: "1st Rank in SSC", issuer: "S.E.S. High School, Kalamboli", date: "2017-06", category: "academic", kind: "achievement", assoc: "ses-school" },
    { title: "Certificate of Appreciation, RSP", issuer: "Traffic Safety Force and Civil Defense, Nagpur", date: "2017-03", category: "academic", kind: "award", assoc: "ses-school" },
    { title: "Intermediate Grade Drawing Examination", issuer: "Govt. of Maharashtra Drawing Grade Examinations", date: "2016-09", category: "academic", kind: "award", assoc: "ses-school" },
    { title: "Certificate of Appreciation, RSP", issuer: "Traffic Safety Force and Civil Defense, Navi Mumbai", date: "2014-02", category: "academic", kind: "award", assoc: "ses-school" },
    { title: "2nd Prize, Slogan Writing on Traffic Rules", issuer: "Navi Mumbai Police Headquarters", date: "2014-02", category: "academic", kind: "award", assoc: "ses-school" }
  ],

  /* Extra-curriculars: drafted from the GitHub profile + Excel sheets; edit freely.
     icon: book | github | hackerone | tryhackme | youtube | dumbbell | palette | star
     status (optional) shows a badge, link (optional) adds a button. */
  extracurriculars: [
    {
      title: "Open-source security tools", kind: "Open source", icon: "github",
      text: "Builds and shares mobile and AI security tooling: Frida-Install, Pushcrt, AndroidNativeScanner, intent-hijack-demo and llm-chain-goat, a deliberately vulnerable LLM playground with chained flaws.",
      tags: ["Android", "Frida", "LLM security"],
      link: { label: "GitHub", url: "https://github.com/7absec" }
    },
    {
      title: "Bug bounty & CTFs", kind: "Hacking", icon: "hackerone",
      text: "Security researcher on HackerOne, with ongoing hands-on practice on TryHackMe labs and capture-the-flag challenges.",
      tags: ["Web", "API", "Mobile"],
      link: { label: "HackerOne", url: "https://hackerone.com/7absec" }
    },
    {
      title: "Autoreels", kind: "Content creation", icon: "youtube",
      text: "A faceless cartoon YouTube channel that runs itself: scripting, voices, stickman animation, SEO, scheduled uploads and an analytics learning loop, all with local AI.",
      tags: ["Automation", "Local AI", "YouTube"],
      link: { label: "Project", url: "https://github.com/7absec/Autoreels" }
    }
  ],

  volunteering: [
    { org: "HackerNova", role: "Event Coordinator", start: "2025-04", end: null, cause: "Science and Technology" },
    { org: "Information Sharing and Analysis Centre (ISAC)", role: "Cybercrime First Responder", start: "2023-11", end: null },
    { org: "(ISC)² Bengaluru Chapter", role: "Candidate Member", start: "2023-04", end: null },
    { org: "Ethical Hackers Club (EHC), AIKTC", role: "Founder & President", start: "2023-01", end: "2024-10" },
    { org: "Google Developer Student Clubs (GDSC), AIKTC", role: "Technical Team Member", start: "2021-08", end: "2022-07" }
  ]
};
