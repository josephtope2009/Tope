import { Project, ServicePackage, Testimonial } from '../types';

export const JOSEPH_TOPE_PROFILE = {
  name: "Joseph Tope",
  title: "Digital Marketer & Creative Designer",
  subtitle: "Specializing in High-Converting Website Design, Graphic Branding & Performance Digital Marketing",
  bio: "I help ambitious brands, fast-growing startups, and businesses turn visitors into loyal customers. Combining data-driven digital marketing strategies with clean, user-centric website designs and memorable graphic identities, I craft digital experiences that boost revenue and build lasting brand authority.",
  headshot: "/src/assets/images/joseph_tope_headshot_1786628209241.jpg",
  heroBanner: "/src/assets/images/digital_marketing_hero_1786628223665.jpg",
  location: "Lagos / Remote Worldwide",
  availabilityStatus: "Available for Q3/Q4 Projects",
  yearsExperience: "6+ Years",
  stats: [
    { value: "$1.8M+", label: "Client Revenue Generated" },
    { value: "48+", label: "Custom Websites Delivered" },
    { value: "110+", label: "Brand Identities & Campaigns" },
    { value: "99%", label: "Client Satisfaction Rate" },
  ],
  skills: {
    marketing: ["Search Engine Optimization (SEO)", "Meta Ads & Google PPC", "Email Marketing Automation", "Conversion Rate Optimization (CRO)", "Sales Funnel Architecture", "Analytics & Conversion Tracking"],
    webDesign: ["Responsive Web Design", "UI/UX Prototyping", "WordPress & WooCommerce", "Shopify E-commerce", "Webflow & Framer Development", "Landing Page Design"],
    graphicDesign: ["Brand Identity & Guidelines", "Logo Design & Vector Graphics", "Marketing Collateral & Pitch Decks", "Social Media Kits & Ad Creatives", "Print & Packaging Design", "3D Mockups & Visual Assets"]
  },
  tools: [
    { name: "Google Analytics 4", category: "Marketing", icon: "BarChart3" },
    { name: "Meta Ads Manager", category: "Marketing", icon: "Target" },
    { name: "Figma", category: "Web & UI", icon: "Figma" },
    { name: "Adobe Photoshop", category: "Graphics", icon: "Image" },
    { name: "Adobe Illustrator", category: "Graphics", icon: "PenTool" },
    { name: "WordPress / Elementor", category: "Web Design", icon: "Layout" },
    { name: "Shopify", category: "E-commerce", icon: "ShoppingBag" },
    { name: "Klaviyo & Mailchimp", category: "Email Marketing", icon: "Mail" },
    { name: "Google Tag Manager", category: "Analytics", icon: "Code" },
    { name: "Canva Pro", category: "Graphics", icon: "Palette" }
  ]
};

