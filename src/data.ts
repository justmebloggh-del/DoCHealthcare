import { Doctor, Department, Testimonial, BlogArticle } from './types';

export const HOSPITAL_INFO = {
  name: "DOC HEALTHCARE",
  slogan: "Accredited 24/7 Clinical Services, Diagnostics, & Family Care 🩺",
  emergencyPhone: "+233 55 734 7892",
  genericEmergency: "+233 55 734 7892",
  whatsappNumber: "233593385801",
  facebookUrl: "https://www.facebook.com/profile.php?id=100063904160276",
  email: "dochealthcare01042020@gmail.com",
  locations: [
    {
      name: "Teshie Beach Road Campus",
      address: "Teshie Beach Road, Teshie, Ghana",
      phone: "+233 55 734 7892",
      mapEmbedPlaceholder: "Teshie Beach Road, Teshie, Ghana"
    },
    {
      name: "Roman Junction OPD Hub",
      address: "Teshie Roman Junction & Beach Road, Accra, Ghana",
      phone: "+233 55 734 7892",
      mapEmbedPlaceholder: "Teshie Roman Junction, Accra, Ghana"
    }
  ],
  workingHours: [
    { days: "Emergency & Inpatient", hours: "Open 24 Hours / 7 Days a week" },
    { days: "Clinical Labs & Pharmacy", hours: "Open 24 Hours / 365 Days a year" },
    { days: "Outpatient & Consultations", hours: "08:00 AM - 08:00 PM, Monday - Saturday" }
  ]
};

