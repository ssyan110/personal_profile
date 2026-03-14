export type Metric = {
  value: string;
  label: string;
};

export type ExperienceItem = {
  company: string;
  role: string;
  period: string;
  location: string;
  summary: string;
  bullets: string[];
};

export type EducationItem = {
  institution: string;
  credential: string;
  period: string;
};

export type ContactLink = {
  label: string;
  href: string;
};

export const profile = {
  name: "Adam Yan",
  role: "AI Transformation Lead | Machine Learning, Data Science, Marketing & Branding",
  location: "Ho Chi Minh City, Vietnam",
  phone: "+84 582 414 660",
  email: "ssyan110@gmail.com",
  linkedin: "https://www.linkedin.com/in/adam-yan-7716b84b",
  availability: "Open to strategic AI, data, and growth-focused opportunities",
  intro:
    "I lead AI transformation initiatives that move beyond experimentation into measurable business outcomes. My work combines data science, machine learning, Python development, and years of hands-on digital marketing execution.",
  summary:
    "With more than five years in marketing and branding and a recent transition into AI leadership, I bridge technical implementation with commercial impact across marketing, sales, and operations.",
  metrics: [
    { value: "5+ years", label: "Digital marketing, branding, and business growth experience" },
    { value: "60+", label: "Monthly leads consistently generated in education and content-driven channels" },
    { value: "120k", label: "Organic YouTube audience built through sustained content strategy" },
    { value: "AI + Growth", label: "Technical execution aligned to revenue, efficiency, and stakeholder outcomes" },
  ] satisfies Metric[],
  coreFocus: [
    "AI transformation strategy and execution",
    "Machine learning, data pipelines, and model delivery",
    "Python-based chatbot and automation systems",
    "Marketing analytics, branding, and content growth",
  ],
  topSkills: [
    "Data Science",
    "Sentiment Analysis",
    "Natural Language Processing (NLP)",
    "Python",
    "OpenAI",
    "LangChain",
    "Hugging Face",
    "spaCy",
    "NLTK",
    "Rasa",
    "Forecasting",
    "Lead Scoring",
    "Workflow Automation",
  ],
  languages: [
    "Vietnamese - Professional working",
    "Mandarin - Native or bilingual",
    "Taiwanese - Native or bilingual",
    "English - Full professional",
    "Japanese - Elementary",
    "Spanish - Limited working",
  ],
  certifications: [
    "Fundamentals of Python",
    "Data Manipulation and Visualization with Python",
    "Building a Personalized Chatbot with OpenAI and LangChain",
    "Data Pre-processing and Analysis",
  ],
  publication:
    "Virtual Competence and Collaborative Online Team Performance: the Backpackers’ Perspective",
  experiences: [
    {
      company: "Phu Bao Group",
      role: "AI Transformation Lead",
      period: "July 2025 - Present",
      location: "Ho Chi Minh City, Vietnam",
      summary:
        "Leading company-wide AI initiatives across marketing, sales, and operations with direct ownership of planning, implementation, adoption, and impact tracking.",
      bullets: [
        "Own AI transformation planning, execution, and scaling from strategy to measurable business outcomes.",
        "Align executives, functional heads, and project teams around goals, KPIs, deliverables, kickoffs, and training.",
        "Analyze business problems and build machine learning solutions across classification, regression, and forecasting use cases.",
        "Turn messy real-world data into usable features, datasets, and pipelines for model development.",
        "Develop robust Python solutions and AI chatbots using tools such as LangChain, Hugging Face, OpenAI, NLTK, spaCy, and Rasa.",
        "Integrate AI systems with APIs, CRM workflows, and messaging platforms including Zalo, Facebook, and Shopee.",
        "Oversee deployment of AI tools for content automation, dashboards, influencer analytics, B2B lead scoring, demand forecasting, and workflow automation.",
        "Drive AI-first change management through upskilling, adoption support, KPI reporting, and risk management.",
        "Ensure data quality, privacy, and compliance with best practices including Nghi dinh 13/2023.",
      ],
    },
    {
      company: "Tiếng Hoa HAHA",
      role: "Marketing Manager cum Chinese Teacher",
      period: "October 2019 - Present",
      location: "Vietnam",
      summary:
        "Built audience growth and lead generation engines around organic content, social strategy, and language education.",
      bullets: [
        "Analyze social media insights and continuously adjust content strategy to attract qualified leads and customers.",
        "Consistently generate more than 60 leads per month.",
        "Built organic reach across major channels: 120k potential clients on YouTube, 85k on Facebook, 21k on Instagram, and 116k on TikTok.",
      ],
    },
    {
      company: "JBA - Journey Beyond Asia | Vietnam DMC",
      role: "Digital Marketing Supervisor",
      period: "July 2020 - December 2022",
      location: "Ho Chi Minh City Metropolitan Area",
      summary:
        "Managed multi-channel digital marketing strategy, content operations, analytics, and platform optimization for sustained visibility and engagement.",
      bullets: [
        "Helped the business organically reach 23947% more people than its audience on Facebook and 12510% more on Instagram.",
        "Maintained above-average engagement across Instagram, Facebook, and LinkedIn.",
        "Built and executed social media strategy across key brand channels.",
        "Created content for social, blogs, websites, and digital platforms aligned to brand and communication strategy.",
        "Tracked and reported website traffic, blog traffic, SEO performance, and social metrics.",
        "Managed day-to-day production, campaign schedules, and budgets.",
        "Optimized company pages within each platform to increase visibility and performance.",
      ],
    },
    {
      company: "Hotel Nikko Saigon",
      role: "Assistant Sales Manager",
      period: "November 2020 - October 2021",
      location: "Vietnam",
      summary:
        "Handled client relationship development, new business outreach, and hospitality sales conversations for conference and event demand.",
      bullets: [
        "Maintained existing client relationships while developing new potential accounts.",
        "Reached out proactively to organizations and companies requiring rooms or meeting space.",
        "Conducted in-person meetings to present value propositions and negotiate future business opportunities.",
      ],
    },
    {
      company: "Yokozuna Express",
      role: "Supervisor",
      period: "August 2015 - May 2017",
      location: "Melbourne, Australia",
      summary:
        "Early operational leadership experience in a fast-moving service environment.",
      bullets: [],
    },
    {
      company: "National Kaohsiung University of Hospitality and Tourism",
      role: "English and Chinese Tour Guide",
      period: "May 2010 - June 2013",
      location: "Kaohsiung City, Taiwan",
      summary:
        "Guided visitors on campus and across Kaohsiung city in multilingual settings.",
      bullets: [
        "Gave English and Chinese tours to visitors on campus and in Kaohsiung city.",
      ],
    },
  ] satisfies ExperienceItem[],
  education: [
    {
      institution: "VNUHCM - University of Science",
      credential: "Certificate, Machine Learning and Data Science",
      period: "April 2024 - August 2025",
    },
    {
      institution: "National Kaohsiung University of Hospitality and Tourism",
      credential: "Bachelor's Degree, Tourism",
      period: "2009 - 2013",
    },
    {
      institution: "University of Waikato",
      credential: "Individual Paper Credit, Tourism and Travel Services Management, Spanish, Public Relations",
      period: "2011 - 2012",
    },
  ] satisfies EducationItem[],
  contacts: [
    { label: "Email", href: "mailto:ssyan110@gmail.com" },
    { label: "Call", href: "tel:+84582414660" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/adam-yan-7716b84b" },
    { label: "Resume PDF", href: "/adam-yan-profile.pdf" },
  ] satisfies ContactLink[],
} as const;
