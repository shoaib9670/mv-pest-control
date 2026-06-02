export const site = {
  name: "MV Pest Control",
  tagline: "Don't Risk Your Family's Safety",
  phonePrimary: "8076333896",
  phoneSecondary: "7210508650",
  phoneDisplay: "+91 80763 33896",
  whatsapp: "918076333896",
  email: "mvpestcontrolghaziabad@gmail.com",
  address: "Shop No. 4, Brahma Mandir, Gaur City, Opp. Yusufpur Chak Saberi, Greater Noida, U.P. — 201009",
  cities: ["Greater Noida", "Noida", "Ghaziabad", "Delhi NCR", "Lucknow"],
  yearsExperience: 20,
  customersServed: "10,000+",
  founded: 2015
};

export type Service = {
  slug: string;
  name: string;
  short: string;
  description: string;
  icon: string;
  image: string;
  highlights: string[];
};

export const services: Service[] = [
  {
    slug: "termite",
    name: "Termite Control",
    short: "Pre & post-construction protection.",
    icon: "Bug",
    image: "/services/termite_control_1778877700361.png",
    description:
      "Pre-construction soil treatment and post-construction barrier sprays using IPCA-approved chemicals. Protects wooden frames, furniture, and structural integrity for years.",
    highlights: ["Pre-construction soil treatment", "Post-construction injection", "5–10 year warranty options", "Odourless, low-toxicity formula"]
  },
  {
    slug: "cockroach",
    name: "Cockroach Control",
    short: "German + American roach elimination.",
    icon: "Bug",
    image: "/services/cockroach_control_1778877714279.png",
    description:
      "Targeted gel-baiting and residual spraying that wipes out colonies at the source — kitchens, drains, and electrical points. Safe for kids and pets.",
    highlights: ["Gel baiting (no spray smell)", "Drain & cabinet treatment", "60-day service warranty", "Food-area safe"]
  },
  {
    slug: "bed-bug",
    name: "Bed Bug Treatment",
    short: "End sleepless, itchy nights.",
    icon: "BedDouble",
    image: "/services/bed_bug_treatment_1778877728783.png",
    description:
      "Mattress, frame, and crack-and-crevice treatment using contact + residual insecticides. Two follow-up visits to break the breeding cycle.",
    highlights: ["3-visit treatment cycle", "Mattress steam option", "Egg + adult kill", "Residency hostels covered"]
  },
  {
    slug: "rodent",
    name: "Rodent / Rat Control",
    short: "Traps, bait stations, exclusion.",
    icon: "MousePointer2",
    image: "/services/rodent_control_1778877742769.png",
    description:
      "Glue boards, snap traps, and tamper-proof bait stations placed strategically. Entry-point sealing so rats don't return.",
    highlights: ["Tamper-proof bait stations", "Entry-point sealing", "Monthly maintenance plans", "Warehouses + homes"]
  },
  {
    slug: "mosquito",
    name: "Mosquito Control",
    short: "Fight dengue, malaria, chikungunya.",
    icon: "Droplets",
    image: "/services/mosquito_control_1778877756438.png",
    description:
      "Outdoor fogging + indoor residual spray + larvicide for stagnant water. The only way to break the disease vector cycle.",
    highlights: ["Outdoor thermal fogging", "Larval source reduction", "Society-wide contracts", "Monsoon-season packages"]
  },
  {
    slug: "wood-borer",
    name: "Wood Borer Control",
    short: "Save wooden furniture & doors.",
    icon: "TreePine",
    image: "/services/wood_borer_control_1778877774462.png",
    description:
      "Injection treatment into bore-holes plus surface coating. Protects antique and modern woodwork from powder-post beetles.",
    highlights: ["Bore-hole injection", "Surface protective coat", "Furniture-safe chemicals", "1-year warranty"]
  },
  {
    slug: "bird-control",
    name: "Bird & Lizard Control",
    short: "Humane deterrents & netting.",
    icon: "Bird",
    image: "/services/bird_control_1778877789864.png",
    description:
      "Bird netting, spikes, and lizard repellents — no harm to the animals, just keep them out of your space.",
    highlights: ["Pigeon netting", "Anti-bird spikes", "Lizard repellent gel", "Balcony + AC duct sealing"]
  },
  {
    slug: "ant-fly",
    name: "Ant & Fly Control",
    short: "Kitchen-safe gel + spray.",
    icon: "Sparkles",
    image: "/services/ant_fly_control_1778877805660.png",
    description:
      "Red ant, sugar ant, and housefly control using gel baits and IGR sprays. Long residual effect without odour.",
    highlights: ["Gel baiting", "Insect Growth Regulator", "Kitchen-area safe", "90-day warranty"]
  },
  {
    slug: "sanitization",
    name: "Sanitization & Disinfection",
    short: "2-stage germ eradication.",
    icon: "ShieldCheck",
    image: "/services/sanitization_disinfection_1778877824087.png",
    description:
      "Surface + spatial disinfection using hospital-grade agents. 99% germ kill for offices, homes, schools, and clinics.",
    highlights: ["Surface + spatial fog", "Hospital-grade chemicals", "Police-verified crew", "Same-day service"]
  }
];

export const processSteps = [
  { step: 1, title: "Free Inspection", desc: "Our expert visits, identifies pest type, severity, and entry points — at no cost." },
  { step: 2, title: "Custom Quote", desc: "You get a transparent, written quote with treatment plan and warranty period." },
  { step: 3, title: "Targeted Treatment", desc: "Trained, police-verified technicians treat the affected areas using safe, approved chemicals." },
  { step: 4, title: "Follow-Up & Warranty", desc: "Scheduled follow-up visits within the warranty period — pests come back, we come back free." }
];