export const PORTFOLIO_PROJECTS: Project[] = [
  {
    id: "fintech-growth-funnel",
    title: "ZenPay E-Wallet — Rebrand & Performance Marketing Launch",
    client: "ZenPay Financial Technologies",
    category: "digital-marketing",
    categoryLabel: "Digital Marketing & Funnel",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80",
    shortDescription: "340% increase in user acquisition via targeted social ad creatives, high-converting onboarding funnel, and CRO optimization.",
    tags: ["Meta Ads", "Sales Funnel", "CRO", "Google Ads", "Landing Page"],
    metricsBadge: "+340% User Growth",
    year: "2025",
    featured: true,
    caseStudy: {
      clientBackground: "ZenPay needed to rapidly expand its digital wallet userbase across West Africa amidst fierce competition.",
      challenge: "High cost-per-acquisition (CPA) on existing ads and a leaky registration funnel resulting in 68% drop-off at account setup.",
      solution: "Redesigned the onboarding landing page with high-contrast UI, created 18 high-performing video/carousel ad creatives, and implemented retargeting email sequences.",
      keyDeliverables: [
        "18 Custom Paid Ad Creatives (Graphic & Video Motion)",
        "Mobile-First Onboarding Landing Page (Webflow)",
        "Automated 5-Step Lead Nurture Email Sequence",
        "Meta Ads & Google PPC Campaign Setup with Pixel Tracking"
      ],
      toolsUsed: ["Figma", "Meta Ads Manager", "Webflow", "Klaviyo", "Google Analytics 4"],
      results: [
        { metric: "3.4x", label: "User Acquisition Surge" },
        { metric: "-42%", label: "Cost Per Acquisition (CPA)" },
        { metric: "$450K+", label: "Monthly Transaction Volume Added" }
      ],
      testimonialQuote: {
        quote: "Joseph transformed our marketing campaigns completely. His ad creatives converted like crazy, and the new landing page paid for itself within two weeks!",
        author: "Tunde Bakare",
        title: "Growth Lead, ZenPay Fintech"
      }
    }
  },
  {
    id: "nexus-e-commerce-redesign",
    title: "Nexus Luxury Footwear — Shopify Store & Brand Identity",
    client: "Nexus Apparel Ltd.",
    category: "web-design",
    categoryLabel: "Website Design & E-Commerce",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80",
    shortDescription: "Custom Shopify store redesign paired with a sleek, premium brand identity system boosting online store conversions by 210%.",
    tags: ["Shopify", "E-Commerce", "UX Design", "Brand Guidelines", "SEO"],
    metricsBadge: "2.1x Sales Conversion",
    year: "2025",
    featured: true,
    caseStudy: {
      clientBackground: "Nexus Apparel is a luxury DTC brand transition from boutique offline retail to global e-commerce sales.",
      challenge: "Outdated template website with slow loading times, lack of premium visual feel, and cart abandonment rate over 75%.",
      solution: "Engineered a custom Shopify theme with interactive 3D product previews, instant checkout flow, optimized image assets, and cohesive visual branding.",
      keyDeliverables: [
        "Custom Liquid/Shopify Theme Development",
        "Complete Brand Guidelines & Logo Package",
        "Product Packaging Design & Unboxing Inserts",
        "Technical SEO & Speed Optimization (Score 96/100)"
      ],
      toolsUsed: ["Shopify", "Figma", "Adobe Illustrator", "Photoshop", "Google Search Console"],
      results: [
        { metric: "210%", label: "Increase in E-commerce Conversion Rate" },
        { metric: "1.4s", label: "Average Page Load Time" },
        { metric: "4.9/5", label: "Average Customer UI Satisfaction" }
      ],
      testimonialQuote: {
        quote: "The site Joseph designed for Nexus elevated our brand to international luxury standards. Our sales doubled in the first month post-launch.",
        author: "Sarah Jenkins",
        title: "Founder & Creative Director, Nexus Apparel"
      }
    }
  },
  {
    id: "solaris-energy-branding",
    title: "Solaris Clean Energy — Full Graphic Rebrand & Collateral",
    client: "Solaris Green Energy Solutions",
    category: "graphic-design",
    categoryLabel: "Graphic Design & Branding",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
    shortDescription: "Comprehensive visual branding, vector logo suite, company profile pitch deck, and trade show marketing graphics.",
    tags: ["Logo Design", "Brand Identity", "Pitch Deck", "Vector Art", "Print Design"],
    metricsBadge: "$1.2M Investment Closed",
    year: "2024",
    featured: true,
    caseStudy: {
      clientBackground: "Solaris Clean Energy provides commercial solar solutions for corporate campuses and commercial real estate.",
      challenge: "Their visual branding looked amateurish and failed to convey trust to enterprise investors and institutional clients.",
      solution: "Created an authoritative, modern visual identity incorporating sustainable eco-motifs, polished pitch decks, and high-impact print collateral.",
      keyDeliverables: [
        "Primary & Secondary Vector Logo Mark",
        "50-Page Corporate Brand Book & Style Guide",
        "24-Slide Investor Pitch Deck Design",
        "Large-Format Banners & Outdoor Event Graphics"
      ],
      toolsUsed: ["Adobe Illustrator", "Photoshop", "InDesign", "Figma"],
      results: [
        { metric: "$1.2M", label: "Seed Capital Raised with New Pitch Deck" },
        { metric: "100%", label: "Consistency across Digital & Print Assets" },
        { metric: "15+", label: "Corporate Contracts Signed in Q1" }
      ],
      testimonialQuote: {
        quote: "Joseph's branding work gave our startup instant credibility in front of venture capitalists. He understood our vision perfectly.",
        author: "Engr. Michael Alabi",
        title: "CEO, Solaris Green Energy"
      }
    }
  },
  {
    id: "omni-saas-marketing",
    title: "OmniFlow SaaS — Organic SEO & Inbound Lead Campaign",
    client: "OmniFlow Automation",
    category: "digital-marketing",
    categoryLabel: "Digital Marketing & SEO",
    image: "https://images.unsplash.com/photo-1533750349088-cd871a92f312?auto=format&fit=crop&w=1200&q=80",
    shortDescription: "Ranked 14 competitive keywords on Google Page 1 within 90 days, driving 420% increase in organic trial signups.",
    tags: ["SEO", "Content Marketing", "SaaS Growth", "Google Search", "Lead Generation"],
    metricsBadge: "Page 1 Google Rankings",
    year: "2024",
    featured: false,
    caseStudy: {
      clientBackground: "OmniFlow is a B2B workflow automation platform struggling with reliance on costly paid ads.",
      challenge: "Zero organic search presence, low domain authority, and unoptimized technical blog architecture.",
      solution: "Executed full technical SEO audit, structured keyword strategy, created high-intent content clusters, and optimized conversion pathways.",
      keyDeliverables: [
        "Technical SEO Audit & Schema Markup Fixes",
        "Keyword Research & 12 In-Depth Pillar Articles",
        "Conversion Lead Magnet Popups & Free Trial Modals",
        "Backlink Outreach Strategy"
      ],
      toolsUsed: ["Ahrefs", "Google Analytics 4", "WordPress", "Search Console"],
      results: [
        { metric: "420%", label: "Organic Trial Signups Surge" },
        { metric: "14", label: "Keywords on Google Top 3" },
        { metric: "$28,000", label: "Monthly Ad Spend Saved" }
      ]
    }
  },
  {
    id: "aura-skincare-identity",
    title: "Aura Botanical Skincare — Packaging & Social Media Kit",
    client: "Aura Organics",
    category: "graphic-design",
    categoryLabel: "Graphic & Packaging Design",
    image: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=1200&q=80",
    shortDescription: "Minimalist luxury product packaging, die-line box art, and cohesive Instagram social media template system.",
    tags: ["Packaging", "Social Media Templates", "Minimalist Design", "Print Dielines"],
    metricsBadge: "Viral Instagram Launch",
    year: "2025",
    featured: false,
    caseStudy: {
      clientBackground: "Aura Botanical Skincare launched a organic serums line aimed at eco-conscious beauty buyers.",
      challenge: "Need custom print-ready box packaging and visually captivating social assets for product drop.",
      solution: "Crafted sleek pastel-toned box die-lines with foil stamping details, plus 30 editable Canva/Photoshop social media templates.",
      keyDeliverables: [
        "Product Bottle Labels & Exterior Box Dielines",
        "30 Instagram Feed & Story Canva Templates",
        "3D Product Mockup Renderings",
        "Print Specs Document for Manufacturer"
      ],
      toolsUsed: ["Adobe Illustrator", "Photoshop", "Canva Pro", "Dimension"],
      results: [
        { metric: "5,000+", label: "Units Sold in First Batch" },
        { metric: "8.4k", label: "Instagram Followers Gained at Launch" },
        { metric: "100%", label: "Manufacturer Approval Rate" }
      ]
    }
  },
  {
    id: "apex-corporate-website",
    title: "Apex Commercial Law — Corporate Website & Portal",
    client: "Apex Legal Partners",
    category: "web-design",
    categoryLabel: "Website Design",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80",
    shortDescription: "Ultra-fast corporate website with consultation booking engine, attorney profile database, and client resources.",
    tags: ["WordPress", "UI/UX", "Corporate Web", "Booking System", "WCAG Accessible"],
    metricsBadge: "4.5x Client Inquiries",
    year: "2024",
    featured: false,
    caseStudy: {
      clientBackground: "Apex Commercial Law firm needed a modern web presence to attract corporate clients and retain top talent.",
      challenge: "Static legacy website from 2012 that was non-responsive on mobile devices and lacked automated scheduling.",
      solution: "Designed an authoritative corporate web portal with online consultation booking, searchable legal guides, and mobile-first navigation.",
      keyDeliverables: [
        "Responsive WordPress Corporate Website",
        "Integrated Calendly Consultation System",
        "Attorney Directory & Bio Filters",
        "Accessibility & Speed Optimization"
      ],
      toolsUsed: ["WordPress", "Figma", "Elementor Pro", "Google Tag Manager"],
      results: [
        { metric: "450%", label: "Increase in Online Consultation Bookings" },
        { metric: "99/100", label: "Google PageSpeed Insights Score" },
        { metric: "0", label: "Accessibility Violations" }
      ]
    }
  }
];

