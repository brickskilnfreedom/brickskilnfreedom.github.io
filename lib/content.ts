export type Program = {
  slug: string;
  title: string;
  eyebrow: string;
  headline: string;
  summary: string;
  image: string;
  imageAlt: string;
  challenge: string;
  response: string[];
  supports: string;
  cta: string;
};

export const site = {
  name: "Care & Freedom Foundation",
  tagline: "Restoring Dignity. Creating Opportunity. Bringing Freedom.",
  shortMission:
    "We work alongside vulnerable families and underserved communities through education, healthcare, clean water, practical care, livelihood opportunities, and responsible pathways away from exploitation.",
  placeholders: {
    phone: "[Official Phone Number]",
    email: "[Official Email Address]",
    address: "[Office Address]",
    registration: "[Foundation Registration Number]",
  },
};

export const images = {
  hero: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=1800&q=84",
  community: "https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?auto=format&fit=crop&w=1400&q=82",
  education: "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1400&q=82",
  women: "https://images.unsplash.com/photo-1594736797933-d0501ba2fe65?auto=format&fit=crop&w=1400&q=82",
  water: "https://images.unsplash.com/photo-1542810634-71277d95dcbb?auto=format&fit=crop&w=1400&q=82",
  medical: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1400&q=82",
  family: "https://images.unsplash.com/photo-1472162072942-cd5147eb3902?auto=format&fit=crop&w=1400&q=82",
  relief: "https://images.unsplash.com/photo-1593113598332-cd288d649433?auto=format&fit=crop&w=1400&q=82",
  hands: "https://images.unsplash.com/photo-1559027615-cd4628902d4a?auto=format&fit=crop&w=1400&q=82",
};