export const whyChooseUs = [
  { icon: "Award", title: "20+ Years of Experience", desc: "Two decades of trusted service across Delhi NCR and Lucknow." },
  { icon: "ShieldCheck", title: "Licensed & Certified", desc: "IPCA-member, government-approved chemicals only." },
  { icon: "UserCheck", title: "Police-Verified Crew", desc: "Every technician is background checked and uniformed." },
  { icon: "Leaf", title: "Eco-Friendly Methods", desc: "Green practices that protect your family and pets." },
  { icon: "Clock", title: "Same-Day Service", desc: "Emergency? We respond within 4 hours in NCR." },
  { icon: "BadgeCheck", title: "Service Warranty", desc: "Pests return inside warranty? We re-treat for free." }
];

export const blogPosts = [
  {
    slug: "monsoon-pest-prevention",
    title: "5 Monsoon Pest Threats Every Indian Home Faces",
    excerpt: "Mosquitoes, cockroaches, termites, ants, and rats spike during monsoon. Here's how to stay ahead.",
    date: "April 28, 2026",
    readTime: "5 min read",
    category: "Prevention",
    image: "/gallery/spray-on-site.jpeg"
  },
  {
    slug: "termite-signs-early",
    title: "7 Early Signs of a Termite Infestation You Shouldn't Ignore",
    excerpt: "Mud tubes, hollow wood, discarded wings — by the time you see them, damage is already happening.",
    date: "April 15, 2026",
    readTime: "6 min read",
    category: "Termite",
    image: "/gallery/termite-drilling.jpeg"
  },
  {
    slug: "bed-bug-myths",
    title: "Bed Bug Myths Busted: What Actually Works",
    excerpt: "Sunlight doesn't kill bed bugs. Neem doesn't either. Here's what does — backed by entomology.",
    date: "March 30, 2026",
    readTime: "4 min read",
    category: "Bed Bugs",
    image: "/gallery/bed-bug-treatment.jpeg"
  },
  {
    slug: "kid-pet-safe-pest-control",
    title: "Is Pest Control Safe for Kids and Pets? A 2026 Guide",
    excerpt: "Modern formulations are nothing like the old DDT era. We break down the chemistry, the gear, and the reality.",
    date: "March 12, 2026",
    readTime: "7 min read",
    category: "Safety",
    image: "/gallery/team-ppe-mask.jpeg"
  },
  {
    slug: "cockroach-kitchen-tips",
    title: "Why Cockroaches Love Your Kitchen (And How to Make Them Leave)",
    excerpt: "Behind every roach is a hidden water source. Find it, and the war is half-won.",
    date: "February 22, 2026",
    readTime: "5 min read",
    category: "Cockroach",
    image: "/gallery/treatment-result.jpeg"
  },
  {
    slug: "society-pest-management",
    title: "Pest Management for Housing Societies: A Practical Playbook",
    excerpt: "Quarterly contracts, common-area schedules, AGM talking points — everything an RWA secretary needs.",
    date: "February 5, 2026",
    readTime: "8 min read",
    category: "Commercial",
    image: "/gallery/team-society-site.jpeg"
  }
];

export const featuredVideos = [
  {
    src: "/videos/field-work-1.mp4",
    poster: "/gallery/spray-on-site.jpeg",
    title: "On-site treatment in action",
    caption: "Our certified technicians at work in a residential society."
  },
  {
    src: "/videos/field-work-2.mp4",
    poster: "/gallery/termite-drilling.jpeg",
    title: "Termite barrier drilling",
    caption: "Pre-construction injection treatment for long-term protection."
  },
  {
    src: "/videos/field-work-3.mp4",
    poster: "/gallery/bed-bug-treatment.jpeg",
    title: "Bed-bug elimination",
    caption: "Targeted crack-and-crevice treatment with safe chemicals."
  },
  {
    src: "/videos/field-work-4.mp4",
    poster: "/gallery/team-unity-mahagun.jpeg",
    title: "Society-wide service",
    caption: "Large-format treatment for Mahagun residential community."
  },
  {
    src: "/videos/field-work-5.mp4",
    poster: "/gallery/rooftop-treatment.jpeg",
    title: "From the hills to the cities",
    caption: "MV Pest Control reaches even the most remote service points."
  }
];

export const gallery = [
  { src: "/gallery/owner-world-map.jpeg", label: "Vision: pest-free homes, everywhere", category: "Brand" },
  { src: "/gallery/team-unity-mahagun.jpeg", label: "Uniformed team at Mahagun society", category: "Team" },
  { src: "/gallery/termite-drilling.jpeg", label: "Termite barrier injection", category: "Service" },
  { src: "/gallery/team-ppe-mask.jpeg", label: "PPE-certified technicians", category: "Safety" },
  { src: "/gallery/bed-bug-treatment.jpeg", label: "Bed-bug crack & crevice treatment", category: "Service" },
  { src: "/gallery/spray-on-site.jpeg", label: "Commercial premises spray", category: "Service" },
  { src: "/gallery/rooftop-treatment.jpeg", label: "Hill-station service call", category: "Coverage" },
  { src: "/gallery/team-customer-home.jpeg", label: "Happy customer hand-over", category: "Customer" },
  { src: "/gallery/team-society-site.jpeg", label: "Society disinfection drive", category: "Team" },
  { src: "/gallery/ipca-conference.jpeg", label: "IPCA national conference", category: "Recognition" }
];