export const SERVICE_PACKAGES: ServicePackage[] = [
  {
    id: "digital-marketing",
    title: "Digital Marketing & Growth Campaigns",
    category: "digital-marketing",
    iconName: "TrendingUp",
    tagline: "Drive high-intent traffic, build profitable ad funnels, and scale sales.",
    description: "Data-backed marketing strategies designed to acquire, engage, and convert your ideal target audience across search and social channels.",
    features: [
      "Targeted Meta (Facebook/Instagram) & Google PPC Ads Setup",
      "Sales Funnel Architecture & Landing Page CRO",
      "Comprehensive SEO Audit & On-Page Keyword Optimization",
      "Email Marketing Automation & Lead Nurturing Sequences",
      "Conversion Tracking (GA4, Pixel, Tag Manager Setup)",
      "Monthly Strategy Reports & ROI Analytics Dashboard"
    ],
    popularAddOns: ["Retargeting Video Ad Production", "Copywriting for Ad Variations", "Monthly Campaign Management"],
    deliverables: ["Full Marketing Campaign Setup", "Live Analytics Dashboard", "Lead Magnets & Ad Copy Kit"],
    deliverableTime: "1 - 3 Weeks Setup",
    startingPrice: 750
  },
  {
    id: "website-design",
    title: "High-Converting Website Design & Development",
    category: "web-design",
    iconName: "Globe",
    tagline: "Custom, lightning-fast websites engineered to convert visitors into clients.",
    description: "From custom landing pages to enterprise WordPress/Shopify websites, I build sleek, mobile-optimized sites tailored to your brand.",
    features: [
      "Custom Mobile-First UI/UX Wireframing & Design (Figma)",
      "WordPress, Shopify, Webflow, or Custom React Development",
      "On-Page Technical SEO & Speed Optimization (Sub-2s loads)",
      "E-commerce Payment Gateway & Booking System Integration",
      "Content Management System (CMS) Training & Client Hand-off",
      "Domain, Hosting & SSL Configuration Support"
    ],
    popularAddOns: ["Copywriting Service", "Blog Setup", "Multi-language Support"],
    deliverables: ["Fully Functional Responsive Website", "Figma Design System", "Admin Walkthrough Video"],
    deliverableTime: "2 - 4 Weeks",
    startingPrice: 950
  },
  {
    id: "graphic-design",
    title: "Graphic Design & Brand Identity Systems",
    category: "graphic-design",
    iconName: "Palette",
    tagline: "Memorable logos, brand books, and marketing collateral that stand out.",
    description: "Build a distinctive visual voice that commands premium prices and sets your business apart from competitors.",
    features: [
      "Primary Vector Logo, Monograms & Secondary Brand Marks",
      "Color Palettes, Typography Systems & Usage Rules",
      "Comprehensive Brand Guidelines Book (PDF & Digital)",
      "Social Media Branding Kit (Profile Headers, Post Templates)",
      "Print Collateral (Business Cards, Letterheads, Flyers, Packaging)",
      "Vector Source Files (AI, EPS, SVG, PNG, PDF)"
    ],
    popularAddOns: ["Investor Pitch Deck Design", "Animated Logo Intro", "Packaging Dielines"],
    deliverables: ["Complete Vector Logo Package", "30-Page Brand Guide", "Social Media Graphics Kit"],
    deliverableTime: "1 - 2 Weeks",
    startingPrice: 500
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "t1",
    name: "Tunde Bakare",
    role: "Growth Lead",
    company: "ZenPay Fintech",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80",
    content: "Joseph is that rare hybrid who truly understands both creative design and digital performance metrics. The marketing funnel and ad creatives he designed brought us over 3,000 new active wallet users in 30 days!",
    rating: 5,
    highlightMetric: "+340% User Growth",
    serviceCategory: "Digital Marketing & Funnels"
  },
  {
    id: "t2",
    name: "Sarah Jenkins",
    role: "Founder & CEO",
    company: "Nexus Apparel",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80",
    content: "Working with Joseph was a breeze. He redesigned our Shopify store and unified our graphic branding. The site looks stunning on mobile, loads instantly, and our store conversion rate jumped by 210%.",
    rating: 5,
    highlightMetric: "2.1x Conversion Rate",
    serviceCategory: "Shopify Web Design"
  },
  {
    id: "t3",
    name: "Engr. Michael Alabi",
    role: "Managing Director",
    company: "Solaris Green Energy",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80",
    content: "Joseph crafted a flawless brand identity and investor pitch deck for our energy firm. His graphic design work gave us the corporate polish we needed to secure $1.2M in seed capital.",
    rating: 5,
    highlightMetric: "$1.2M Raised",
    serviceCategory: "Graphic Design & Branding"
  },
  {
    id: "t4",
    name: "Dr. Amara Nwosu",
    role: "Clinical Director",
    company: "Apex Healthcare",
    avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=300&q=80",
    content: "Our online appointment bookings tripled within three weeks of launching our new website built by Joseph. He handled SEO, design, and hosting seamless setup. Highly recommended!",
    rating: 5,
    highlightMetric: "3x Online Bookings",
    serviceCategory: "Website Design & SEO"
  }
];

export const WORKFLOW_STEPS = [
  {
    step: "01",
    title: "Discovery & Strategy",
    description: "We analyze your business goals, target audience, competitors, and current analytics to establish a customized growth blueprint."
  },
  {
    step: "02",
    title: "Design & Wireframing",
    description: "I craft modern UI wireframes, high-contrast visual concepts, or graphic brand assets for your review and feedback."
  },
  {
    step: "03",
    title: "Development & Campaign Build",
    description: "Engineered code development or marketing campaign deployment with pixel-tracking, SEO, and responsive testing."
  },
  {
    step: "04",
    title: "Launch & Growth Optimization",
    description: "Seamless site launch or campaign rollout, followed by live performance tracking, conversion tuning, and client handoff."
  }
];
