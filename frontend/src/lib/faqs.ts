import type { Faq } from "@/components/FaqAccordion";

export const HOME_FAQS: Faq[] = [
  {
    question: "What is Chakravega Technologies?",
    answer:
      "Chakravega Technologies Private Limited is an India-based deep-tech holding company that builds and operates technology businesses in industrial intelligence, artificial intelligence and digital infrastructure. Its group companies include JhariaWatch (industrial intelligence and public safety) and PragyaTek Solutions (digital engineering and IT services).",
  },
  {
    question: "What does JhariaWatch do?",
    answer:
      "JhariaWatch is the group's flagship industrial-intelligence company. It turns free ESA Sentinel-1 satellite radar passes into locality-level land-subsidence risk intelligence for the Jharia Coalfield and sends early warnings to the families, mine operators and authorities who live and work above the coal seams.",
  },
  {
    question: "Where is Chakravega Technologies based?",
    answer:
      "The company is registered in Palamau, Jharkhand, and runs its operations from BIT Sindri, Dhanbad, Jharkhand — inside India's prime coking-coal belt, which is also where the problems JhariaWatch solves are most urgent.",
  },
  {
    question: "Which industries does the group work in?",
    answer:
      "The group focuses on mining safety, government and public administration, manufacturing, energy and digital infrastructure — problems where satellite data, machine learning and disciplined engineering can be translated directly into safety and productivity outcomes.",
  },
  {
    question: "Can my organisation partner with Chakravega?",
    answer:
      "Yes. Chakravega works with mine operators, district administrations, research institutions and enterprises through pilots, deployments and research collaborations. Reach the team through the contact form on this page or at chakravegatechnologies@gmail.com.",
  },
  {
    question: "Is JhariaWatch free to use?",
    answer:
      "Anyone can check the subsidence risk of a locality free of charge. Continuous monitoring, detailed reports and alert subscriptions are available through an optional Pro plan.",
  },
];

export const JHARIAWATCH_FAQS: Faq[] = [
  {
    question: "What is JhariaWatch?",
    answer:
      "JhariaWatch is an industrial-intelligence platform built by Chakravega Technologies. It monitors land subsidence across the Jharia Coalfield in Dhanbad district using satellite radar data and delivers early warnings, risk maps and safety guidance in Hindi and English.",
  },
  {
    question: "How does JhariaWatch measure land subsidence?",
    answer:
      "JhariaWatch builds a time series of ESA Sentinel-1 C-band radar passes over the same locations and analyses changes in radar backscatter as the ground moves. The current production version uses change detection across this series; a PS-InSAR processing upgrade for sub-millimetre displacement accuracy is on the roadmap.",
  },
  {
    question: "How often is JhariaWatch data refreshed?",
    answer:
      "ESA Sentinel-1 revisits the Jharia Coalfield roughly every 6 to 12 days, and each new pass is added to the platform's time series so the risk picture keeps sharpening.",
  },
  {
    question: "Who is JhariaWatch built for?",
    answer:
      "Residents and families living above the coal seams, mine operators and safety officers, district administration and disaster-management teams, and researchers and journalists who need an evidence trail on land movement.",
  },
  {
    question: "Which areas of Jharia are covered?",
    answer:
      "JhariaWatch tracks localities across the coalfield including Alkusa, Ena Colliery, Bera-Dobari, Bastacola and CK-Siding, and expands coverage as the satellite time series grows.",
  },
  {
    question: "Does JhariaWatch replace official surveys or evacuation orders?",
    answer:
      "No. JhariaWatch is an independent decision-support tool. Official surveys, mine-management directives and district administration orders remain authoritative — always follow instructions from the authorities and emergency services first.",
  },
];