export const DEPARTMENTS: Department[] = [
  {
    id: "outpatient",
    name: "Outpatient Department",
    shortDescription: "Primary and secondary clinical consultations, preventive physicals, and specialized family health.",
    description: "Our Outpatient Department (OPD) is designed for efficient, compassionate, and high-precision diagnostic and preventive care. With top clinicians representing various internal medicine specialties, we ensure that you receive world-class care without necessitating an overnight stay.",
    iconName: "Stethoscope",
    headOfDepartment: "Dr. Alistair Reed, FACP",
    contactEmergency: "+233 55 734 7892",
    servicesOffered: [
      "Comprehensive Annual Physicals & Screenings",
      "Specialty Chronic Care: Hypertension & Diabetes",
      "Immunization, Vaccinations & Pediatric Wellness Checks",
      "Ambulatory Heart Monitoring & Wearable ECGs",
      "Dietary Consulting & Nutritional Health Plans"
    ]
  },
  {
    id: "inpatient",
    name: "Inpatient Department",
    shortDescription: "Fully integrated hospital suites, pediatric wards, and expert critical nursing panels.",
    description: "When inpatient admission is required, DOC HEALTHCARE provides clean, spacious, and extremely professional medical-surgical suites. Supported by state-of-the-art telemetry and an expert panel of on-call specialists, we prioritize patient recovery, dignity, and infection-free healing.",
    iconName: "Heart",
    headOfDepartment: "Dr. Sarah Jenkins, MD",
    contactEmergency: "+233 55 734 7892",
    servicesOffered: [
      "24/7 Monitored Telemetry & Intermediate Wards",
      "Post-Surgical Acute Recovery Suites",
      "Dedicated Pediatric Hospitalist Units",
      "Interdisciplinary Pain Management Protocols",
      "Patient-Focused Dietetic & Physical Therapy Liaison"
    ]
  },
  {
    id: "emergency",
    name: "Emergency Services",
    shortDescription: "Rapid critical trauma ICU resuscitation and zero-delay ambulance dispatch.",
    description: "At DOC HEALTHCARE, emergency care is a critical lifetime commitment. Our Level-1 trauma response team is immediately prepared 24/7 to handle critical cardiac events, acute strokes, orthopedic trauma, and complex pediatric crises with high-speed medical dispatch.",
    iconName: "ShieldAlert",
    headOfDepartment: "Dr. Elena Rostova, MD (Triage Chief)",
    contactEmergency: "+233 55 734 7892",
    servicesOffered: [
      "24/7 Immediate Emergency Resuscitation (ICU-Grade)",
      "Dedicated Cardiac Catheterization Lab Activation",
      "State-of-the-Art Ambulance Fleets (ALS-Equipped)",
      "Express Stroke and Infusion Protocols",
      "On-Site Disaster Management & Quick-Triage Bays"
    ]
  },
  {
    id: "maternity",
    name: "Maternity & Obstetrics",
    shortDescription: "Comprehensive prenatal wellness, painless delivery suites, and advanced fetal monitoring.",
    description: "Bringing a new life into the world is a sacred and beautiful experience. Our Family Maternity Center provides specialized obstetrician-gynecologists, midwives, and neonatal specialists in a serene, safety-guided environment equipped for both routine and high-risk deliveries.",
    iconName: "Baby",
    headOfDepartment: "Dr. Sarah Jenkins, MD (OB/GYN Director)",
    contactEmergency: "+233 55 734 7892",
    servicesOffered: [
      "Advanced Prenatal Fetal Growth Monitoring",
      "Private Labor, Delivery, and Recovery Wards",
      "Painless Delivery Epidural Consulting",
      "Neonatal Intensive Care Unit (NICU - Level III)",
      "Postpartum Counseling & Lactation Coaching"
    ]
  },
  {
    id: "surgery",
    name: "Surgical Department",
    shortDescription: "Minimally invasive therapies, general surgery, and state-of-the-art robotic theatres.",
    description: "Our board-certified general and orthopedic surgeons use top-tier surgical advances, centering minimally invasive and laparoscopy procedures to ensure minimal blood loss, brief hospital admissions, and high-speed postsurgery recovery.",
    iconName: "Activity",
    headOfDepartment: "Dr. Michael Vance, MD, FACS",
    contactEmergency: "+233 55 734 7892",
    servicesOffered: [
      "Minimally Invasive Laparoscopic Interventions",
      "Orthopedic Joint Replacement & Arthroscopy",
      "Cardiovascular Repair and Pacemaker Fittings",
      "Robotic-Assisted General Surgical Procedures",
      "Ambulation Recovery and Physical Therapy"
    ]
  },
  {
    id: "laboratory",
    name: "Pathology & Laboratory",
    shortDescription: "Accredited multi-specialty molecular biology, endocrinology, and tumor panel tests.",
    description: "Clinical decisions are built on diagnostic precision. DOC HEALTHCARE Pathology and Laboratory operates with accredited diagnostic systems to perform endocrine profiles, metabolic blood-work, and histology screenings with immediate digital reporting.",
    iconName: "Beaker",
    headOfDepartment: "Dr. Elena Rostova, MD (Pathologist)",
    contactEmergency: "+233 55 734 7892",
    servicesOffered: [
      "Endocrine Profiling (FSH, LH, Prolactin, AMH)",
      "High-Sensitivity Oncological Biomarker Screening",
      "Allied Health General Biomarker and Lipid Chemistry",
      "Advanced Cervical HPV DNA and Pap-Culture Pathology",
      "Immuno-Hematology Panels & Pre-Marital Genotyping"
    ]
  },
  {
    id: "pharmacy",
    name: "Clinical Pharmacy",
    shortDescription: "Accredited 24/7 medication dispensation with doorstep cold-chain delivery service.",
    description: "The DOC HEALTHCARE Pharmacy guarantees continuous, verified access to genuine pharmaceuticals. Operating under continuous pharmacist-supervised checks, we offer direct consultations, medication reconciliations, and 24-hour temperature-safe home prescription delivery services.",
    iconName: "Stethoscope",
    headOfDepartment: "Pharm. Charles Vance, RPh",
    contactEmergency: "+233 55 734 7892",
    servicesOffered: [
      "24/7 Prescription Dispensation & Counseling",
      "Doorstep Delivery within local neighborhoods",
      "Temperature-Controlled Drug Cargo Transports",
      "Automated Medication Refill programs",
      "Safe Disposal & Drug Interaction Cross-Checks"
    ]
  },
  {
    id: "equipment",
    name: "Medical Equipment & Consumables",
    shortDescription: "Hiring and buying diathermy, ultrasound, ECG, suction, and CTG machines, plus patient monitors and consumables.",
    description: "DOC HEALTHCARE supplies healthcare facilities and independent practitioners with reliable medical equipment and consumables, available for both short-term hire and outright purchase. Based at our Teshie Roman Junction / Teshie 1st Junction center and open 24 hours, our team helps you find the right equipment fit for your clinical or home-care situation, with fast turnaround and after-sale support.",
    iconName: "Wrench",
    headOfDepartment: "DOC Healthcare Equipment & Consumables Team",
    contactEmergency: "020 537 9858 / 053 536 6177",
    servicesOffered: [
      "Diathermy Machines — Hire or Buy",
      "Ultrasound Machines — Hire or Buy",
      "ECG Machines — Hire or Buy",
      "Suction Machines — Hire or Buy",
      "CTG Machines — Hire or Buy",
      "Patient Monitors — Hire or Buy",
      "Blood Pressure Monitors — Hire or Buy",
      "Glucometers — Hire or Buy",
      "Examination Beds & Ward Screens — Hire or Buy",
      "All Medical Consumables"
    ]
  },
  {
    id: "gynaecology",
    name: "Gynaecology Clinic (Fibroid & Fertility Specialist Center)",
    shortDescription: "Dedicated fibroid and fertility specialist care spanning preconception through menopausal wellness.",
    description: "Our Gynaecology Clinic is a dedicated Fibroid & Fertility Specialist Center at Teshie Roman Junction / Teshie 1st Junction, open 24 hours, every day including holidays. From preconception planning through labour, delivery, and postnatal recovery, our specialists provide compassionate, comprehensive women's health care across every life stage.",
    iconName: "Venus",
    headOfDepartment: "DOC Healthcare Gynaecology & Fertility Specialist Team",
    contactEmergency: "059 887 1990",
    servicesOffered: [
      "Preconception Care",
      "Antenatal Care",
      "Labour & Delivery",
      "Postnatal Care",
      "Family Planning & Contraception",
      "Menopausal Care",
      "Gynaecology Infections",
      "Paediatric Gynaecology",
      "Adolescent Gynaecology",
      "Uro-Gynaecology",
      "Cosmetic Gynaecology"
    ]
  }
];

