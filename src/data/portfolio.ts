import type { PortfolioData } from "@/types/portfolio";

/**
 * Centralized portfolio configuration for Pradeep Shukla.
 * Edit values in this file to update page copy, links, and privacy toggles
 * without modifying layout or UI components.
 *
 * Content & Privacy Review Notes:
 * - Phone number and residential postal code from the private CV are intentionally omitted.
 * - `resumeUrl` remains `null` until a redacted, public-safe PDF is added at `public/resume.pdf`.
 * - `email` and `location` are configured here for easy toggling prior to public deployment.
 */
export const portfolioData: PortfolioData = {
  profile: {
    name: "Pradeep Shukla",
    title: "Automotive Manufacturing & Operations Leader",
    tagline:
      "Driving productivity, operational excellence and continuous improvement across 25+ years of automotive manufacturing.",
    location: "Pune, India",
    email: "prshukla29@rediffmail.com",
    linkedinUrl: "https://www.linkedin.com/in/pradeep-shukla-278a0054",
    // Set to "/resume.pdf" only after placing an approved, public-safe PDF at public/resume.pdf.
    resumeUrl: null,
  },

  navigation: [
    { id: "about", label: "About" },
    { id: "experience", label: "Experience" },
    { id: "projects", label: "Key Projects" },
    { id: "expertise", label: "Expertise" },
    { id: "recognition", label: "Recognition" },
    { id: "contact", label: "Contact" },
  ],

  about: [
    [
      {
        text: "I’m an automotive manufacturing and operations professional with over 25 years of experience across ",
      },
      { text: "Body-in-White (BIW)", highlight: true },
      { text: ", " },
      { text: "Weld Shop", highlight: true },
      {
        text: ", Body Shop and production management. My experience spans two-wheelers, three-wheelers, passenger vehicles, heavy commercial vehicles and electric vehicles.",
      },
    ],
    [
      {
        text: "Currently, I serve as Manager – Weld Operations at ",
      },
      { text: "Ola Electric", highlight: true },
      {
        text: ", where my work focuses on greenfield manufacturing, production ramp-up, robotic welding and new product launches. I have contributed to manufacturing improvements and new line development for the ",
      },
      { text: "Gen 3.0 S1 X", highlight: true },
      { text: ", " },
      { text: "S1 Pro", highlight: true },
      { text: " and " },
      { text: "Roadster", highlight: true },
      { text: " models." },
    ],
    [
      { text: "Throughout my career at " },
      { text: "Ola Electric", highlight: true },
      { text: ", " },
      { text: "Belrise Industries", highlight: true },
      { text: ", " },
      { text: "Volkswagen", highlight: true },
      { text: ", " },
      { text: "Tata Motors", highlight: true },
      {
        text: " and other automotive manufacturers, I have focused on improving productivity, optimizing resources, strengthening quality and safety systems, and building efficient manufacturing operations.",
      },
    ],
  ],

  experience: [
    {
      id: "ola-electric",
      period: "Nov 2024 — Present",
      role: "Manager – Weld Operations",
      company: "Ola Electric Technologies Ltd.",
      companyUrl: "https://www.olaelectric.com",
      bullets: [
        "Increased production from 30 to 42 JPH without additional cost investment.",
        "Optimized manpower deployment by 147 positions through line and job balancing.",
        "Set up a new line and launched Gen 3.0 S1 X, S1 Pro and Roadster models.",
        "Contributed to Roadster EV motorcycle project planning and development.",
        "Ongoing work on welding wire cost savings.",
      ],
      tags: [
        "EV Manufacturing",
        "BIW",
        "Robotic Welding",
        "Greenfield Projects",
        "Line Balancing",
        "NPD",
      ],
    },
    {
      id: "belrise-industries",
      period: "Aug 2013 — Nov 2024",
      role: "Senior Manager – Operations",
      company: "Belrise Industries Ltd.",
      companyUrl: "https://www.belriseindustries.com",
      bullets: [
        "Improved Pivot RR Body robotic line productivity by 60%.",
        "Improved Pillion LH/RH robotic line productivity by 80%.",
        "Optimized manpower from 148 to 128 workers through line balancing.",
        "Improved ergonomics and production efficiency across sub-assembly lines.",
      ],
      tags: [
        "Operations Management",
        "Robotic Welding",
        "Kaizen",
        "Manpower Optimization",
        "Ergonomics",
        "OEE",
      ],
    },
    {
      id: "yeshshree-press",
      period: "Oct 2012 — Jul 2013",
      role: "Deputy Manager – Production",
      company: "Yeshshree Press Components Pvt. Ltd.",
      companyUrl: "https://www.yeshshree.com",
      bullets: [
        "Reduced floor preparation manpower by 4 positions while maintaining output.",
        "Optimized robot paths to improve spot gun access and save time.",
        "Modified rear body GEO fixture clamps.",
        "Introduced safety interlocks and an ITG gun cap replacement program.",
      ],
      tags: [
        "Robotic Welding",
        "Fixture Engineering",
        "Safety",
        "Process Improvement",
      ],
    },
    {
      id: "volkswagen-india",
      period: "Dec 2010 — Feb 2012",
      role: "Group Leader – Body Shop Production",
      company: "Volkswagen AG India",
      companyUrl: "https://www.volkswagen.co.in",
      bullets: [
        "Increased engine hood production from 24 to 31 units per hour.",
        "Completed 12 error-proofing projects.",
        "Implemented one-touch motion and improved ergonomic working conditions.",
      ],
      tags: [
        "BIW",
        "Body Shop",
        "Error Proofing",
        "Lean Manufacturing",
        "Ergonomics",
      ],
    },
    {
      id: "tata-motors",
      period: "Feb 2005 — Dec 2010",
      role: "Officer – Body Shop Production",
      company: "Tata Motors",
      companyUrl: "https://www.tatamotors.com",
      bullets: [
        "Increased SFC cab truck production from 25 to 35 units per shift.",
        "Replaced selected MIG welding operations with spot welding.",
        "Automated the front wall bulge fixture to improve welding operations.",
      ],
      tags: [
        "HCV Manufacturing",
        "Spot Welding",
        "Process Automation",
        "Productivity",
      ],
    },
    {
      id: "indital-omax",
      period: "Apr 2001 — Feb 2005",
      role: "Assistant Engineer – Weld & Press Shop",
      company: "INDITAL (a unit of OMAX Autos Ltd.)",
      companyUrl: "https://www.omaxauto.com",
      summary:
        "Worked in automotive sheet metal and tubular component manufacturing for two-wheeler OEM applications.",
      tags: [
        "Weld Shop",
        "Press Shop",
        "Sheet Metal",
        "Automotive Components",
      ],
    },
  ],

  projects: [
    {
      id: "weld-shop-ramp-up",
      title: "Weld Shop Production Ramp-Up",
      company: "Ola Electric",
      description:
        "Ramped up weld shop output from 30 to 42 jobs per hour (JPH), achieving a +40% throughput increase with no additional cost investment.",
      highlights: [
        "30 → 42 JPH (+40%)",
        "No additional cost investment",
      ],
      tags: ["EV Manufacturing", "Weld Shop", "Throughput", "JPH Ramp-Up"],
      visualization: {
        type: "before-after",
        metricLabel: "Line Throughput",
        unit: "JPH",
        before: 30,
        after: 42,
        deltaLabel: "+40%",
        subNote: "No cost investment",
      },
    },
    {
      id: "robotic-line-optimization",
      title: "Robotic Line Productivity Optimization",
      company: "Belrise Industries",
      description:
        "Increased robotic welding line productivity by +60% on the Pivot RR Body line and +80% on the Pillion LH/RH lines through cycle-time balancing and operational improvements. Values in the chart represent a normalized productivity index (Baseline = 100), not raw production counts.",
      highlights: [
        "Pivot RR Body: +60% (Index 100 → 160)",
        "Pillion LH/RH: +80% (Index 100 → 180)",
      ],
      tags: ["Robotic Welding", "OEE", "Cycle Time", "Sub-Assemblies"],
      visualization: {
        type: "indexed-bars",
        baselineLabel: "Normalized Index (Baseline = 100)",
        series: [
          { name: "Pivot RR", value: 160, deltaLabel: "+60%" },
          { name: "Pillion LH/RH", value: 180, deltaLabel: "+80%" },
        ],
      },
    },
    {
      id: "manpower-line-balancing",
      title: "Manpower and Line Balancing",
      company: "Ola Electric & Belrise Industries",
      description:
        "Conducted station-level line and job balancing across two organizations to reduce operator fatigue and redistribute workloads evenly across production cells.",
      highlights: [
        "Ola Electric: Optimized deployment by 147 positions",
        "Belrise Industries: Rebalanced line from 148 to 128 workers",
      ],
      tags: ["Line Balancing", "Manpower Planning", "Ergonomics", "Lean"],
      visualization: {
        type: "manpower-split",
        items: [
          {
            company: "Ola Electric",
            headline: "147 positions",
            detail: "Deployment optimized",
          },
          {
            company: "Belrise Industries",
            headline: "148 → 128",
            detail: "Workers balanced",
            before: 148,
            after: 128,
          },
        ],
      },
    },
    {
      id: "engine-hood-optimization",
      title: "Engine Hood Line Optimization",
      company: "Volkswagen AG India",
      description:
        "Increased passenger vehicle engine hood Body Shop output from 24 to 31 units per hour (~29.2% gain), alongside completing 12 error-proofing projects, one-touch motion and ergonomic upgrades.",
      highlights: [
        "24 → 31 units/hr (~+29.2%)",
        "12 error-proofing projects completed",
      ],
      tags: ["BIW", "Body Shop", "Error Proofing", "Ergonomics"],
      visualization: {
        type: "hood-optimization",
        unit: "units/hr",
        before: 24,
        after: 31,
        deltaLabel: "+29.2%",
        projectsCompleted: 12,
      },
    },
    {
      id: "sfc-cab-enhancement",
      title: "SFC Cab Production Enhancement",
      company: "Tata Motors",
      description:
        "Lifted SFC cab truck Body Shop production from 25 to 35 units per shift (+40%), replacing selected MIG welding steps with spot welding and automating the front wall bulge fixture.",
      highlights: [
        "25 → 35 units/shift (+40%)",
        "Spot welding & fixture automation",
      ],
      tags: ["HCV Manufacturing", "Spot Welding", "Fixture Automation"],
      visualization: {
        type: "before-after",
        metricLabel: "Cab Output",
        unit: "/shift",
        before: 25,
        after: 35,
        deltaLabel: "+40%",
        subNote: "Fixture automated",
      },
    },
    {
      id: "greenfield-ev-launches",
      title: "Greenfield EV Manufacturing and New Model Launches",
      company: "Ola Electric",
      description:
        "Executed new weld line setup and production launch activities on a greenfield EV manufacturing project for the Gen 3.0 S1 X, S1 Pro and Roadster models, plus Roadster EV motorcycle planning and development.",
      highlights: [
        "Gen 3.0 S1 X, S1 Pro & Roadster line setup",
        "Greenfield NPD planning & launch support",
      ],
      tags: ["Greenfield Projects", "NPD", "Gen 3.0", "EV Motorcycles"],
      visualization: {
        type: "greenfield-flow",
        stages: ["Line Setup", "Robotic Weld", "Launch"],
        models: ["S1 X", "S1 Pro", "Roadster"],
      },
    },
  ],

  expertise: [
    {
      id: "manufacturing-operations",
      category: "Manufacturing Operations",
      items: [
        "BIW and Weld Shop Operations",
        "Production Planning",
        "Line Balancing",
        "Greenfield Manufacturing",
        "Robotic and Manual Welding",
        "Manpower Planning",
      ],
    },
    {
      id: "operational-excellence",
      category: "Operational Excellence",
      items: [
        "Kaizen",
        "TPM",
        "OEE",
        "SQDCM",
        "Cost and OPEX Control",
        "Process Re-engineering",
        "Resource Optimization",
      ],
    },
    {
      id: "quality-and-safety",
      category: "Quality and Safety",
      items: [
        "PFMEA",
        "Error Proofing",
        "Quality Management",
        "Safety Management",
        "5S",
        "QMS",
        "APQP",
        "PPAP",
      ],
    },
    {
      id: "leadership",
      category: "Leadership",
      items: [
        "People Management",
        "Stakeholder Management",
        "Project Management",
        "Team Development",
        "New Product Development",
        "DAP to SOP",
      ],
    },
    {
      id: "technical-tools",
      category: "Technical Tools",
      items: [
        "AutoCAD",
        "SAP (front end)",
        "Microsoft Office",
        "Google Sheets",
      ],
    },
  ],

  awards: [
    {
      id: "ccqc-2018",
      year: "2018",
      title: "CCQC – Bangalore Chapter Gold Award",
      detail: "August 2018",
      kind: "gold",
    },
    {
      id: "best-kaizen-2017-18",
      year: "2017–18",
      title: "Best Kaizen Award",
      detail: "Trophy and Certificate of Appreciation",
      kind: "kaizen",
    },
    {
      id: "best-kaizen-2016-17",
      year: "2016–17",
      title: "Best Kaizen Award",
      detail: "Trophy and Certificate of Appreciation",
      kind: "kaizen",
    },
  ],

  education: "Diploma in Mechanical Engineering",

  languages: [
    { name: "English", proficiency: "Read, write, speak" },
    { name: "Hindi", proficiency: "Read, write, speak" },
    { name: "Marathi", proficiency: "Read & speak" },
  ],

  trainingAttended: [
    "Volkswagen Production System",
    "SPC & 7 QC Tools (awareness program)",
    "5S",
    "Error Proofing",
    "Kaizen",
    "Safety Training",
    "Effective Employee Relations & Labor Laws Application",
    "Overall Equipment Effectiveness (OEE)",
    "TPM",
    "ISO/TS 16949 / ISO 14000",
    "Group Leader Qualification (Roles & Responsibilities)",
    "Value Stream Mapping",
    "APQP",
    "PPAP",
    "BPR",
  ],

  contact: {
    heading: "Let's connect.",
    description:
      "For professional conversations related to automotive manufacturing, BIW, weld shop operations, production improvement and operational leadership, connect with me on LinkedIn or via email.",
  },

  footer: {
    attributionPrefix:
      "Built with Next.js and Tailwind CSS. Typography set in Inter. Design inspired by ",
    inspiredByName: "Brittany Chiang",
    inspiredByUrl: "https://brittanychiang.com",
  },

  seo: {
    title: "Pradeep Shukla | Automotive Manufacturing & Operations Leader",
    description:
      "Senior automotive manufacturing professional with 25+ years of experience in BIW, weld shop operations, EV manufacturing, production management and operational excellence.",
    keywords: [
      "Pradeep Shukla",
      "Automotive Manufacturing",
      "BIW",
      "Body-in-White",
      "Weld Shop Operations",
      "EV Manufacturing",
      "Robotic Welding",
      "Greenfield Manufacturing",
      "Operations Leader",
      "Kaizen",
      "OEE",
    ],
  },
};
