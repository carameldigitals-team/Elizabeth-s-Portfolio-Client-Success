/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { PortfolioData } from "../types";
import caseFinishStrongImg from "../assets/images/case_finish_strong_1798145139354.jpg";
import caseCorporateTrainingImg from "../assets/images/case_corporate_training_1798145140726.jpg";
import caseStorytellingVideosImg from "../assets/images/case_storytelling_videos_1798145142709.jpg";

export const defaultPortfolioData: PortfolioData = {
  ownerName: "Elizabeth Emmanuel",
  headerCtaText: "Book a Call",
  headerCtaLink: "#contact",

  // Hero Section
  heroEyebrow: "AI Video Production & Creative Strategy",
  heroFirstName: "Elizabeth",
  heroLastName: "Emmanuel",
  heroTitle: "AI Video Creatives for B2B, Consultants, Founders & Coaches",
  heroDesc:
    "I produce high-converting AI video creatives for B2B brands, consultants, founders, and coaches — built to clarify your message, elevate authority, and drive inbound demand without exhausting studio shoots.",
  heroStats: [
    { id: "stat-1", num: "1,000+", label: "Professionals Trained" },
    { id: "stat-2", num: "5+", label: "Years in Digital Media" },
    { id: "stat-3", num: "3×", label: "Keynote Speaker" }
  ],
  heroCtaText: "Start a Video Project →",
  heroCtaLink: "#contact",
  heroSecondaryText: "View Case Studies",
  heroPhotoBadgeText: "FOUNDER, CARAMEL\nDIGITAL ACADEMY",

  // About Section
  aboutHeading: "From Food Science Lab",
  aboutSubHeading: "to Digital Freedom",
  aboutParagraphs: [
    "I graduated from the University of Ibadan with a degree in Food Science and Technology. A solid qualification. A respectable path. But it led me to the same place it leads most Nigerians — one salary, one source, one fragile lifeline.",
    "The turning point came when I realised I wasn't broke. I was trapped. Trapped in a system designed to keep professionals dependent on a single income source, one call away from financial collapse.",
    "Today I run Caramel Digital Academy and partner directly with B2B brands, consultants, founders, and coaches to produce AI-powered video creatives that turn expertise into visible authority and consistent business growth.",
    "Whether I am directing client video campaigns or equipping professionals with practical AI and digital skills, the goal stays the same — real leverage, clear results, and work that performs long after it is published."
  ],
  aboutValues: [
    {
      id: "val-1",
      num: "01",
      heading: "Radical Ownership",
      body: "Income sovereignty is not a luxury — it is a responsibility. I teach people to own their earning power, not rent it from an employer."
    },
    {
      id: "val-2",
      num: "02",
      heading: "Practical, Not Theoretical",
      body: "Every creative asset and strategy is built for real-world distribution — clear messaging, crisp execution, and immediate business utility."
    },
    {
      id: "val-3",
      num: "03",
      heading: "Faith-Rooted Excellence",
      body: "Bold moves, deep roots. My work is grounded in integrity, care for people, and the conviction that excellent work opens doors and transforms lives."
    }
  ],

  // Services Section
  servicesHeading: "Services &",
  servicesEmphasis: "Expertise",
  servicesSubHeading:
    "From AI video production creatives and founder storytelling to automation and keynote speaking — everything I build is designed to turn expertise into measurable authority.",
  servicesList: [
    {
      id: "srv-1",
      icon: "🎬",
      name: "AI Video Production Creatives",
      desc: "Custom AI-enhanced promo videos, product explainers, and campaign assets built to stop the scroll and convert viewers for B2B brands and coaches.",
      tag: "Flagship"
    },
    {
      id: "srv-2",
      icon: "🎯",
      name: "Founder & Executive Video Content",
      desc: "Story-driven authority videos and thought-leadership clips tailored for busy founders and consultants who want consistent visibility without weekly shoots.",
      tag: "Production"
    },
    {
      id: "srv-3",
      icon: "⚡",
      name: "Automation & Content Systems",
      desc: "Streamlined production and distribution workflows using AI tools, Zapier, and MailerLite — built for lean teams and solo experts.",
      tag: "Consulting"
    },
    {
      id: "srv-4",
      icon: "📦",
      name: "Offer Launch & VSL Assets",
      desc: "Scripted sales videos, landing-page visuals, and launch creative suites engineered to turn cold traffic into qualified inquiries and booked calls.",
      tag: "Conversion"
    },
    {
      id: "srv-5",
      icon: "🎤",
      name: "Keynote Speaking",
      desc: "Story-driven keynotes on AI video production, digital readiness, and monetization — delivered at conferences and corporate events across Africa.",
      tag: "Speaking"
    },
    {
      id: "srv-6",
      icon: "🌐",
      name: "Personal Brand Strategy",
      desc: "LinkedIn positioning, video content direction, and DM funnel strategy that converts your expertise into visible, trusted online authority.",
      tag: "Strategy"
    }
  ],

  // AI Video Production Creatives Section
  productionHeading: "AI Video",
  productionEmphasis: "Production Creatives",
  productionSubheading: "For B2B, Consultants, Founders & Coaches",
  productionPillars: [
    {
      id: "prod-b2b",
      index: "01",
      title: "B2B Brands & Teams",
      desc: "Product explainers, campaign ads, and solution-led video creatives that turn complex services into clear buyer decisions."
    },
    {
      id: "prod-consultants",
      index: "02",
      title: "Consultants & Advisors",
      desc: "Framework breakdowns, client-story videos, and authority content designed to pre-sell high-value advisory engagements."
    },
    {
      id: "prod-founders",
      index: "03",
      title: "Founders & Executives",
      desc: "Launch narratives, LinkedIn video series, and brand positioning films that scale your voice without days in a studio."
    },
    {
      id: "prod-coaches",
      index: "04",
      title: "Coaches & Experts",
      desc: "Program launch promos, VSL creatives, and conversion-focused reels built to fill calendars with ready-to-act clients."
    }
  ],
  productionCtaLabel: "Now Booking Projects",
  productionCtaTitle: "Ready to Upgrade Your Video Creatives?",
  productionCtaSub:
    "Partner directly for tailored AI video production — from creative direction and scripting to final delivery built for LinkedIn, ads, and your landing pages.",
  productionCtaLink: "#contact",
  productionCtaBtnText: "Book a Video Discovery Call →",
  productionCtaNote: "Direct creative collaboration · Tailored B2B & founder scope",

  // Video Case Studies Section
  caseStudiesHeading: "Selected Video",
  caseStudiesEmphasis: "Case Studies",
  caseStudiesSubheading:
    "Preview three signature video projects one after the other — exploring the brief, creative direction, and how each concept was brought to life.",
  caseStudiesList: [
    {
      id: "cs-finish-strong-2026",
      index: "01",
      title: "Finish Strong 2026",
      category: "Campaign Video",
      year: "2026",
      summary:
        "A high-impact campaign creative built to rally momentum, sharpen urgency, and translate a bold vision into a cinematic visual story.",
      thumbnailUrl: caseFinishStrongImg,
      videoUrl: "",
      brief:
        "Project brief ready to be finalized with your exact objective, target audience, and campaign goal for Finish Strong 2026.",
      creativeDirection:
        "Framed around forward momentum, high-contrast lighting, and intentional pacing — pairing strong opening hooks with refined visual rhythm so viewers stay engaged through the call to action.",
      execution: [
        "Concept development, narrative arc, and campaign messaging alignment",
        "AI-assisted visual scene direction, pacing, and motion treatment",
        "Final edit, typography rhythm, sound balance, and platform-ready export"
      ],
      deliverables: "Campaign Hero Film · Social Cutdowns · Creative Direction",
      outcome:
        "Final project video link, campaign details, and client results can be dropped directly into this case study next."
    },
    {
      id: "cs-corporate-training",
      index: "02",
      title: "Corporate Training Program",
      category: "Corporate Training",
      year: "B2B Project",
      summary:
        "Structured, high-retention training video production created for a company to communicate internal knowledge with clarity and polish.",
      thumbnailUrl: caseCorporateTrainingImg,
      videoUrl: "",
      brief:
        "Project brief ready to be updated with the specific company context, learner audience, and training objectives.",
      creativeDirection:
        "Designed to replace dry slide decks with an executive, watchable visual experience — balancing clear visual structure, calm authority, and disciplined pacing built for team retention.",
      execution: [
        "Training script breakdown into concise, digestible visual segments",
        "Consistent branded art direction tailored for corporate presentation",
        "AI-enhanced visual assets, crisp audio mastering, and delivery formatting"
      ],
      deliverables: "Training Video Series · Branded Visual System · B2B Delivery",
      outcome:
        "Company context, preview video link, and specific team outcomes can be added here when you share the project details."
    },
    {
      id: "cs-storytelling-videos",
      index: "03",
      title: "Storytelling Video Creatives",
      category: "Brand Storytelling",
      year: "Creative Series",
      summary:
        "A collection of narrative-led storytelling videos crafted to turn ideas, personal journeys, and brand messages into memorable visuals.",
      thumbnailUrl: caseStorytellingVideosImg,
      videoUrl: "",
      brief:
        "Creative anthology showcasing how storytelling transforms ideas, founder perspectives, and brand offers into content audiences actually connect with.",
      creativeDirection:
        "Anchored in emotional clarity and cinematic restraint — letting voice, pacing, visual metaphor, and lighting carry the story rather than noisy effects or gimmicks.",
      execution: [
        "Story hook crafting and emotional arc structuring before production",
        "Bespoke scene composition combining AI visuals with cohesive editorial grading",
        "Voice-led rhythm editing optimized for LinkedIn, brand sites, and reels"
      ],
      deliverables: "Storytelling Reels · Narrative Scripts · Editorial Direction",
      outcome:
        "Individual reel links, client highlights, and featured storytelling breakdowns can be plugged straight into this showcase next."
    }
  ],

  // Speaking Section
  speakingHeading: "On Stage &",
  speakingEmphasis: "In the Room",
  speakingSubheading:
    "I speak at tech conferences, corporate events, and summits — bringing practical clarity on AI video, digital readiness, and modern income sovereignty for African professionals.",
  speakingList: [
    {
      id: "spk-1",
      year: "2026",
      type: "Keynote",
      event: "WiPatechs Conference",
      topic:
        "AI monetization for Women in Health care and Life sciences- Transforming skills into sustainable digital income streams across Africa"
    },
    {
      id: "spk-2",
      year: "2024",
      type: "Keynote",
      event: "ADAPT Summit",
      topic:
        "The Exhale: How African Professionals Can Use AI to Build Income Beyond Salary — a talk on radical ownership and digital sovereignty."
    },
    {
      id: "spk-3",
      year: "2023–Present",
      type: "Workshop",
      event: "Corporate AI Literacy Sessions",
      topic:
        "In-house AI training for organisations looking to upskill their workforce and remain competitive in the era of automation."
    },
    {
      id: "spk-4",
      year: "Open Dates",
      type: "Available",
      event: "Book Elizabeth to Speak",
      topic:
        "Available for conferences, panels, webinars, and corporate training events. Topics include AI video production, digital skills, and monetization."
    }
  ],

  // Testimonials Section
  testimonialHeading: "Real Success Stories",
  testimonialEmphasis: "From Clients & Alumni",
  testimonialList: [
    {
      id: "tst-1",
      text: "Caramel Digital Academy was a game changer for me. It's where I learned valuable digital skills like video editing, digital marketing, animation, and more. Thanks to the practical, hands-on training I received, I'm now confidently using these skills to earn money and grow my personal brand.\n\nCoach Elizabeth is an exceptional mentor — patient, knowledgeable, and deeply committed to her students' success. Her teaching style is clear and inspiring, making even complex topics easy to grasp. I highly recommend Caramel Digital Academy to anyone who wants to build real digital skills and start earning from them. Whether you're a beginner or just looking to sharpen your skills, this is the place to be!",
      author: "Chimezie I.",
      role: "Alumnus, Caramel Digital Academy",
      avatarInitials: "CI",
      avatarUrl: "https://i.ibb.co/LdVWS9rf/1779819316267.jpg"
    },
    {
      id: "tst-2",
      text: "Coach Elizabeth is an absolute jewel and an epitome of what grace and excellence can achieve. Under her stellar guidance, both myself and my son mastered video creation, editing, and professional health & safety.\n\nShe is a mentor par excellence — many in the digital advertising industry who pass through her academy are proving themselves worthy and building exceptional careers today. Beyond career progression, she exhibits deep personal care for her students' families and ongoing growth. She remains a priceless cornerstone for any professional aspiring to thrive.",
      author: "Engineer Ebenezer A.",
      role: "Geologist & Academy Client",
      avatarInitials: "EE",
      avatarUrl: "https://i.ibb.co/Q3H7Q9Vd/1779814967804.jpg"
    }
  ],

  // Free Guide Section
  ctaStripTitle: "You Are Not Broke. You Are Trapped.",
  ctaStripSubheading:
    "Download the free guide that has started thousands of professionals on their journey to income sovereignty.",
  ctaStripBtnText: "Get the Free Guide →",
  ctaStripLink:
    "https://drive.google.com/file/d/1UQsSgaaLxhLLyj-MKvAT0Apd3D_qh37r/view?usp=drivesdk",

  // Contact Section
  contactHeading: "Let's Build",
  contactEmphasis: "Something Together",
  contactSubheading:
    "Whether you want to commission AI video creatives for your B2B brand, invite me to speak at your event, or explore a partnership — I'd love to hear from you.",
  contactDetails: {
    website: "www.carameldigitals.com",
    linkedin: "https://www.linkedin.com/in/elizabeth-emmanuel-carameldigitals",
    email: "carameldigitals@gmail.com",
    whatsapp: "https://wa.link/ldgv9u"
  }
};