export const DOCTORS: Doctor[] = [
  {
    id: "dr-sarah-jenkins",
    name: "Dr. Sarah Jenkins",
    specialty: "Maternity, Gynecology & Obstetrics",
    qualification: "MD, Board-Certified OB/GYN (Johns Hopkins University)",
    image: "female_doc_1",
    availability: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
    timeSlot: "08:00 AM - 04:00 PM",
    bio: "Dr. Sarah Jenkins has dedicated over 15 years to maternity care, advanced fetal monitoring, and low-stress delivery suites. She operates extensive screenings for high-risk pregnancies and reproductive endocrine disorders with compassionate care.",
    experienceYears: 15,
    location: "Teshie Beach Road Campus"
  },
  {
    id: "dr-michael-vance",
    name: "Dr. Michael Vance",
    specialty: "Chief of Surgery & Orthopedics",
    qualification: "MD, FACS, Orthopedic Surgery Fellow (Stanford Medicine)",
    image: "male_doc_1",
    availability: ["Monday", "Wednesday", "Friday"],
    timeSlot: "09:00 AM - 03:00 PM",
    bio: "Dr. Michael Vance pioneered minimally invasive arthroscopy systems at our surgical wing. He is passionate about active patient rehabilitation, general surgical excellence, and teaching hands-on medical scan tech.",
    experienceYears: 18,
    location: "Teshie Beach Road Campus"
  },
  {
    id: "dr-alistair-reed",
    name: "Dr. Alistair Reed",
    specialty: "Cardio-Rhythm & Outpatient Specialist",
    qualification: "MD, FACP (Harvard Medical School)",
    image: "male_doc_2",
    availability: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    timeSlot: "10:00 AM - 05:00 PM",
    bio: "Dr. Alistair Reed guides our continuous heart care clinics. He specializes in lightweight, wearable 7-day Holter tracking, catching silent cardiac arrhythmias, blood pressure spikes, and helping patients make clean, heart-mindful lifestyle changes.",
    experienceYears: 14,
    location: "Roman Junction OPD Hub"
  },
  {
    id: "dr-elena-rostova",
    name: "Dr. Elena Rostova",
    specialty: "Clinical Pathologist & Laboratory Director",
    qualification: "MD, PhD in Molecular Pathology (Cambridge Hospital)",
    image: "female_doc_2",
    availability: ["Tuesday", "Thursday", "Saturday"],
    timeSlot: "09:00 AM - 02:00 PM",
    bio: "Dr. Elena Rostova oversees all molecular diagnostics, pathology analysis, and hormone screenings. She is a core advocate for early screening systems, providing accurate HPV DNA profiling and diagnostic cancer markers.",
    experienceYears: 12,
    location: "Teshie Beach Road Campus"
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "t1",
    name: "Amara Mensah",
    location: "Teshie, Ghana",
    text: "Reviewing my delivery care at DOC HEALTHCARE, the maternity suite felt warm, spotless, and incredibly calming. The nursing staff kept monitoring my contractions and baby's fetal heart rates with constant reassurance. An exceptional experience!",
    rating: 5,
    role: "Maternity Care Patient"
  },
  {
    id: "t2",
    name: "Kofi Boateng",
    location: "Nungua, Ghana",
    text: "The cordless 7-day Holter Monitor from Dr. Reed made ambulatory ECG a breeze. Every other hospital missed my underlying erratic heart rhythm, but the computer analysis from DOC HEALTHCARE caught my atrial arrhythmia inside 3 days. Simply world-class.",
    rating: 5,
    role: "Ambulatory Heart Patient"
  },
  {
    id: "t3",
    name: "Laura Thompson",
    location: "Accra, Ghana",
    text: "I was admitted to the general surgery wing under Dr. Vance's team for minor keyhole surgery. I felt zero anxiety. The spotless ward and high surgical standards are equal to any top-tier international hospital. Thank you, DOC HEALTHCARE!",
    rating: 5,
    role: "General Surgical Patient"
  }
];

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    id: "art-1",
    title: "Understanding High Blood Pressure: The Critical Silent Signals",
    category: "Cardiovascular Health",
    date: "June 12, 2026",
    readTime: "4 min read",
    author: "Dr. Alistair Reed, FACP",
    image: "blog_cardio",
    excerpt: "Often called the silent killer, high blood pressure can cause progressive damage to cardiac systems without noticeable symptoms. Learn how ambulatory Holter monitoring can identify early risk factors.",
    content: "High blood pressure (hypertension) remains one of the leading contributors to heart disease and chronic renal failure worldwide. The danger lies in its silent progression; many patients suffer from elevated pressures for months before experiencing clinical alerts such as persistent headaches or chest paint. Modern cardiology emphasizes the use of lightweight ambulatory blood pressure monitors or cordless 7-day wearable Holter patches. Unlike static clinic readings which are prone to user anxiety, ambulatory tracking captures real-time circadian fluctuations, giving a perfect clinical diagnostics layout."
  },
  {
    id: "art-2",
    title: "The Vital Role of Prenatal Hormonal and Fetal Screenings",
    category: "Maternity & Obstetrics",
    date: "June 05, 2026",
    readTime: "5 min read",
    author: "Dr. Sarah Jenkins, OB/GYN",
    image: "blog_maternity",
    excerpt: "Comprehensive gestational checks and fetal wellness scans ensure healthy pregnancies. Discover when to schedule fetal Non-Stress Tests (NST) and hormone panel reviews.",
    content: "Gestational care is a crucial diagnostic path that changes week by week. Early hormone panels (including thyroid panels and ovarian reserve markers) establish crucial metabolic baseline insights. As pregnancy advances, automated Non-Stress Tests (NST) and electronic Cardiotocography (CTG) check the structural reactions of the fetus. These non-invasive tests record the heartbeat of the baby in response to active movements, proving that the placental vessels are transferring adequate oxygen and nourishment."
  },
  {
    id: "art-3",
    title: "When Do You Need an HPV DNA Diagnostic Screen?",
    category: "Preventive Care",
    date: "May 28, 2026",
    readTime: "3 min read",
    author: "Dr. Elena Rostova, PhD",
    image: "blog_labs",
    excerpt: "Cervical cancer is almost entirely preventable through molecular HPV testing and Pap smear pathology. We break down the clinical standards for active women.",
    content: "Cervical screenings save thousands of lives yearly. While the standard Pap smear seeks cellular dysphasia or visible microscopic growth, the molecular HPV DNA tests analyze the presence of high-risk viral strains directly. Medical guidelines recommend screening starting at age 25. Regular diagnostic loops allow pathologists to isolate pre-cancerous cells years before clinical symptoms emerge, making complete cure rates highly achievable."
  }
];