export const programs: Program[] = [
  {
    slug: "brick-kiln-workers",
    title: "Brick Kiln Workers & Freedom",
    eyebrow: "Freedom & livelihood",
    headline: "Freedom begins with opportunity",
    summary:
      "Supporting workers and families affected by poverty, debt, exploitation, and bonded labour through practical care, education, health support, skills, and responsible pathways toward independence.",
    image: images.community,
    imageAlt: "Community members standing together outdoors",
    challenge:
      "Generational debt, dangerous working conditions, limited schooling, healthcare barriers, and few alternative livelihoods can reinforce vulnerability around brick kilns. We describe these realities carefully and never make legal claims about individual cases without documentation.",
    response: ["Family and emergency support", "Children’s education", "Healthcare access", "Skills and livelihood pathways", "Responsible referrals and advocacy"],
    supports: "Workers and families experiencing poverty, debt-related vulnerability, and limited access to essential services.",
    cta: "Support Brick Kiln Families",
  },
  {
    slug: "widows-orphans",
    title: "Widows & Orphans",
    eyebrow: "Care & stability",
    headline: "Care, stability, and hope",
    summary:
      "Compassionate assistance designed to help vulnerable widows and orphaned children find stability today and build stronger possibilities for tomorrow.",
    image: images.family,
    imageAlt: "A family sharing a warm moment together",
    challenge:
      "Loss of income, caregiving responsibilities, education costs, health needs, and social isolation can place families under sustained pressure.",
    response: ["Family assistance", "Food and essential support", "Children’s education", "Medical support", "Sewing and livelihood opportunities"],
    supports: "Vulnerable widows, orphaned children, and families reviewed according to need and available program capacity.",
    cta: "Support a Family",
  },
  {
    slug: "education",
    title: "Education",
    eyebrow: "Learning & possibility",
    headline: "Education creates freedom",
    summary:
      "Helping disadvantaged children participate in education with support for school costs, learning materials, uniforms, and other verified needs.",
    image: images.education,
    imageAlt: "Children learning together in a classroom",
    challenge:
      "Poverty can force families to choose between immediate household needs and a child’s education, increasing the risk of interrupted learning and limited future options.",
    response: ["School enrollment support", "Fees and scholarships", "Books and stationery", "Uniforms and supplies", "Support for girls, orphans, and brick kiln children"],
    supports: "Children whose access to education is limited by financial or social vulnerability.",
    cta: "Support a Child’s Education",
  },
  {
    slug: "women-empowerment",
    title: "Women Empowerment",
    eyebrow: "Skills & independence",
    headline: "Skills. Confidence. Independence.",
    summary:
      "Sewing, tailoring, vocational learning, and basic enterprise skills intended to help women and girls create safer, more independent livelihoods.",
    image: images.women,
    imageAlt: "A woman working carefully with textiles",
    challenge:
      "Women facing limited access to training, equipment, and fair income opportunities may remain economically dependent despite strong ability and ambition.",
    response: ["Sewing and tailoring", "Embroidery and clothing repair", "Basic entrepreneurship", "Financial literacy", "Equipment support when resources allow"],
    supports: "Women and girls seeking practical, dignified pathways to home-based or community-based income.",
    cta: "Support a Sewing Center",
  },
  {
    slug: "clean-water",
    title: "Clean Water",
    eyebrow: "Health & wellbeing",
    headline: "Clean water. Healthier communities.",
    summary:
      "Safer water access can protect health, strengthen education, and reduce daily strain for underserved families and communities.",
    image: images.water,
    imageAlt: "A child holding clean water in cupped hands",
    challenge:
      "Unsafe or unreliable drinking water affects health, school attendance, productivity, and household wellbeing.",
    response: ["Hand pumps", "Filtration solutions", "Community water points", "School water access", "Hygiene awareness"],
    supports: "Underserved communities, including families living and working around brick kilns, based on assessed need.",
    cta: "Sponsor a Water Project",
  },
  {
    slug: "medical-assistance",
    title: "Medical Assistance",
    eyebrow: "Health & care",
    headline: "Compassionate healthcare for those in need",
    summary:
      "Medical camps and case-based assistance intended to make essential consultations, medicines, diagnostics, and treatment more reachable.",
    image: images.medical,
    imageAlt: "A medical professional listening attentively to a patient",
    challenge:
      "For families already managing poverty, the cost of a consultation, medicine, testing, or hospital care may place essential treatment out of reach.",
    response: ["Free medical camps", "Doctor consultations", "Health screenings", "Medicines and diagnostics", "Treatment or hospital assistance where possible"],
    supports: "People unable to afford essential healthcare, subject to verified need, available resources, and individual circumstances.",
    cta: "Support Medical Care",
  },
  {
    slug: "marriage-support",
    title: "Marriage Support",
    eyebrow: "Dignity & relief",
    headline: "Helping families celebrate with dignity",
    summary:
      "Responsible, essentials-focused assistance for deserving families facing financial pressure around marriage celebrations.",
    image: images.hands,
    imageAlt: "Hands joined in a supportive community gesture",
    challenge:
      "Essential clothing, basic household needs, and necessary celebration costs can create significant financial strain for disadvantaged families.",
    response: ["Essential clothing", "Basic household items", "Necessary event expenses", "Financial assistance based on verified need"],
    supports: "Families assessed according to verified need and available resources. The program does not promote dowry culture.",
    cta: "Help a Family Celebrate",
  },
  {
    slug: "emergency-relief",
    title: "Emergency Relief",
    eyebrow: "Rapid practical care",
    headline: "Compassion when circumstances change",
    summary:
      "Food, medicine, household essentials, and time-sensitive humanitarian support during emergencies and family crises.",
    image: images.relief,
    imageAlt: "Volunteers preparing essential supplies for community distribution",
    challenge:
      "Sudden illness, displacement, severe weather, income loss, or family crisis can quickly overwhelm households with few financial reserves.",
    response: ["Food and essentials", "Medicine", "Household assistance", "Crisis referrals", "Support based on assessed need and capacity"],
    supports: "Families facing urgent hardship, with assistance prioritized according to need, verification, resources, and program capacity.",
    cta: "Support Emergency Relief",
  },
];

export const values = [
  ["Dignity", "We recognize the worth, agency, and privacy of every person."],
  ["Compassion", "We respond to hardship with practical care, humility, and respect."],
  ["Opportunity", "We pair immediate support with skills, education, and pathways forward."],
  ["Integrity", "We aim to manage resources responsibly and communicate transparently."],
  ["Faith in action", "Our Christian inspiration calls us to serve people of every background with love."],
];

export const galleryItems = [
  [images.community, "Community outreach", "Brick Kiln Outreach"],
  [images.education, "Children learning in a classroom", "Education"],
  [images.medical, "A medical consultation", "Medical Camps"],
  [images.water, "A child accessing clean water", "Clean Water"],
  [images.women, "Textile and sewing skills practice", "Women Empowerment"],
  [images.relief, "Volunteers preparing essential supplies", "Community Support"],
] as const;
