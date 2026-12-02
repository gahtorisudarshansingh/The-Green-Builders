/**
 * The Green Builders — Plain Vanilla JS Application
 * Raw WebGL2 Fog Engine · Single-Clock Morning/Night Hero · Trilingual UI (EN/HI/PA)
 */

/* ============================================================================
   0. EDITABLE BUSINESS CONFIG (Replace all [PLACEHOLDER] / [SAMPLE] values here)
   ============================================================================ */
const CONFIG = {
  business: {
    name: "The Green Builders",
    tagline: "Aapke Sapno Ka Ghar, Hamari Zimmedari",
    taglineEn: "Your Dream Home, Our Responsibility",
    address: "45, Janta Colony Market, near Maqsudan, Jalandhar, Punjab, India",
    phoneDisplay: "+91 75279 74172",
    phoneHref: "tel:+917527974172",
    whatsappNumber: "917527974172",
    whatsappBase: "https://wa.me/917527974172",
    // [PLACEHOLDER] Replace with your official business email
    email: "info@thegreenbuilders.in",
    startingPrice: 1450,
    hours: "Mon – Sat: 9:30 AM – 7:00 PM",
    // [PLACEHOLDER] Replace with exact Google Maps embed pin URL if needed
    mapEmbedUrl:
      "https://www.google.com/maps?q=Janta+Colony+Market,+Maqsudan,+Jalandhar,+Punjab,+India&output=embed",
  },

  // [PLACEHOLDER] Replace with verified company statistics
  stats: [
    { value: 10, suffix: "+", labelKey: "stats.years", fallbackLabel: "Years Experience" },
    { value: 150, suffix: "+", labelKey: "stats.projects", fallbackLabel: "Projects Completed" },
    { value: 100, suffix: "%", labelKey: "stats.focus", fallbackLabel: "Client Focus" },
    { text: "3D", labelKey: "stats.design", fallbackLabel: "Design Included" },
  ],

  // [PLACEHOLDER] Confirm Premium, Luxury, Interiors, and 3D pricing rates
  estimator: {
    variancePercent: 0.08,
    interiorsPerSqft: 450, // [PLACEHOLDER] Editable interiors add-on per sq ft
    design3dFlat: 35000, // [PLACEHOLDER] Editable standalone 3D modelling fee
    rates: [
      {
        id: "standard",
        nameKey: "estimator.levels.standard",
        rate: 1450,
        noteKey: "estimator.levels.standardNote",
      },
      {
        id: "premium",
        nameKey: "estimator.levels.premium",
        rate: 1850, // [PLACEHOLDER] Editable Premium rate per sq ft
        noteKey: "estimator.levels.premiumNote",
      },
      {
        id: "luxury",
        nameKey: "estimator.levels.luxury",
        rate: 2350, // [PLACEHOLDER] Editable Luxury rate per sq ft
        noteKey: "estimator.levels.luxuryNote",
      },
    ],
    breakdownWeights: [
      { key: "civil", labelKey: "estimator.split.civil", pct: 0.48 },
      { key: "finishing", labelKey: "estimator.split.finishing", pct: 0.26 },
      { key: "mep", labelKey: "estimator.split.mep", pct: 0.14 },
      { key: "supervision", labelKey: "estimator.split.supervision", pct: 0.12 },
    ],
  },

  // 3D Showcase models (replace .glb files in /public/models/ with your own exports)
  models: {
    house: {
      src: "./models/casa_di_abitazione.glb",
      poster: "./render-elevation-01.jpg",
      nameKey: "showcase.tabHouse",
      fallbackImg: "./render-elevation-01.jpg",
    },
    interior: {
      src: "./models/loft_16_interior.glb",
      poster: "./interior-01.jpg",
      nameKey: "showcase.tabInterior",
      fallbackImg: "./interior-01.jpg",
    },
  },

  // Projects gallery using uploaded company assets
  projects: [
    {
      src: "./render-elevation-01.jpg",
      category: "houses",
      title: "Contemporary 2-Storey Residence Elevation",
      location: "Jalandhar · 3D Elevation",
    },
    {
      src: "./project-night-01.jpg",
      category: "houses",
      title: "Illuminated Modern Duplex at Dusk",
      location: "Jalandhar · Completed Home",
    },
    {
      src: "./project-facade-01.jpg",
      category: "houses",
      title: "Minimalist Porch & Balcony Facade",
      location: "Jalandhar · 3D Design",
    },
    {
      src: "./assets/aistudio/project-facade-0_21990308.png",
      category: "houses",
      title: "Green-Terrace Corner Villa Design",
      location: "Punjab · 3D Architectural Render",
    },
    {
      src: "./assets/aistudio/project-apartment-02_4fc8ccac.png",
      category: "houses",
      title: "Completed 2-Storey Family Home",
      location: "Jalandhar · Turnkey Handover",
    },
    {
      src: "./project-apartments-01.jpg",
      category: "apartments",
      title: "Multi-Storey Residential Apartment Block",
      location: "Jalandhar · Civil & Finishing",
    },
    {
      src: "./interior-01.jpg",
      category: "interiors",
      title: "Bookmatched Marble Living Room & Designer Doors",
      location: "Jalandhar · Interiors",
    },
    {
      src: "./interior-02.jpg",
      category: "interiors",
      title: "Sunlit Entrance Hall & Mirror-Polish Flooring",
      location: "Jalandhar · Interiors",
    },
    {
      src: "./interior-03.jpg",
      category: "interiors",
      title: "Open Family Lobby with Vanity Nook",
      location: "Jalandhar · Interiors",
    },
    {
      src: "./interior-04.jpg",
      category: "interiors",
      title: "Warm Accent Bedroom & Custom Laminate Door",
      location: "Jalandhar · Interiors",
    },
    {
      src: "./interior-05.jpg",
      category: "interiors",
      title: "Modular Kitchen Cabinetry & Granite Countertop",
      location: "Jalandhar · Interiors",
    },
    {
      src: "./interior-06.jpg",
      category: "interiors",
      title: "Completed Hallway & Geometric Flush Doors",
      location: "Jalandhar · Interiors",
    },
    {
      src: "./construction-01.jpg",
      category: "construction",
      title: "RCC Column Foundation & Structural Work",
      location: "Jalandhar · Active Civil Site",
    },
  ],

  // Floor plans
  floorPlans: {
    ground: {
      src: "./plan-ground-01.jpg",
      titleKey: "plans.ground",
      desc: "Practical ground-level layout with welcoming living room, accessible bedroom, attached bath, kitchen, and staircase.",
      rooms: [
        { name: "Living & Drawing Area", detail: "Front entry access" },
        { name: "1 Ground Bedroom", detail: "Quiet rear corner" },
        { name: "Bath & Washroom", detail: "Ventilated shaft" },
        { name: "Modular Kitchen", detail: "Front daylight window" },
        { name: "Staircase Lobby", detail: "Direct first-floor rise" },
      ],
    },
    groundTop: {
      src: "./assets/aistudio/plan-first-03_46c0fa42.jpeg",
      titleKey: "plans.groundTop",
      desc: "Top-down orthographic view of the Ground Floor plan showing clear door swings, tile grid, and room circulation.",
      rooms: [
        { name: "Living Area", detail: "Central gathering zone" },
        { name: "1 Bedroom", detail: "Full wardrobe wall" },
        { name: "Bath & Utility", detail: "Compact plumbing line" },
        { name: "Kitchen", detail: "L-shaped counter" },
        { name: "Staircase", detail: "Easy-rise steps" },
      ],
    },
    first: {
      src: "./plan-first-01.jpg",
      titleKey: "plans.first",
      desc: "Spacious upper-level family floor featuring two bright bedrooms, a central lounge, and a secondary kitchen.",
      rooms: [
        { name: "2 Family Bedrooms", detail: "Front & rear suites" },
        { name: "Central Lounge", detail: "Family seating & TV zone" },
        { name: "Upper Kitchen", detail: "Adjacent to staircase" },
        { name: "Sitting Alcove", detail: "Balcony daylight access" },
      ],
    },
    apartment: {
      src: "./assets/aistudio/plan-first-01_e253e991.jpeg",
      titleKey: "plans.apartment",
      desc: "Sample modern compact 1BHK apartment layout featuring an open island kitchen, lounge, and walk-in laundry alcove.",
      rooms: [
        { name: "Open Lounge & Dining", detail: "Large window wall" },
        { name: "Island Kitchen", detail: "Modern counter bar" },
        { name: "Master Bedroom", detail: "Double closet space" },
        { name: "Bath & Laundry Niche", detail: "Dedicated W/D bay" },
      ],
    },
  },

  // [SAMPLE - replace with real reviews]
  // Set isRealData: true ONLY after replacing sample rating/count with real Google data
  reviews: {
    isRealData: false,
    rating: 4.9, // [PLACEHOLDER]
    count: 48, // [PLACEHOLDER]
    googleReviewsUrl: "https://www.google.com/maps/search/?api=1&query=The+Green+Builders+Jalandhar", // [PLACEHOLDER]
    breakdown: [
      { stars: 5, pct: 92 },
      { stars: 4, pct: 6 },
      { stars: 3, pct: 2 },
      { stars: 2, pct: 0 },
      { stars: 1, pct: 0 },
    ],
    // [SAMPLE - replace with real featured client story & video testimonial URL]
    featured: {
      quote:
        "Planning, 3D design and construction all under one roof. We could see our house before it was built, and every stage on site matched the renders closely.",
      clientName: "Homeowner Family", // [PLACEHOLDER - Client name]
      locality: "Model Town, Jalandhar",
      projectType: "2-storey house",
      thumb: "./render-elevation-01.jpg",
      videoUrl: "", // [PLACEHOLDER - paste YouTube embed or MP4 URL]
    },
    // [SAMPLE - replace with real reviews] (Do NOT label as verified)
    items: [
      {
        quote:
          "Planning, 3D design and construction all under one roof. We could see our house before it was built.",
        name: "Homeowner", // [SAMPLE - replace with client name]
        locality: "Model Town",
        projectType: "2-storey house",
        thumb: "./render-elevation-01.jpg",
        initials: "MT",
        avatarColor: "#0B6B1F",
      },
      {
        quote:
          "Marble flooring and finishing came out better than we expected. The team was always on site.",
        name: "Homeowner", // [SAMPLE - replace with client name]
        locality: "Maqsudan",
        projectType: "Interiors",
        thumb: "./interior-01.jpg",
        initials: "MQ",
        avatarColor: "#0A9F2B",
      },
      {
        quote:
          "Honest pricing per sq ft and no hidden charges. Delivered on the promised date.",
        name: "Homeowner", // [SAMPLE - replace with client name]
        locality: "Basti Danishmandan",
        projectType: "2-storey house",
        thumb: "./project-night-01.jpg",
        initials: "BD",
        avatarColor: "#06330F",
      },
      {
        quote:
          "They redesigned our old house and the 3D walkthrough helped us decide everything early.",
        name: "Homeowner", // [SAMPLE - replace with client name]
        locality: "Adampur Road",
        projectType: "Renovation",
        thumb: "./project-facade-01.jpg",
        initials: "AR",
        avatarColor: "#8B4A1F",
      },
      {
        quote:
          "Very responsive on WhatsApp. Every stage was explained clearly.",
        name: "Homeowner", // [SAMPLE - replace with client name]
        locality: "Jalandhar",
        projectType: "Civil & Construction",
        thumb: "./construction-01.jpg",
        initials: "JL",
        avatarColor: "#1B6B3A",
      },
      {
        quote:
          "Good quality at a fair rate. Would recommend to anyone building in Jalandhar.",
        name: "Homeowner", // [SAMPLE - replace with client name]
        locality: "Jalandhar",
        projectType: "2-storey house",
        thumb: "./interior-05.jpg",
        initials: "GB",
        avatarColor: "#2C5E2E",
      },
    ],
  },

  // [SAMPLE - replace with real team names, bios, photos (./team-01.jpg ... ./team-06.jpg)]
  team: [
    {
      photo: "./team-01.jpg",
      initials: "FD",
      name: "[Name — Founder]", // [SAMPLE - replace]
      role: "Founder and Director",
      specialty: "Turnkey project planning & client commitments",
      experience: "10+ yrs experience", // [PLACEHOLDER]
      bio: "Leads every client consultation, transparent costing agreement, and milestone review across Jalandhar projects.",
      skills: ["Turnkey Delivery", "Cost Planning", "Quality Assurance"],
      phone: "+917527974172",
    },
    {
      photo: "./team-02.jpg",
      initials: "CE",
      name: "[Name — Civil Engineer]", // [SAMPLE - replace]
      role: "Civil Engineer",
      specialty: "RCC structural design & foundation supervision",
      experience: "8+ yrs experience", // [PLACEHOLDER]
      bio: "Oversees soil preparation, steel reinforcement checks, concrete curing, and structural safety standards on site.",
      skills: ["RCC Framing", "Structural Safety", "Material Testing"],
      phone: "+917527974172",
    },
    {
      photo: "./team-03.jpg",
      initials: "AD",
      name: "[Name — Architect]", // [SAMPLE - replace]
      role: "Architect and 3D Designer",
      specialty: "Vastu-aware floor plans & 3D elevations",
      experience: "7+ yrs experience", // [PLACEHOLDER]
      bio: "Transforms family lifestyle needs into airy layouts and photorealistic 3D walkthroughs before construction starts.",
      skills: ["2D Floor Plans", "3D Walkthroughs", "Facade Design"],
      phone: "+917527974172",
    },
    {
      photo: "./team-04.jpg",
      initials: "ID",
      name: "[Name — Interior Designer]", // [SAMPLE - replace]
      role: "Interior Designer",
      specialty: "Modular kitchens, marble layouts & lighting",
      experience: "6+ yrs experience", // [PLACEHOLDER]
      bio: "Curates durable stone, laminates, woodwork, and warm ceiling lighting tailored to Indian family homes.",
      skills: ["Modular Kitchens", "Marble & Tile", "Lighting Design"],
      phone: "+917527974172",
    },
    {
      photo: "./team-05.jpg",
      initials: "SS",
      name: "[Name — Site Supervisor]", // [SAMPLE - replace]
      role: "Site Supervisor",
      specialty: "Daily mason coordination & stage execution",
      experience: "9+ yrs experience", // [PLACEHOLDER]
      bio: "Present on active Jalandhar sites daily to maintain neat finishing, timely material supply, and clean workmanship.",
      skills: ["Daily Supervision", "Finishing Checks", "Schedule Tracking"],
      phone: "+917527974172",
    },
    {
      photo: "./team-06.jpg",
      initials: "CR",
      name: "[Name — Client Relations]", // [SAMPLE - replace]
      role: "Client Relations Manager",
      specialty: "WhatsApp updates & site visit coordination",
      experience: "5+ yrs experience", // [PLACEHOLDER]
      bio: "Keeps families informed with weekly photo progress, payment stage clarity, and quick WhatsApp responses.",
      skills: ["Progress Updates", "Site Visits", "Handover Support"],
      phone: "+917527974172",
    },
  ],

  // [PLACEHOLDER] Replace with your official social profile URLs
  socials: [
    { name: "Instagram", icon: "instagram", url: "https://instagram.com/thegreenbuilders_placeholder" },
    { name: "Facebook", icon: "facebook", url: "https://facebook.com/thegreenbuilders_placeholder" },
    { name: "YouTube", icon: "youtube", url: "https://youtube.com/@thegreenbuilders_placeholder" },
  ],
};

/* ============================================================================
   TRILINGUAL TRANSLATIONS (English / Hindi / Punjabi — kept in memory only)
   ============================================================================ */
const TRANSLATIONS = {
  en: {
    nav: {
      services: "Services",
      showcase: "3D Showcase",
      projects: "Projects",
      floorPlans: "Floor Plans",
      estimator: "Cost Estimator",
      reviews: "Reviews",
      team: "Team",
      contact: "Contact",
    },
    hero: {
      cta: "Get Free Quote",
      line1: "Aapke Sapno Ka Ghar,",
      line2a: "Hamari",
      line2b: "Zimmedari",
      morning: "Morning",
      night: "Night",
      startingAt: "From Rs 1,450 / sq ft",
      caption1: "Planning, 3D modelling, interiors and civil construction,",
      caption2: "delivered by The Green Builders in Jalandhar.",
      scroll: "Scroll",
    },
    services: {
      kicker: "End-to-End Home Building · Jalandhar",
      title: "From first sketch to final handover, under one roof",
      lead: "Every structural detail, architectural layout, 3D elevation, and interior finish is managed directly by our local team so your family stays stress-free.",
      items: [
        {
          title: "Planning",
          desc: "Vastu-friendly 2D floor plans, structural drawings, and municipal submission layouts tailored to your plot dimensions.",
        },
        {
          title: "3D Modelling",
          desc: "Photorealistic exterior elevations and interactive 3D walkthroughs so you approve every corner before construction begins.",
        },
        {
          title: "Interiors",
          desc: "Modular kitchens, marble and vitrified flooring, false ceilings, wardrobes, and warm lighting crafted for everyday comfort.",
        },
        {
          title: "Civil Structure",
          desc: "Earthquake-resistant RCC framing, certified steel and cement grades, waterproofing, and disciplined site supervision.",
        },
        {
          title: "Home Construction",
          desc: "Complete turnkey home building with transparent per-sq-ft rates, stage-wise milestones, and clear material specifications.",
        },
      ],
      offerMeta: "Current Offer · Turnkey Construction",
      offerTitle: "Starting at Rs 1,450 / sq ft",
      offerCopy: "Includes planning consultation, clear material schedule, and on-site engineering supervision across Jalandhar.",
      offerCta: "Enquire on WhatsApp",
    },
    stats: {
      years: "Years Experience",
      projects: "Projects Completed",
      focus: "Client Focus",
      design: "Design Included",
    },
    showcase: {
      kicker: "Sample 3D Walkthrough · Interactive Preview",
      title: "Walk around your future home in 3D",
      lead: "Inspect exterior elevations and interior room layouts from every angle before a single brick is laid.",
      tabHouse: "Sample House Model",
      tabInterior: "Sample Interior Model",
      sampleLabel: "Sample 3D Walkthrough",
      reset: "Reset View",
      fullscreen: "Fullscreen",
      arBtn: "View in your space (AR)",
      hint: "Drag to rotate, scroll to zoom",
      fallbackTitle: "Interactive 3D Preview Unavailable",
      fallbackCopy: "Your browser could not load WebGL or the 3D model file. Contact us on WhatsApp for a live 3D walkthrough session.",
      fallbackCta: "Book a 3D Walkthrough",
    },
    projects: {
      kicker: "Selected Work · Jalandhar & Nearby",
      title: "Homes, elevations, and interiors we craft",
      lead: "Browse completed residences, multi-storey apartments, interior finishes, and active civil sites. Click any image to inspect full screen.",
      filters: {
        all: "All",
        houses: "Houses",
        apartments: "Apartments",
        interiors: "Interiors",
        construction: "Under Construction",
      },
      baKicker: "Site Transformation",
      baTitle: "From RCC foundation columns to finished elevation",
      baHint: "Drag the handle or use arrow keys to compare",
      baBefore: "Under Construction",
      baAfter: "Completed Elevation",
    },
    plans: {
      kicker: "Space Planning · 3D Cutaway Layouts",
      title: "Explore sample floor plans in detail",
      lead: "Zoom and pan across Ground and First Floor layouts designed for natural daylight, cross-ventilation, and practical family living.",
      ground: "Ground Floor",
      groundTop: "Ground Floor (Top View)",
      first: "First Floor",
      apartment: "Modern 1BHK Layout",
      reset: "Reset",
      panHint: "Use zoom controls and drag to inspect room proportions and circulation.",
      extraViews: "More sample layouts",
      cta: "Request a custom plan",
    },
    estimator: {
      kicker: "Transparent Budgeting",
      title: "Estimate your home construction cost",
      lead: "Adjust your plot area, number of floors, finish package, and optional upgrades to see an instant cost range and stage-wise split.",
      plotArea: "Plot / Built-up Area per Floor",
      floors: "Number of Floors",
      finish: "Finish Level",
      interiors: "Include Interiors Package",
      design3d: "Include 3D Elevation & Walkthrough",
      estimatedRange: "Estimated Construction Range",
      breakdownTitle: "Approximate Cost Split",
      disclaimer: "Indicative estimate; final quote after site visit.",
      whatsappCta: "Send this estimate on WhatsApp",
      levels: {
        standard: "Standard",
        standardNote: "Quality civil + durable everyday finishes",
        premium: "Premium",
        premiumNote: "Upgraded marble/tiles & branded fittings",
        luxury: "Luxury",
        luxuryNote: "Designer facade, premium woodwork & fixtures",
      },
      split: {
        civil: "Civil Structure & Foundation",
        finishing: "Flooring, Plaster & Paint",
        mep: "Electrical & Plumbing",
        supervision: "Planning, Doors & Supervision",
        interiors: "Interiors Package Add-on",
        design3d: "3D Elevation & Walkthrough",
      },
    },
    process: {
      kicker: "How We Build",
      title: "Six clear stages from plot to housewarming",
      lead: "Every stage has defined milestones, site updates on WhatsApp, and transparent approvals before moving forward.",
      steps: [
        {
          title: "Consultation",
          desc: "We inspect your plot in Jalandhar, understand your family's room requirements, budget comfort, and timeline expectations.",
        },
        {
          title: "Planning and 3D Design",
          desc: "Our architect drafts practical floor plans and photorealistic 3D elevations so you can refine every detail early.",
        },
        {
          title: "Approvals and Estimate",
          desc: "You receive a clear written specification of cement, steel, plumbing, and finishing brands with a stage-wise payment schedule.",
        },
        {
          title: "Foundation and Structure",
          desc: "Excavation, anti-termite treatment, RCC columns, beams, brickwork, and curing supervised daily by our civil engineer.",
        },
        {
          title: "Finishing and Interiors",
          desc: "Electrical and plumbing concealed work, marble or tile laying, designer doors, woodwork, modular kitchen, and painting.",
        },
        {
          title: "Handover",
          desc: "Final joint walkthrough checklist, cleaning, and key handover so your family moves in with confidence.",
        },
      ],
      photoTitle: "On-Site Structural Discipline",
      photoDesc: "Daily supervisor checks from foundation columns through plastering and final handover.",
    },
    reviews: {
      kicker: "Homeowner Stories",
      title: "What our clients say",
      lead: "Building a family home is a once-in-a-lifetime milestone. Here is what homeowners across Jalandhar highlight about working with us.",
      shareCta: "Share your experience",
      googleLink: "Read more on Google",
      featuredKicker: "Review of the month",
      watchStory: "Watch video testimonial",
      basedOn: "Based on {n} sample reviews",
    },
    team: {
      kicker: "Our People",
      title: "Meet the people building your home",
      lead: "Architects, civil engineers, interior planners, and site supervisors who stay accountable to your family from day one.",
      careersTitle: "Want to join our team?",
      careersCopy: "We welcome dedicated site engineers, 3D designers, and interior craftsmen based in and around Jalandhar.",
      careersCta: "Connect for Careers",
      tapHint: "Hover or tap for bio",
    },
    why: {
      kicker: "Our Commitment",
      title: "Why Jalandhar families trust The Green Builders",
      items: [
        {
          title: "Transparent Pricing",
          desc: "Clear per-sq-ft packages starting at Rs 1,450 with itemised material lists and zero surprise billing.",
        },
        {
          title: "3D Design Before Construction",
          desc: "Preview your facade, rooms, and lighting in 3D before breaking ground to avoid costly site rework.",
        },
        {
          title: "Quality Materials",
          desc: "Trusted structural steel, branded cement, durable plumbing, and neat marble and woodwork finishes.",
        },
        {
          title: "On-Time Delivery",
          desc: "Planned stage schedules and regular site supervision keep your handover date predictable.",
        },
        {
          title: "Local Jalandhar Team",
          desc: "Based right at Janta Colony Market near Maqsudan — walk into our office anytime or visit our active nearby sites in person.",
        },
      ],
    },
    faq: {
      kicker: "Common Questions",
      title: "Clear answers before you start building",
      items: [
        {
          q: "What is included in the starting rate of Rs 1,450 per sq ft?",
          a: "Our starting turnkey construction rate covers RCC civil structure, brickwork, plastering, standard electrical and plumbing lines, flooring, doors, windows, and painting as per a written material specification shared before signing.",
        },
        {
          q: "How long does it take to construct a 2-storey home in Jalandhar?",
          a: "Depending on plot size and finish customizations, a standard Ground + First Floor house typically takes 8 to 11 months from foundation excavation to final handover.",
        },
        {
          q: "Do you help with map drawings and local municipal approvals?",
          a: "Yes. Our architectural planning team prepares submission-ready drawings and guides you through the local Jalandhar approval steps smoothly.",
        },
        {
          q: "Can we choose our own tiles, marble, paint, and sanitary brands?",
          a: "Absolutely. We provide clear brand allowances per package, and our interior team accompanies you to select marble, tiles, laminates, and fittings that fit your taste and budget.",
        },
        {
          q: "How are payments structured during construction?",
          a: "Payments are linked strictly to completed site milestones — such as plinth level, ground slab, first floor slab, brickwork, plastering, flooring, and final handover — never lump-sum upfront.",
        },
        {
          q: "Do you also take up home renovations and standalone interiors?",
          a: "Yes. Along with new home construction, we redesign and renovate existing houses in Jalandhar, including 3D facade makeovers, modular kitchens, flooring upgrades, and complete interiors.",
        },
      ],
    },
    contact: {
      kicker: "Start Your Home Journey",
      title: "Get a free site consultation & quote",
      lead: "Tell us about your plot or renovation idea. Submitting opens a pre-filled WhatsApp message directly to our team in Jalandhar.",
      callUs: "Call or WhatsApp",
      office: "Office Address",
      hoursLabel: "Office Hours",
      hoursVal: "Mon – Sat: 9:30 AM – 7:00 PM",
      emailLabel: "Email",
      form: {
        name: "Full Name",
        phone: "Phone / WhatsApp Number",
        plot: "Plot Size (sq ft or Marla)",
        service: "Service Needed",
        message: "Project Details / Locality",
        submit: "Send Enquiry on WhatsApp",
      },
    },
    footer: {
      tagline: "Aapke Sapno Ka Ghar, Hamari Zimmedari — Your Dream Home, Our Responsibility.",
      quickLinks: "Quick Links",
      services: "Services",
      contact: "Contact",
      startingNote: "Construction starting at Rs 1,450 / sq ft",
      builtFor: "Serving families across Jalandhar & Punjab.",
    },
  },

  hi: {
    nav: {
      services: "सेवाएँ",
      showcase: "3D मॉडल",
      projects: "प्रोजेक्ट्स",
      floorPlans: "नक्शे",
      estimator: "खर्च अनुमान",
      reviews: "समीक्षाएँ",
      team: "टीम",
      contact: "संपर्क",
    },
    hero: {
      cta: "मुफ्त कोटेशन लें",
      line1: "आपके सपनों का घर,",
      line2a: "हमारी",
      line2b: "ज़िम्मेदारी",
      morning: "सुबह",
      night: "रात",
      startingAt: "शुरुआत ₹1,450 / वर्ग फुट से",
      caption1: "प्लानिंग, 3D मॉडलिंग, इंटीरियर्स और सिविल कंस्ट्रक्शन,",
      caption2: "जालंधर में The Green Builders द्वारा विश्वसनीय निर्माण।",
      scroll: "नीचे देखें",
    },
    services: {
      kicker: "संपूर्ण घर निर्माण · जालंधर",
      title: "पहले नक्शे से गृह-प्रवेश तक, सब कुछ एक ही छत के नीचे",
      lead: "हर स्ट्रक्चरल डिटेल, वास्तु-अनुकूल नक्शा, 3D एलिवेशन और इंटीरियर फिनिश हमारी स्थानीय टीम द्वारा पारदर्शिता से किया जाता है।",
      items: [
        { title: "प्लानिंग", desc: "आपके प्लॉट के अनुसार वास्तु-अनुकूल 2D नक्शे, स्ट्रक्चरल ड्राइंग और म्युनिसिपल अप्रूवल लेआउट।" },
        { title: "3D मॉडलिंग", desc: "निर्माण शुरू होने से पहले ही रियलिस्टिक 3D एलिवेशन और वॉकथ्रू में अपने घर को देखें।" },
        { title: "इंटीरियर्स", desc: "मॉड्यूलर किचन, मार्बल व टाइल फ्लोरिंग, फॉल्स सीलिंग, अलमारी और आधुनिक लाइटिंग।" },
        { title: "सिविल स्ट्रक्चर", desc: "मजबूत RCC ढाँचा, प्रमाणित सरिया व सीमेंट, वाटरप्रूफिंग और रोज़ाना साइट सुपरविज़न।" },
        { title: "होम कंस्ट्रक्शन", desc: "स्पष्ट प्रति वर्ग फुट दर, चरण-बद्ध भुगतान और समय पर डिलीवरी के साथ संपूर्ण निर्माण।" },
      ],
      offerMeta: "विशेष ऑफर · संपूर्ण निर्माण",
      offerTitle: "शुरुआत ₹1,450 / वर्ग फुट से",
      offerCopy: "प्लानिंग सलाह, स्पष्ट मटेरियल सूची और जालंधर में साइट इंजीनियरिंग सुपरविज़न सहित।",
      offerCta: "WhatsApp पर जानकारी लें",
    },
    stats: {
      years: "वर्षों का अनुभव",
      projects: "पूर्ण प्रोजेक्ट्स",
      focus: "ग्राहक संतुष्टि",
      design: "3D डिज़ाइन शामिल",
    },
    showcase: {
      kicker: "सैंपल 3D वॉकथ्रू · इंटरैक्टिव प्रीव्यू",
      title: "अपने भावी घर को 3D में चारों ओर से देखें",
      lead: "पहली ईंट रखने से पहले ही बाहरी एलिवेशन और अंदरूनी कमरों की बनावट हर कोण से परखें।",
      tabHouse: "सैंपल हाउस मॉडल",
      tabInterior: "सैंपल इंटीरियर मॉडल",
      sampleLabel: "सैंपल 3D वॉकथ्रू",
      reset: "रीसेट व्यू",
      fullscreen: "फुलस्क्रीन",
      arBtn: "AR में देखें",
      hint: "घुमाने के लिए खींचें, ज़ूम के लिए स्क्रॉल करें",
      fallbackTitle: "3D प्रीव्यू उपलब्ध नहीं है",
      fallbackCopy: "आपका ब्राउज़र WebGL या 3D मॉडल लोड नहीं कर सका। लाइव 3D वॉकथ्रू के लिए WhatsApp पर संपर्क करें।",
      fallbackCta: "3D वॉकथ्रू बुक करें",
    },
    projects: {
      kicker: "चुनिंदा कार्य · जालंधर",
      title: "हमारे बनाए घर, एलिवेशन और इंटीरियर्स",
      lead: "पूर्ण आवास, अपार्टमेंट, इंटीरियर फिनिशिंग और चालू साइट्स देखें। बड़ी तस्वीर के लिए क्लिक करें।",
      filters: { all: "सभी", houses: "घर", apartments: "अपार्टमेंट", interiors: "इंटीरियर्स", construction: "निर्माणाधीन" },
      baKicker: "साइट रूपांतरण",
      baTitle: "RCC कॉलम फाउंडेशन से तैयार एलिवेशन तक",
      baHint: "तुलना करने के लिए हैंडल को दाएँ-बाएँ खींचें",
      baBefore: "निर्माणाधीन",
      baAfter: "तैयार एलिवेशन",
    },
    plans: {
      kicker: "स्पेस प्लानिंग · 3D फ्लोर प्लान",
      title: "सैंपल फ्लोर प्लान को ज़ूम करके देखें",
      lead: "ग्राउंड और फर्स्ट फ्लोर के नक्शों में रोशनी, वेंटिलेशन और कमरों की व्यवस्था को करीब से देखें।",
      ground: "ग्राउंड फ्लोर",
      groundTop: "ग्राउंड फ्लोर (टॉप व्यू)",
      first: "फर्स्ट फ्लोर",
      apartment: "आधुनिक 1BHK लेआउट",
      reset: "रीसेट",
      panHint: "ज़ूम बटन का उपयोग करें और नक्शा खींचकर हर कमरे की माप देखें।",
      extraViews: "अन्य सैंपल नक्शे",
      cta: "कस्टम नक्शा बनवाएँ",
    },
    estimator: {
      kicker: "पारदर्शी बजट",
      title: "अपने घर निर्माण का अनुमानित खर्च जानें",
      lead: "प्लॉट साइज, मंज़िलें और फिनिश लेवल चुनें और तुरंत अनुमानित बजट व चरण-बद्ध विभाजन देखें।",
      plotArea: "प्रति मंज़िल प्लॉट / बिल्ट-अप क्षेत्र",
      floors: "मंज़िलों की संख्या",
      finish: "फिनिश स्तर",
      interiors: "इंटीरियर्स पैकेज शामिल करें",
      design3d: "3D एलिवेशन व वॉकथ्रू शामिल करें",
      estimatedRange: "अनुमानित निर्माण बजट",
      breakdownTitle: "अनुमानित खर्च विभाजन",
      disclaimer: "यह सांकेतिक अनुमान है; अंतिम कोटेशन साइट विज़िट के बाद दिया जाएगा।",
      whatsappCta: "यह अनुमान WhatsApp पर भेजें",
      levels: {
        standard: "स्टैंडर्ड",
        standardNote: "मजबूत सिविल और टिकाऊ फिनिश",
        premium: "प्रीमियम",
        premiumNote: "उन्नत मार्बल, टाइल्स और ब्रांडेड फिटिंग",
        luxury: "लग्ज़री",
        luxuryNote: "डिज़ाइनर एलिवेशन और प्रीमियम वुडवर्क",
      },
      split: {
        civil: "सिविल स्ट्रक्चर व फाउंडेशन",
        finishing: "फ्लोरिंग, प्लास्टर व पेंट",
        mep: "इलेक्ट्रिकल व प्लंबिंग",
        supervision: "प्लानिंग, दरवाज़े व सुपरविज़न",
        interiors: "इंटीरियर्स पैकेज",
        design3d: "3D एलिवेशन व वॉकथ्रू",
      },
    },
    process: {
      kicker: "हमारी कार्यप्रणाली",
      title: "प्लॉट से चाबी सौंपने तक 6 स्पष्ट चरण",
      lead: "हर चरण में स्पष्ट माइलस्टोन, WhatsApp पर साइट अपडेट और पारदर्शी स्वीकृति।",
      steps: [
        { title: "परामर्श (Consultation)", desc: "जालंधर में आपके प्लॉट का निरीक्षण और परिवार की ज़रूरतों व बजट की समझ।" },
        { title: "प्लानिंग और 3D डिज़ाइन", desc: "व्यावहारिक फ्लोर प्लान और रियलिस्टिक 3D एलिवेशन ताकि हर बदलाव पहले तय हो सके।" },
        { title: "अप्रूवल और एस्टीमेट", desc: "सीमेंट, सरिया व फिनिशिंग ब्रांड्स की लिखित सूची और चरण-बद्ध भुगतान योजना।" },
        { title: "फाउंडेशन और स्ट्रक्चर", desc: "खुदाई, एंटी-टर्माइट, RCC कॉलम, बीम और चुनाई की रोज़ाना इंजीनियर निगरानी।" },
        { title: "फिनिशिंग और इंटीरियर्स", desc: "बिजली-प्लंबिंग, मार्बल-टाइल, डिज़ाइनर दरवाज़े, किचन और पेंटिंग।" },
        { title: "हैंडओवर", desc: "संयुक्त गुणवत्ता जांच के बाद समय पर आपके नए घर की चाबी सौंपना।" },
      ],
      photoTitle: "साइट पर अनुशासित निर्माण",
      photoDesc: "फाउंडेशन से अंतिम फिनिशिंग तक रोज़ाना सुपरवाइज़र निरीक्षण।",
    },
    reviews: {
      kicker: "ग्राहकों के अनुभव",
      title: "हमारे क्लाइंट्स क्या कहते हैं",
      lead: "जालंधर के परिवार हमारे पारदर्शी काम और समय पर डिलीवरी के बारे में क्या कहते हैं।",
      shareCta: "अपना अनुभव साझा करें",
      googleLink: "Google पर और समीक्षाएँ देखें",
      featuredKicker: "महीने की प्रमुख समीक्षा",
      watchStory: "वीडियो समीक्षा देखें",
      basedOn: "{n} सैंपल समीक्षाओं पर आधारित",
    },
    team: {
      kicker: "हमारी टीम",
      title: "आपके घर का निर्माण करने वाले विशेषज्ञ",
      lead: "आर्किटेक्ट, सिविल इंजीनियर, इंटीरियर डिज़ाइनर और साइट सुपरवाइज़र जो पहले दिन से साथ रहते हैं।",
      careersTitle: "क्या आप हमारी टीम से जुड़ना चाहते हैं?",
      careersCopy: "जालंधर में अनुभवी साइट इंजीनियर, 3D डिज़ाइनर और इंटीरियर कारीगरों का स्वागत है।",
      careersCta: "करियर के लिए संपर्क करें",
      tapHint: "विवरण के लिए टैप या होवर करें",
    },
    why: {
      kicker: "हमारा वादा",
      title: "जालंधर के परिवार The Green Builders पर भरोसा क्यों करते हैं",
      items: [
        { title: "पारदर्शी कीमत", desc: "₹1,450/वर्ग फुट से शुरू स्पष्ट पैकेज, कोई छुपा हुआ शुल्क नहीं।" },
        { title: "निर्माण से पहले 3D डिज़ाइन", desc: "काम शुरू होने से पहले 3D में घर देखकर हर निर्णय पक्का करें।" },
        { title: "गुणवत्तापूर्ण सामग्री", desc: "भरोसेमंद सरिया, ब्रांडेड सीमेंट और टिकाऊ फिनिशिंग मटेरियल।" },
        { title: "समय पर डिलीवरी", desc: "चरण-बद्ध शेड्यूल और नियमित निगरानी से समय पर हैंडओवर।" },
        { title: "जालंधर की स्थानीय टीम", desc: "मकसूदां के पास जनता कॉलोनी मार्केट में हमारा कार्यालय — कभी भी आकर मिलें।" },
      ],
    },
    faq: {
      kicker: "सामान्य प्रश्न",
      title: "निर्माण शुरू करने से पहले स्पष्ट उत्तर",
      items: [
        { q: "₹1,450 प्रति वर्ग फुट की शुरुआती दर में क्या शामिल है?", a: "इसमें RCC स्ट्रक्चर, चुनाई, प्लास्टर, स्टैंडर्ड इलेक्ट्रिकल-प्लंबिंग, फ्लोरिंग, दरवाज़े-खिड़कियाँ और पेंटिंग लिखित स्पेसिफिकेशन के अनुसार शामिल हैं।" },
        { q: "दो मंज़िला घर बनने में कितना समय लगता है?", a: "प्लॉट साइज और कस्टमाइज़ेशन के अनुसार ग्राउंड + फर्स्ट फ्लोर घर सामान्यतः 8 से 11 महीने में तैयार हो जाता है।" },
        { q: "क्या आप नक्शा और म्युनिसिपल अप्रूवल में मदद करते हैं?", a: "जी हाँ, हमारी टीम सबमिशन ड्राइंग तैयार करती है और जालंधर में अप्रूवल प्रक्रिया में मार्गदर्शन देती है।" },
        { q: "क्या हम अपनी पसंद के मार्बल, टाइल और फिटिंग चुन सकते हैं?", a: "बिल्कुल। हर पैकेज में स्पष्ट ब्रांड विकल्प होते हैं और हमारी टीम चयन में आपकी मदद करती है।" },
        { q: "भुगतान के चरण कैसे होते हैं?", a: "भुगतान केवल काम के चरण पूरे होने पर (प्लिंथ, लेंटर, चुनाई, प्लास्टर, फ्लोरिंग और हैंडओवर) लिया जाता है।" },
        { q: "क्या आप पुराने घर का रिनोवेशन और इंटीरियर भी करते हैं?", a: "जी हाँ, हम नए निर्माण के साथ रिनोवेशन, 3D एलिवेशन बदलाव और संपूर्ण इंटीरियर कार्य भी करते हैं।" },
      ],
    },
    contact: {
      kicker: "अपने घर की शुरुआत करें",
      title: "मुफ्त साइट विज़िट और कोटेशन प्राप्त करें",
      lead: "अपने प्लॉट या रिनोवेशन की जानकारी भरें। सबमिट करने पर सीधे हमारी टीम को WhatsApp संदेश खुल जाएगा।",
      callUs: "कॉल या WhatsApp",
      office: "कार्यालय का पता",
      hoursLabel: "समय",
      hoursVal: "सोम – शनि: सुबह 9:30 – शाम 7:00",
      emailLabel: "ईमेल",
      form: {
        name: "पूरा नाम",
        phone: "फोन / WhatsApp नंबर",
        plot: "प्लॉट साइज (वर्ग फुट या मरला)",
        service: "आवश्यक सेवा",
        message: "प्रोजेक्ट विवरण / इलाका",
        submit: "WhatsApp पर संदेश भेजें",
      },
    },
    footer: {
      tagline: "आपके सपनों का घर, हमारी ज़िम्मेदारी।",
      quickLinks: "त्वरित लिंक",
      services: "सेवाएँ",
      contact: "संपर्क",
      startingNote: "निर्माण शुरुआत ₹1,450 / वर्ग फुट से",
      builtFor: "जालंधर और पंजाब के परिवारों की सेवा में।",
    },
  },

  pa: {
    nav: {
      services: "ਸੇਵਾਵਾਂ",
      showcase: "3D ਮਾਡਲ",
      projects: "ਪ੍ਰੋਜੈਕਟ",
      floorPlans: "ਨਕਸ਼ੇ",
      estimator: "ਖਰਚ ਅੰਦਾਜ਼ਾ",
      reviews: "ਰੀਵਿਊ",
      team: "ਟੀਮ",
      contact: "ਸੰਪਰਕ",
    },
    hero: {
      cta: "ਮੁਫ਼ਤ ਕੋਟੇਸ਼ਨ ਲਓ",
      line1: "ਤੁਹਾਡੇ ਸੁਪਨਿਆਂ ਦਾ ਘਰ,",
      line2a: "ਸਾਡੀ",
      line2b: "ਜ਼ਿੰਮੇਵਾਰੀ",
      morning: "ਸਵੇਰ",
      night: "ਰਾਤ",
      startingAt: "ਸ਼ੁਰੂਆਤ ₹1,450 / ਵਰਗ ਫੁੱਟ ਤੋਂ",
      caption1: "ਪਲਾਨਿੰਗ, 3D ਮਾਡਲਿੰਗ, ਇੰਟੀਰੀਅਰਜ਼ ਅਤੇ ਸਿਵਲ ਕੰਸਟਰੱਕਸ਼ਨ,",
      caption2: "ਜਲੰਧਰ ਵਿੱਚ The Green Builders ਵੱਲੋਂ ਭਰੋਸੇਯੋਗ ਨਿਰਮਾਣ।",
      scroll: "ਹੇਠਾਂ ਵੇਖੋ",
    },
    services: {
      kicker: "ਮੁਕੰਮਲ ਘਰ ਨਿਰਮਾਣ · ਜਲੰਧਰ",
      title: "ਪਹਿਲੇ ਨਕਸ਼ੇ ਤੋਂ ਘਰ ਦੀਆਂ ਚਾਬੀਆਂ ਤੱਕ, ਸਭ ਇੱਕੋ ਛੱਤ ਹੇਠ",
      lead: "ਹਰ ਸਟ੍ਰਕਚਰਲ ਡਿਟੇਲ, ਨਕਸ਼ਾ, 3D ਐਲੀਵੇਸ਼ਨ ਅਤੇ ਇੰਟੀਰੀਅਰ ਫਿਨਿਸ਼ ਸਾਡੀ ਜਲੰਧਰ ਟੀਮ ਵੱਲੋਂ ਪੂਰੀ ਇਮਾਨਦਾਰੀ ਨਾਲ ਕੀਤਾ ਜਾਂਦਾ ਹੈ।",
      items: [
        { title: "ਪਲਾਨਿੰਗ", desc: "ਤੁਹਾਡੇ ਪਲਾਟ ਮੁਤਾਬਕ 2D ਫਲੋਰ ਪਲਾਨ, ਸਟ੍ਰਕਚਰਲ ਡਰਾਇੰਗ ਅਤੇ ਮਿਉਂਸਪਲ ਮਨਜ਼ੂਰੀ ਨਕਸ਼ੇ।" },
        { title: "3D ਮਾਡਲਿੰਗ", desc: "ਉਸਾਰੀ ਸ਼ੁਰੂ ਕਰਨ ਤੋਂ ਪਹਿਲਾਂ 3D ਐਲੀਵੇਸ਼ਨ ਅਤੇ ਵਾਕਥਰੂ ਵਿੱਚ ਆਪਣਾ ਘਰ ਵੇਖੋ।" },
        { title: "ਇੰਟੀਰੀਅਰਜ਼", desc: "ਮਾਡਿਊਲਰ ਕਿਚਨ, ਮਾਰਬਲ ਤੇ ਟਾਈਲ ਫਲੋਰਿੰਗ, ਫਾਲਸ ਸੀਲਿੰਗ, ਅਲਮਾਰੀਆਂ ਅਤੇ ਲਾਈਟਿੰਗ।" },
        { title: "ਸਿਵਲ ਸਟ੍ਰਕਚਰ", desc: "ਮਜ਼ਬੂਤ RCC ਢਾਂਚਾ, ਮਿਆਰੀ ਸਰੀਆ ਤੇ ਸੀਮੈਂਟ, ਵਾਟਰਪ੍ਰੂਫਿੰਗ ਅਤੇ ਰੋਜ਼ਾਨਾ ਨਿਗਰਾਨੀ।" },
        { title: "ਹੋਮ ਕੰਸਟਰੱਕਸ਼ਨ", desc: "ਸਾਫ਼ ਪ੍ਰਤੀ ਵਰਗ ਫੁੱਟ ਰੇਟ, ਪੜਾਅ-ਵਾਰ ਕੰਮ ਅਤੇ ਸਮੇਂ ਸਿਰ ਹੈਂਡਓਵਰ।" },
      ],
      offerMeta: "ਮੌਜੂਦਾ ਆਫ਼ਰ · ਮੁਕੰਮਲ ਉਸਾਰੀ",
      offerTitle: "ਸ਼ੁਰੂਆਤ ₹1,450 / ਵਰਗ ਫੁੱਟ ਤੋਂ",
      offerCopy: "ਪਲਾਨਿੰਗ ਸਲਾਹ, ਸਾਫ਼ ਮਟੀਰੀਅਲ ਸੂਚੀ ਅਤੇ ਜਲੰਧਰ ਵਿੱਚ ਸਾਈਟ ਸੁਪਰਵਿਜ਼ਨ ਸਮੇਤ।",
      offerCta: "WhatsApp 'ਤੇ ਪੁੱਛਗਿੱਛ ਕਰੋ",
    },
    stats: {
      years: "ਸਾਲਾਂ ਦਾ ਤਜਰਬਾ",
      projects: "ਮੁਕੰਮਲ ਪ੍ਰੋਜੈਕਟ",
      focus: "ਗ੍ਰਾਹਕ ਸੰਤੁਸ਼ਟੀ",
      design: "3D ਡਿਜ਼ਾਈਨ ਸ਼ਾਮਲ",
    },
    showcase: {
      kicker: "ਸੈਂਪਲ 3D ਵਾਕਥਰੂ · ਇੰਟਰਐਕਟਿਵ ਝਲਕ",
      title: "ਆਪਣੇ ਭਵਿੱਖ ਦੇ ਘਰ ਨੂੰ 3D ਵਿੱਚ ਘੁੰਮਾ ਕੇ ਵੇਖੋ",
      lead: "ਉਸਾਰੀ ਸ਼ੁਰੂ ਹੋਣ ਤੋਂ ਪਹਿਲਾਂ ਬਾਹਰੀ ਐਲੀਵੇਸ਼ਨ ਅਤੇ ਕਮਰਿਆਂ ਦੀ ਬਣਤਰ ਹਰ ਪਾਸਿਓਂ ਵੇਖੋ।",
      tabHouse: "ਸੈਂਪਲ ਹਾਊਸ ਮਾਡਲ",
      tabInterior: "ਸੈਂਪਲ ਇੰਟੀਰੀਅਰ ਮਾਡਲ",
      sampleLabel: "ਸੈਂਪਲ 3D ਵਾਕਥਰੂ",
      reset: "ਰੀਸੈੱਟ ਵਿਊ",
      fullscreen: "ਫੁੱਲਸਕ੍ਰੀਨ",
      arBtn: "AR ਵਿੱਚ ਵੇਖੋ",
      hint: "ਘੁੰਮਾਉਣ ਲਈ ਡਰੈਗ ਕਰੋ, ਜ਼ੂਮ ਲਈ ਸਕ੍ਰੋਲ ਕਰੋ",
      fallbackTitle: "3D ਪ੍ਰੀਵਿਊ ਉਪਲਬਧ ਨਹੀਂ ਹੈ",
      fallbackCopy: "ਤੁਹਾਡਾ ਬ੍ਰਾਊਜ਼ਰ WebGL ਜਾਂ 3D ਮਾਡਲ ਲੋਡ ਨਹੀਂ ਕਰ ਸਕਿਆ। ਲਾਈਵ 3D ਵਾਕਥਰੂ ਲਈ WhatsApp 'ਤੇ ਸੰਪਰਕ ਕਰੋ।",
      fallbackCta: "3D ਵਾਕਥਰੂ ਬੁੱਕ ਕਰੋ",
    },
    projects: {
      kicker: "ਚੋਣਵੇਂ ਪ੍ਰੋਜੈਕਟ · ਜਲੰਧਰ",
      title: "ਸਾਡੇ ਬਣਾਏ ਘਰ, ਐਲੀਵੇਸ਼ਨ ਅਤੇ ਇੰਟੀਰੀਅਰਜ਼",
      lead: "ਮੁਕੰਮਲ ਕੋਠੀਆਂ, ਅਪਾਰਟਮੈਂਟ, ਇੰਟੀਰੀਅਰ ਫਿਨਿਸ਼ ਅਤੇ ਚੱਲ ਰਹੀਆਂ ਸਾਈਟਾਂ ਵੇਖੋ।",
      filters: { all: "ਸਾਰੇ", houses: "ਘਰ", apartments: "ਅਪਾਰਟਮੈਂਟ", interiors: "ਇੰਟੀਰੀਅਰਜ਼", construction: "ਉਸਾਰੀ ਅਧੀਨ" },
      baKicker: "ਸਾਈਟ ਬਦਲਾਅ",
      baTitle: "RCC ਕਾਲਮ ਨੀਂਹ ਤੋਂ ਤਿਆਰ ਐਲੀਵੇਸ਼ਨ ਤੱਕ",
      baHint: "ਤੁਲਨਾ ਕਰਨ ਲਈ ਹੈਂਡਲ ਨੂੰ ਖੱਬੇ-ਸੱਜੇ ਖਿੱਚੋ",
      baBefore: "ਉਸਾਰੀ ਅਧੀਨ",
      baAfter: "ਤਿਆਰ ਐਲੀਵੇਸ਼ਨ",
    },
    plans: {
      kicker: "ਸਪੇਸ ਪਲਾਨਿੰਗ · 3D ਫਲੋਰ ਪਲਾਨ",
      title: "ਸੈਂਪਲ ਫਲੋਰ ਪਲਾਨ ਨੂੰ ਜ਼ੂਮ ਕਰਕੇ ਵੇਖੋ",
      lead: "ਗ੍ਰਾਊਂਡ ਅਤੇ ਫਸਟ ਫਲੋਰ ਦੇ ਨਕਸ਼ਿਆਂ ਵਿੱਚ ਰੌਸ਼ਨੀ, ਹਵਾਦਾਰੀ ਅਤੇ ਕਮਰਿਆਂ ਦੀ ਵੰਡ ਵੇਖੋ।",
      ground: "ਗ੍ਰਾਊਂਡ ਫਲੋਰ",
      groundTop: "ਗ੍ਰਾਊਂਡ ਫਲੋਰ (ਟਾਪ ਵਿਊ)",
      first: "ਫਸਟ ਫਲੋਰ",
      apartment: "ਆਧੁਨਿਕ 1BHK ਲੇਆਉਟ",
      reset: "ਰੀਸੈੱਟ",
      panHint: "ਜ਼ੂਮ ਬਟਨ ਵਰਤੋ ਅਤੇ ਨਕਸ਼ਾ ਖਿੱਚ ਕੇ ਹਰ ਕਮਰਾ ਵੇਖੋ।",
      extraViews: "ਹੋਰ ਸੈਂਪਲ ਨਕਸ਼ੇ",
      cta: "ਕਸਟਮ ਨਕਸ਼ਾ ਬਣਵਾਓ",
    },
    estimator: {
      kicker: "ਪਾਰਦਰਸ਼ੀ ਬਜਟ",
      title: "ਆਪਣੇ ਘਰ ਦੀ ਉਸਾਰੀ ਦਾ ਅੰਦਾਜ਼ਨ ਖਰਚ ਜਾਣੋ",
      lead: "ਪਲਾਟ ਦਾ ਸਾਈਜ਼, ਮੰਜ਼ਿਲਾਂ ਅਤੇ ਫਿਨਿਸ਼ ਪੈਕੇਜ ਚੁਣ ਕੇ ਤੁਰੰਤ ਅੰਦਾਜ਼ਾ ਵੇਖੋ।",
      plotArea: "ਪ੍ਰਤੀ ਮੰਜ਼ਿਲ ਪਲਾਟ / ਬਿਲਟ-ਅੱਪ ਖੇਤਰ",
      floors: "ਮੰਜ਼ਿਲਾਂ ਦੀ ਗਿਣਤੀ",
      finish: "ਫਿਨਿਸ਼ ਪੱਧਰ",
      interiors: "ਇੰਟੀਰੀਅਰਜ਼ ਪੈਕੇਜ ਸ਼ਾਮਲ ਕਰੋ",
      design3d: "3D ਐਲੀਵੇਸ਼ਨ ਤੇ ਵਾਕਥਰੂ ਸ਼ਾਮਲ ਕਰੋ",
      estimatedRange: "ਅੰਦਾਜ਼ਨ ਉਸਾਰੀ ਖਰਚ",
      breakdownTitle: "ਅੰਦਾਜ਼ਨ ਖਰਚ ਵੰਡ",
      disclaimer: "ਇਹ ਅੰਦਾਜ਼ਨ ਰਕਮ ਹੈ; ਅੰਤਿਮ ਕੋਟੇਸ਼ਨ ਸਾਈਟ ਵਿਜ਼ਿਟ ਤੋਂ ਬਾਅਦ ਦਿੱਤਾ ਜਾਵੇਗਾ।",
      whatsappCta: "ਇਹ ਅੰਦਾਜ਼ਾ WhatsApp 'ਤੇ ਭੇਜੋ",
      levels: {
        standard: "ਸਟੈਂਡਰਡ",
        standardNote: "ਮਜ਼ਬੂਤ ਸਿਵਲ ਅਤੇ ਟਿਕਾਊ ਫਿਨਿਸ਼",
        premium: "ਪ੍ਰੀਮੀਅਮ",
        premiumNote: "ਵਧੀਆ ਮਾਰਬਲ, ਟਾਈਲਾਂ ਅਤੇ ਬ੍ਰਾਂਡਿਡ ਫਿਟਿੰਗ",
        luxury: "ਲਗਜ਼ਰੀ",
        luxuryNote: "ਡਿਜ਼ਾਈਨਰ ਐਲੀਵੇਸ਼ਨ ਅਤੇ ਪ੍ਰੀਮੀਅਮ ਵੁੱਡਵਰਕ",
      },
      split: {
        civil: "ਸਿਵਲ ਸਟ੍ਰਕਚਰ ਅਤੇ ਨੀਂਹ",
        finishing: "ਫਲੋਰਿੰਗ, ਪਲਸਤਰ ਅਤੇ ਪੇਂਟ",
        mep: "ਬਿਜਲੀ ਅਤੇ ਪਲੰਬਿੰਗ",
        supervision: "ਪਲਾਨਿੰਗ, ਦਰਵਾਜ਼ੇ ਅਤੇ ਸੁਪਰਵਿਜ਼ਨ",
        interiors: "ਇੰਟੀਰੀਅਰਜ਼ ਪੈਕੇਜ",
        design3d: "3D ਐਲੀਵੇਸ਼ਨ ਤੇ ਵਾਕਥਰੂ",
      },
    },
    process: {
      kicker: "ਸਾਡਾ ਤਰੀਕਾ",
      title: "ਪਲਾਟ ਤੋਂ ਚਾਬੀਆਂ ਸੌਂਪਣ ਤੱਕ 6 ਸਪਸ਼ਟ ਪੜਾਅ",
      lead: "ਹਰ ਪੜਾਅ ਵਿੱਚ ਸਾਫ਼ ਸਮਾਂ-ਸਾਰਣੀ, WhatsApp 'ਤੇ ਸਾਈਟ ਅੱਪਡੇਟ ਅਤੇ ਪੂਰੀ ਪਾਰਦਰਸ਼ਤਾ।",
      steps: [
        { title: "ਸਲਾਹ-ਮਸ਼ਵਰਾ", desc: "ਜਲੰਧਰ ਵਿੱਚ ਤੁਹਾਡੇ ਪਲਾਟ ਦੀ ਜਾਂਚ ਅਤੇ ਪਰਿਵਾਰ ਦੀਆਂ ਲੋੜਾਂ ਤੇ ਬਜਟ ਦੀ ਸਮਝ।" },
        { title: "ਪਲਾਨਿੰਗ ਅਤੇ 3D ਡਿਜ਼ਾਈਨ", desc: "ਵਧੀਆ ਫਲੋਰ ਪਲਾਨ ਅਤੇ 3D ਐਲੀਵੇਸ਼ਨ ਤਾਂ ਜੋ ਹਰ ਬਦਲਾਅ ਪਹਿਲਾਂ ਤੈਅ ਹੋਵੇ।" },
        { title: "ਮਨਜ਼ੂਰੀ ਅਤੇ ਐਸਟੀਮੇਟ", desc: "ਸੀਮੈਂਟ, ਸਰੀਆ ਅਤੇ ਫਿਨਿਸ਼ਿੰਗ ਬ੍ਰਾਂਡਾਂ ਦੀ ਲਿਖਤੀ ਸੂਚੀ ਅਤੇ ਪੜਾਅ-ਵਾਰ ਭੁਗਤਾਨ।" },
        { title: "ਨੀਂਹ ਅਤੇ ਸਟ੍ਰਕਚਰ", desc: "ਖੁਦਾਈ, ਐਂਟੀ-ਟਰਮਾਈਟ, RCC ਕਾਲਮ, ਬੀਮ ਅਤੇ ਚਿਣਾਈ ਦੀ ਰੋਜ਼ਾਨਾ ਨਿਗਰਾਨੀ।" },
        { title: "ਫਿਨਿਸ਼ਿੰਗ ਅਤੇ ਇੰਟੀਰੀਅਰਜ਼", desc: "ਬਿਜਲੀ-ਪਲੰਬਿੰਗ, ਮਾਰਬਲ-ਟਾਈਲ, ਦਰਵਾਜ਼ੇ, ਮਾਡਿਊਲਰ ਕਿਚਨ ਅਤੇ ਪੇਂਟ।" },
        { title: "ਹੈਂਡਓਵਰ", desc: "ਅੰਤਿਮ ਗੁਣਵੱਤਾ ਜਾਂਚ ਤੋਂ ਬਾਅਦ ਸਮੇਂ ਸਿਰ ਤੁਹਾਡੇ ਘਰ ਦੀਆਂ ਚਾਬੀਆਂ ਸੌਂਪਣਾ।" },
      ],
      photoTitle: "ਸਾਈਟ 'ਤੇ ਮਜ਼ਬੂਤ ਨਿਗਰਾਨੀ",
      photoDesc: "ਨੀਂਹ ਤੋਂ ਅੰਤਿਮ ਫਿਨਿਸ਼ਿੰਗ ਤੱਕ ਰੋਜ਼ਾਨਾ ਸੁਪਰਵਾਈਜ਼ਰ ਜਾਂਚ।",
    },
    reviews: {
      kicker: "ਪਰਿਵਾਰਾਂ ਦੇ ਤਜਰਬੇ",
      title: "ਸਾਡੇ ਗ੍ਰਾਹਕ ਕੀ ਕਹਿੰਦੇ ਹਨ",
      lead: "ਜਲੰਧਰ ਦੇ ਪਰਿਵਾਰ ਸਾਡੇ ਕੰਮ, ਸਾਫ਼ ਰੇਟ ਅਤੇ ਸਮੇਂ ਸਿਰ ਡਿਲੀਵਰੀ ਬਾਰੇ ਕੀ ਕਹਿੰਦੇ ਹਨ।",
      shareCta: "ਆਪਣਾ ਤਜਰਬਾ ਸਾਂਝਾ ਕਰੋ",
      googleLink: "Google 'ਤੇ ਹੋਰ ਰੀਵਿਊ ਵੇਖੋ",
      featuredKicker: "ਮਹੀਨੇ ਦਾ ਖਾਸ ਰੀਵਿਊ",
      watchStory: "ਵੀਡੀਓ ਰੀਵਿਊ ਵੇਖੋ",
      basedOn: "{n} ਸੈਂਪਲ ਰੀਵਿਊਜ਼ ਦੇ ਆਧਾਰ 'ਤੇ",
    },
    team: {
      kicker: "ਸਾਡੀ ਟੀਮ",
      title: "ਤੁਹਾਡਾ ਘਰ ਬਣਾਉਣ ਵਾਲੇ ਮਾਹਿਰ",
      lead: "ਆਰਕੀਟੈਕਟ, ਸਿਵਲ ਇੰਜੀਨੀਅਰ, ਇੰਟੀਰੀਅਰ ਡਿਜ਼ਾਈਨਰ ਅਤੇ ਸਾਈਟ ਸੁਪਰਵਾਈਜ਼ਰ ਜੋ ਪਹਿਲੇ ਦਿਨ ਤੋਂ ਨਾਲ ਖੜ੍ਹਦੇ ਹਨ।",
      careersTitle: "ਕੀ ਤੁਸੀਂ ਸਾਡੀ ਟੀਮ ਨਾਲ ਜੁੜਨਾ ਚਾਹੁੰਦੇ ਹੋ?",
      careersCopy: "ਜਲੰਧਰ ਵਿੱਚ ਤਜਰਬੇਕਾਰ ਸਾਈਟ ਇੰਜੀਨੀਅਰਾਂ, 3D ਡਿਜ਼ਾਈਨਰਾਂ ਅਤੇ ਕਾਰੀਗਰਾਂ ਦਾ ਸਵਾਗਤ ਹੈ।",
      careersCta: "ਕਰੀਅਰ ਲਈ ਸੰਪਰਕ ਕਰੋ",
      tapHint: "ਜਾਣਕਾਰੀ ਲਈ ਟੈਪ ਜਾਂ ਹੋਵਰ ਕਰੋ",
    },
    why: {
      kicker: "ਸਾਡਾ ਵਾਅਦਾ",
      title: "ਜਲੰਧਰ ਦੇ ਪਰਿਵਾਰ The Green Builders 'ਤੇ ਭਰੋਸਾ ਕਿਉਂ ਕਰਦੇ ਹਨ",
      items: [
        { title: "ਸਾਫ਼ ਅਤੇ ਪਾਰਦਰਸ਼ੀ ਰੇਟ", desc: "₹1,450/ਵਰਗ ਫੁੱਟ ਤੋਂ ਸ਼ੁਰੂ ਸਪਸ਼ਟ ਪੈਕੇਜ, ਕੋਈ ਲੁਕਿਆ ਖਰਚ ਨਹੀਂ।" },
        { title: "ਉਸਾਰੀ ਤੋਂ ਪਹਿਲਾਂ 3D ਡਿਜ਼ਾਈਨ", desc: "ਕੰਮ ਸ਼ੁਰੂ ਕਰਨ ਤੋਂ ਪਹਿਲਾਂ 3D ਵਿੱਚ ਘਰ ਵੇਖ ਕੇ ਹਰ ਫੈਸਲਾ ਪੱਕਾ ਕਰੋ।" },
        { title: "ਵਧੀਆ ਮਟੀਰੀਅਲ", desc: "ਭਰੋਸੇਮੰਦ ਸਰੀਆ, ਬ੍ਰਾਂਡਿਡ ਸੀਮੈਂਟ ਅਤੇ ਟਿਕਾਊ ਮਾਰਬਲ ਤੇ ਲੱਕੜ ਦਾ ਕੰਮ।" },
        { title: "ਸਮੇਂ ਸਿਰ ਡਿਲੀਵਰੀ", desc: "ਯੋਜਨਾਬੱਧ ਸਮਾਂ-ਸਾਰਣੀ ਅਤੇ ਰੋਜ਼ਾਨਾ ਸਾਈਟ ਨਿਗਰਾਨੀ।" },
        { title: "ਜਲੰਧਰ ਦੀ ਆਪਣੀ ਟੀਮ", desc: "ਮਕਸੂਦਾਂ ਨੇੜੇ ਜਨਤਾ ਕਾਲੋਨੀ ਮਾਰਕੀਟ ਵਿੱਚ ਦਫ਼ਤਰ — ਕਿਸੇ ਵੀ ਸਮੇਂ ਆ ਕੇ ਮਿਲੋ।" },
      ],
    },
    faq: {
      kicker: "ਆਮ ਸਵਾਲ",
      title: "ਉਸਾਰੀ ਸ਼ੁਰੂ ਕਰਨ ਤੋਂ ਪਹਿਲਾਂ ਸਾਫ਼ ਜਵਾਬ",
      items: [
        { q: "₹1,450 ਪ੍ਰਤੀ ਵਰਗ ਫੁੱਟ ਦੀ ਸ਼ੁਰੂਆਤੀ ਦਰ ਵਿੱਚ ਕੀ ਸ਼ਾਮਲ ਹੈ?", a: "ਇਸ ਵਿੱਚ RCC ਸਟ੍ਰਕਚਰ, ਚਿਣਾਈ, ਪਲਸਤਰ, ਸਟੈਂਡਰਡ ਬਿਜਲੀ-ਪਲੰਬਿੰਗ, ਫਲੋਰਿੰਗ, ਦਰਵਾਜ਼ੇ-ਖਿੜਕੀਆਂ ਅਤੇ ਪੇਂਟ ਲਿਖਤੀ ਸਪੈਸੀਫਿਕੇਸ਼ਨ ਅਨੁਸਾਰ ਸ਼ਾਮਲ ਹਨ।" },
        { q: "ਦੋ ਮੰਜ਼ਿਲਾ ਘਰ ਬਣਨ ਵਿੱਚ ਕਿੰਨਾ ਸਮਾਂ ਲੱਗਦਾ ਹੈ?", a: "ਪਲਾਟ ਦੇ ਸਾਈਜ਼ ਮੁਤਾਬਕ ਗ੍ਰਾਊਂਡ + ਫਸਟ ਫਲੋਰ ਘਰ ਆਮ ਤੌਰ 'ਤੇ 8 ਤੋਂ 11 ਮਹੀਨਿਆਂ ਵਿੱਚ ਤਿਆਰ ਹੋ ਜਾਂਦਾ ਹੈ।" },
        { q: "ਕੀ ਤੁਸੀਂ ਨਕਸ਼ੇ ਅਤੇ ਮਿਉਂਸਪਲ ਮਨਜ਼ੂਰੀ ਵਿੱਚ ਮਦਦ ਕਰਦੇ ਹੋ?", a: "ਜੀ ਹਾਂ, ਸਾਡੀ ਟੀਮ ਸਬਮਿਸ਼ਨ ਡਰਾਇੰਗ ਤਿਆਰ ਕਰਦੀ ਹੈ ਅਤੇ ਜਲੰਧਰ ਵਿੱਚ ਮਨਜ਼ੂਰੀ ਪ੍ਰਕਿਰਿਆ ਵਿੱਚ ਮਦਦ ਕਰਦੀ ਹੈ।" },
        { q: "ਕੀ ਅਸੀਂ ਆਪਣੀ ਪਸੰਦ ਦਾ ਮਾਰਬਲ, ਟਾਈਲਾਂ ਅਤੇ ਫਿਟਿੰਗ ਚੁਣ ਸਕਦੇ ਹਾਂ?", a: "ਬਿਲਕੁਲ। ਹਰ ਪੈਕੇਜ ਵਿੱਚ ਸਪਸ਼ਟ ਬ੍ਰਾਂਡ ਚੋਣ ਹੁੰਦੀ ਹੈ ਅਤੇ ਸਾਡੀ ਟੀਮ ਤੁਹਾਡੀ ਪਸੰਦ ਮੁਤਾਬਕ ਮਦਦ ਕਰਦੀ ਹੈ।" },
        { q: "ਭੁਗਤਾਨ ਕਿਵੇਂ ਲਿਆ ਜਾਂਦਾ ਹੈ?", a: "ਭੁਗਤਾਨ ਸਿਰਫ਼ ਕੰਮ ਦੇ ਪੜਾਅ ਪੂਰੇ ਹੋਣ 'ਤੇ (ਪਲਿੰਥ, ਲੈਂਟਰ, ਚਿਣਾਈ, ਪਲਸਤਰ, ਫਲੋਰਿੰਗ ਅਤੇ ਹੈਂਡਓਵਰ) ਲਿਆ ਜਾਂਦਾ ਹੈ।" },
        { q: "ਕੀ ਤੁਸੀਂ ਪੁਰਾਣੇ ਘਰ ਦੀ ਰੈਨੋਵੇਸ਼ਨ ਅਤੇ ਇੰਟੀਰੀਅਰ ਵੀ ਕਰਦੇ ਹੋ?", a: "ਜੀ ਹਾਂ, ਨਵੀਂ ਉਸਾਰੀ ਦੇ ਨਾਲ-ਨਾਲ ਅਸੀਂ ਰੈਨੋਵੇਸ਼ਨ, 3D ਐਲੀਵੇਸ਼ਨ ਬਦਲਾਅ ਅਤੇ ਮੁਕੰਮਲ ਇੰਟੀਰੀਅਰ ਵੀ ਕਰਦੇ ਹਾਂ।" },
      ],
    },
    contact: {
      kicker: "ਆਪਣੇ ਘਰ ਦੀ ਸ਼ੁਰੂਆਤ ਕਰੋ",
      title: "ਮੁਫ਼ਤ ਸਾਈਟ ਵਿਜ਼ਿਟ ਅਤੇ ਕੋਟੇਸ਼ਨ ਲਓ",
      lead: "ਆਪਣੇ ਪਲਾਟ ਜਾਂ ਰੈਨੋਵੇਸ਼ਨ ਦੀ ਜਾਣਕਾਰੀ ਭਰੋ। ਸਬਮਿਟ ਕਰਨ 'ਤੇ ਸਿੱਧਾ ਸਾਡੀ ਟੀਮ ਨੂੰ WhatsApp ਮੈਸੇਜ ਖੁੱਲ੍ਹ ਜਾਵੇਗਾ।",
      callUs: "ਕਾਲ ਜਾਂ WhatsApp",
      office: "ਦਫ਼ਤਰ ਦਾ ਪਤਾ",
      hoursLabel: "ਸਮਾਂ",
      hoursVal: "ਸੋਮ – ਸ਼ਨੀ: ਸਵੇਰੇ 9:30 – ਸ਼ਾਮ 7:00",
      emailLabel: "ਈਮੇਲ",
      form: {
        name: "ਪੂਰਾ ਨਾਮ",
        phone: "ਫ਼ੋਨ / WhatsApp ਨੰਬਰ",
        plot: "ਪਲਾਟ ਸਾਈਜ਼ (ਵਰਗ ਫੁੱਟ ਜਾਂ ਮਰਲਾ)",
        service: "ਲੋੜੀਂਦੀ ਸੇਵਾ",
        message: "ਪ੍ਰੋਜੈਕਟ ਵੇਰਵਾ / ਇਲਾਕਾ",
        submit: "WhatsApp 'ਤੇ ਸੁਨੇਹਾ ਭੇਜੋ",
      },
    },
    footer: {
      tagline: "ਤੁਹਾਡੇ ਸੁਪਨਿਆਂ ਦਾ ਘਰ, ਸਾਡੀ ਜ਼ਿੰਮੇਵਾਰੀ।",
      quickLinks: "ਮੁੱਖ ਲਿੰਕ",
      services: "ਸੇਵਾਵਾਂ",
      contact: "ਸੰਪਰਕ",
      startingNote: "ਉਸਾਰੀ ਸ਼ੁਰੂਆਤ ₹1,450 / ਵਰਗ ਫੁੱਟ ਤੋਂ",
      builtFor: "ਜਲੰਧਰ ਅਤੇ ਪੰਜਾਬ ਦੇ ਪਰਿਵਾਰਾਂ ਦੀ ਸੇਵਾ ਵਿੱਚ।",
    },
  },
};

/* ============================================================================
   APP STATE (in-memory only — no localStorage)
   ============================================================================ */
const state = {
  lang: "en",
  projectFilter: "all",
  lightboxIndex: 0,
  filteredProjects: [...CONFIG.projects],
  planKey: "ground",
  planZoom: 1,
  planPanX: 0,
  planPanY: 0,
  estArea: 1500,
  estFloors: 2,
  estFinish: "standard",
  estInteriors: false,
  est3d: true,
};

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

function getNestedValue(obj, path) {
  return path.split(".").reduce((acc, part) => (acc && acc[part] !== undefined ? acc[part] : undefined), obj);
}

function t(key) {
  const dict = TRANSLATIONS[state.lang] || TRANSLATIONS.en;
  return getNestedValue(dict, key) ?? getNestedValue(TRANSLATIONS.en, key) ?? key;
}

function clamp(v, min, max) {
  return Math.max(min, Math.min(max, v));
}

function smooth(a, b, x) {
  const u = clamp((x - a) / (b - a), 0, 1);
  return u * u * (3 - 2 * u);
}

function refreshIcons() {
  if (window.lucide && typeof window.lucide.createIcons === "function") {
    window.lucide.createIcons();
  }
}

/* ============================================================================
   1. HERO: RAW WEBGL2 FOG SHADER + SINGLE-CLOCK MORNING / NIGHT SWITCH
   ============================================================================ */
function initFogWebGL(canvas) {
  if (!canvas) return null;
  const gl = canvas.getContext("webgl2", {
    alpha: true,
    premultipliedAlpha: true,
    antialias: false,
    depth: false,
    stencil: false,
    powerPreference: "high-performance",
  });
  if (!gl) return null;

  const vsSource = `#version 300 es
  void main() {
    vec2 p = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2);
    gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
  }`;

  const fsSource = `#version 300 es
  precision highp float;
  uniform vec2 R;
  uniform float T;
  uniform float S;
  uniform float K;
  out vec4 O;

  float h(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }

  float n(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    float a = h(i);
    float b = h(i + vec2(1.0, 0.0));
    float c = h(i + vec2(0.0, 1.0));
    float d = h(i + vec2(1.0, 1.0));
    return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    p = mat2(0.8, 0.6, -0.6, 0.8) * p + 5.3;
    for (int i = 0; i < 5; i++) {
      v += a * n(p);
      p = mat2(1.6, 1.2, -1.2, 1.6) * p;
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec2 uv = gl_FragCoord.xy / R;
    uv.y = 1.0 - uv.y;
    vec2 p = vec2(uv.x * R.x / R.y, uv.y);
    float t = T * 0.05;

    vec2 w = vec2(
      fbm(p * 1.3 + vec2(t, -t * 0.6)),
      fbm(p * 1.3 + vec2(-t * 0.8, t) + 7.0)
    );
    float d = fbm(p * 1.9 + w * 1.7 + vec2(t * 1.6, -t * 1.1 + S * 0.5));
    float e = fbm(p * 0.9 - w + vec2(-t, t * 0.5) + 3.0);

    float low = smoothstep(0.70, 1.04, uv.y + (d - 0.5) * 0.34);
    float side = (smoothstep(0.2, 0.0, uv.x + (e - 0.5) * 0.28)
                + smoothstep(0.8, 1.0, uv.x + (e - 0.5) * 0.28))
                * smoothstep(0.25, 0.6, uv.y) * 0.2;
    float wisps = smoothstep(0.5, 0.78, d)
                * smoothstep(0.22, 0.5, uv.y)
                * smoothstep(0.86, 0.6, uv.y) * 0.18;
    float rest = clamp(low + side + wisps, 0.0, 1.0);

    float front = 1.02 - S * 0.68;
    float rise = smoothstep(front - 0.02, front + 0.26, uv.y + (d - 0.5) * 0.5);
    float haze = S * (0.3 + 0.46 * d);
    float a = clamp(max(rest, max(rise * 0.97, haze)), 0.0, 1.0);

    vec3 dayCol = mix(vec3(0.79, 0.78, 0.71), vec3(0.97, 0.93, 0.84), d * 1.15);
    vec3 nightCol = mix(vec3(0.15, 0.19, 0.29), vec3(0.40, 0.45, 0.57), d * 1.1);
    vec3 c = mix(dayCol, nightCol, K);

    // Warm amber porch glow at night around (0.55, 0.74), fades during fog surge
    vec2 gPos = (uv - vec2(0.55, 0.74)) * vec2(R.x / R.y, 1.0);
    float glow = exp(-dot(gPos, gPos) * 7.5) * 0.42 * K * (1.0 - S);
    c += vec3(0.86, 0.55, 0.27) * glow;

    O = vec4(c * a, a);
  }`;

  function compileShader(type, source) {
    const sh = gl.createShader(type);
    gl.shaderSource(sh, source);
    gl.compileShader(sh);
    if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
      gl.deleteShader(sh);
      return null;
    }
    return sh;
  }

  const vs = compileShader(gl.VERTEX_SHADER, vsSource);
  const fs = compileShader(gl.FRAGMENT_SHADER, fsSource);
  if (!vs || !fs) return null;

  const prog = gl.createProgram();
  gl.attachShader(prog, vs);
  gl.attachShader(prog, fs);
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
    gl.deleteProgram(prog);
    return null;
  }

  const vao = gl.createVertexArray();
  const uR = gl.getUniformLocation(prog, "R");
  const uT = gl.getUniformLocation(prog, "T");
  const uS = gl.getUniformLocation(prog, "S");
  const uK = gl.getUniformLocation(prog, "K");

  let width = 1;
  let height = 1;

  function resize() {
    const rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const targetW = Math.min(960, Math.max(1, Math.round(rect.width * dpr)));
    const targetH = Math.max(1, Math.round((targetW * rect.height) / rect.width));
    if (canvas.width !== targetW || canvas.height !== targetH) {
      canvas.width = targetW;
      canvas.height = targetH;
      width = targetW;
      height = targetH;
      gl.viewport(0, 0, width, height);
    }
  }

  resize();
  window.addEventListener("resize", resize);

  gl.useProgram(prog);
  gl.bindVertexArray(vao);
  gl.clearColor(0, 0, 0, 0);

  return {
    render(timeSec, surge, k) {
      resize();
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform2f(uR, width, height);
      gl.uniform1f(uT, timeSec);
      gl.uniform1f(uS, surge);
      gl.uniform1f(uK, k);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    },
  };
}

function initHeroScene() {
  const hero = document.querySelector(".hero");
  const root = document.documentElement;
  const houseImg = document.getElementById("hero-house-img");
  const starsEl = document.getElementById("hero-stars");
  const btnMorning = document.getElementById("btn-morning");
  const btnNight = document.getElementById("btn-night");
  const fogCanvas = document.getElementById("fog");

  // Populate ~60 twinkling stars in top 45% of night sky
  if (starsEl) {
    const frag = document.createDocumentFragment();
    for (let i = 0; i < 64; i++) {
      const s = document.createElement("span");
      s.className = "star";
      const size = (1 + ((i * 37) % 10) * 0.16).toFixed(2);
      s.style.width = `${size}px`;
      s.style.height = `${size}px`;
      s.style.left = `${((i * 19.37 + 7) % 98).toFixed(2)}%`;
      s.style.top = `${((i * 29.13 + 3) % 95).toFixed(2)}%`;
      s.style.setProperty("--base-op", (0.4 + ((i * 13) % 6) * 0.1).toFixed(2));
      s.style.setProperty("--dur", `${(2.6 + ((i * 7) % 5) * 0.7).toFixed(1)}s`);
      s.style.setProperty("--delay", `${(((i * 11) % 8) * 0.45).toFixed(2)}s`);
      frag.appendChild(s);
    }
    starsEl.appendChild(frag);
  }

  // Fallback if /house-cutout.png is missing: use /render-elevation-01.jpg & hide sky
  if (houseImg) {
    houseImg.addEventListener("error", () => {
      if (!houseImg.dataset.fallbackApplied) {
        houseImg.dataset.fallbackApplied = "true";
        houseImg.src = "./render-elevation-01.jpg";
        hero.classList.add("hero--no-sky");
      }
    });
  }

  const fogEngine = initFogWebGL(fogCanvas);
  if (!fogEngine) {
    hero.classList.add("hero--fog-fallback");
  }

  // Single-clock Morning / Night transition constants (exact spec)
  const SINK = 240;
  const RISE = 820;
  const DEPTH = 0.27;

  // Starts on NIGHT (--k: 1)
  let currentIsNight = true;
  let targetIsNight = true;
  let k = 1;
  let k2 = 1;
  let startK = 1;
  let startK2 = 1;
  let animating = false;
  let swapped = false;
  let animStart = 0;
  let queuedTarget = null;
  let heroVisible = true;

  // Pause WebGL drawing when scrolled well past hero to save GPU
  if ("IntersectionObserver" in window) {
    const heroVisObs = new IntersectionObserver(
      (entries) => {
        heroVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0 }
    );
    heroVisObs.observe(hero);
  }

  function updateAriaButtons(isNight) {
    btnMorning.setAttribute("aria-pressed", String(!isNight));
    btnNight.setAttribute("aria-pressed", String(isNight));
  }

  function writeSceneVars(sinkPx, dipVal, kVal, k2Val) {
    root.style.setProperty("--sink", `${sinkPx.toFixed(2)}px`);
    root.style.setProperty("--dip", dipVal.toFixed(4));
    root.style.setProperty("--k", kVal.toFixed(4));
    root.style.setProperty("--k2", k2Val.toFixed(4));
  }

  function triggerMode(wantNight) {
    if (prefersReducedMotion.matches) {
      animating = false;
      queuedTarget = null;
      currentIsNight = wantNight;
      targetIsNight = wantNight;
      k = wantNight ? 1 : 0;
      k2 = k;
      writeSceneVars(0, 0, k, k2);
      updateAriaButtons(wantNight);
      if (fogEngine) fogEngine.render(performance.now() * 0.001, 0, k);
      return;
    }

    if (animating) {
      // Queue next switch unless it matches current in-flight target
      queuedTarget = wantNight === targetIsNight ? null : wantNight;
      return;
    }

    if (wantNight === currentIsNight) return;

    targetIsNight = wantNight;
    startK = k;
    startK2 = k2;
    swapped = false;
    animating = true;
    animStart = performance.now();
    updateAriaButtons(wantNight);
  }

  btnMorning.addEventListener("click", () => triggerMode(false));
  btnNight.addEventListener("click", () => triggerMode(true));

  // Initial night values
  writeSceneVars(0, 0, 1, 1);
  updateAriaButtons(true);

  const originTime = performance.now();

  function tick(now) {
    let surge = 0;

    if (animating) {
      const d = now - animStart;
      let y = 0;

      if (d < SINK) {
        const x = d / SINK;
        y = x * x * (3 - 2 * x) * DEPTH;
      } else {
        if (!swapped) {
          swapped = true;
          currentIsNight = targetIsNight;
        }
        const x = clamp((d - SINK) / RISE, 0, 1);
        y = Math.pow(1 - x, 3.4) * DEPTH;
      }

      const sinkPx = y * window.innerHeight;
      surge = smooth(0, SINK * 0.92, d) * (1 - smooth(SINK + 70, SINK + RISE * 0.92, d));
      const dip = smooth(30, 190, d) * (1 - smooth(330, 720, d));

      const destK = targetIsNight ? 1 : 0;
      k = startK + (destK - startK) * smooth(120, 520, d);
      k2 = startK2 + (destK - startK2) * smooth(340, 760, d);

      writeSceneVars(sinkPx, dip, k, k2);

      if (d >= SINK + RISE) {
        animating = false;
        currentIsNight = targetIsNight;
        k = destK;
        k2 = destK;
        surge = 0;
        writeSceneVars(0, 0, k, k2);

        if (queuedTarget !== null && queuedTarget !== currentIsNight) {
          const next = queuedTarget;
          queuedTarget = null;
          triggerMode(next);
        } else {
          queuedTarget = null;
        }
      }
    }

    if (fogEngine && (heroVisible || animating)) {
      const timeSec = prefersReducedMotion.matches ? 0 : (now - originTime) * 0.001;
      fogEngine.render(timeSec, surge, k);
    }

    requestAnimationFrame(tick);
  }

  requestAnimationFrame(tick);
}

/* ============================================================================
   2. NAVIGATION, STICKY BAR, ACTIVE SECTION & MOBILE DRAWER
   ============================================================================ */
function initNavigation() {
  const hero = document.querySelector(".hero");
  const stickyNav = document.getElementById("sticky-nav");
  const backToTop = document.getElementById("back-to-top");
  const drawer = document.getElementById("mobile-drawer");
  const menuBtns = [
    document.getElementById("mobile-menu-btn"),
    document.getElementById("hero-mobile-menu-btn"),
  ].filter(Boolean);

  if (hero && stickyNav && "IntersectionObserver" in window) {
    const navObs = new IntersectionObserver(
      (entries) => {
        const heroOut = !entries[0].isIntersecting;
        stickyNav.classList.toggle("is-visible", heroOut);
        if (backToTop) backToTop.hidden = !heroOut;
      },
      { threshold: 0.06 }
    );
    navObs.observe(hero);
  }

  if (backToTop) {
    backToTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion.matches ? "auto" : "smooth" });
    });
  }

  // Active section highlighting
  const sections = ["services", "showcase", "projects", "reviews", "team", "contact"]
    .map((id) => document.getElementById(id))
    .filter(Boolean);
  const navLinks = document.querySelectorAll(".sticky-nav__links a[data-nav]");

  if (sections.length && "IntersectionObserver" in window) {
    const activeObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            navLinks.forEach((a) => a.classList.toggle("is-active", a.dataset.nav === id));
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
    );
    sections.forEach((sec) => activeObs.observe(sec));
  }

  function setDrawerOpen(open) {
    if (!drawer) return;
    drawer.classList.toggle("is-open", open);
    drawer.setAttribute("aria-hidden", String(!open));
    menuBtns.forEach((b) => b.setAttribute("aria-expanded", String(open)));
    document.body.style.overflow = open ? "hidden" : "";
  }

  menuBtns.forEach((btn) => btn.addEventListener("click", () => setDrawerOpen(true)));
  document.querySelectorAll("[data-close-drawer]").forEach((el) => {
    el.addEventListener("click", () => setDrawerOpen(false));
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && drawer?.classList.contains("is-open")) {
      setDrawerOpen(false);
    }
  });
}

/* ============================================================================
   3. STATS COUNTER & PARALLAX STRIP
   ============================================================================ */
function renderStats() {
  const grid = document.getElementById("stats-grid");
  if (!grid) return;

  grid.innerHTML = CONFIG.stats
    .map((item, idx) => {
      const displayVal = item.text ? item.text : `0${item.suffix || ""}`;
      return `
        <div class="stat-item">
          <div class="stat-item__value" data-stat-index="${idx}">${displayVal}</div>
          <div class="stat-item__label">${t(item.labelKey)}</div>
        </div>
      `;
    })
    .join("");
}

function initStatsCounterAndParallax() {
  renderStats();
  const strip = document.getElementById("stats-strip");
  const bg = document.getElementById("stats-parallax-bg");
  if (!strip) return;

  let animated = false;

  function animateCounters() {
    if (animated) return;
    animated = true;

    CONFIG.stats.forEach((item, idx) => {
      const el = strip.querySelector(`[data-stat-index="${idx}"]`);
      if (!el || item.text) return;
      if (prefersReducedMotion.matches) {
        el.textContent = `${item.value}${item.suffix || ""}`;
        return;
      }
      const duration = 1100;
      const start = performance.now();
      function step(now) {
        const p = clamp((now - start) / duration, 0, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        const val = Math.round(item.value * eased);
        el.textContent = `${val}${item.suffix || ""}`;
        if (p < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    });
  }

  if ("IntersectionObserver" in window) {
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          animateCounters();
          obs.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    obs.observe(strip);
  } else {
    animateCounters();
  }

  // Subtle compositor-only parallax on stats strip background
  if (bg && !prefersReducedMotion.matches) {
    let ticking = false;
    window.addEventListener(
      "scroll",
      () => {
        if (ticking) return;
        ticking = true;
        requestAnimationFrame(() => {
          const rect = strip.getBoundingClientRect();
          if (rect.top < window.innerHeight && rect.bottom > 0) {
            const progress = (window.innerHeight - rect.top) / (window.innerHeight + rect.height);
            const offset = (progress - 0.5) * 44;
            bg.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0)`;
          }
          ticking = false;
        });
      },
      { passive: true }
    );
  }
}

/* ============================================================================
   4. 3D SHOWCASE (<model-viewer>)
   ============================================================================ */
function init3DShowcase() {
  const viewer = document.getElementById("tgb-model-viewer");
  const shell = document.getElementById("viewer-shell");
  const fallback = document.getElementById("viewer-fallback");
  const fallbackImg = document.getElementById("viewer-fallback-img");
  const modelNameEl = document.getElementById("viewer-model-name");
  const progressFill = document.getElementById("viewer-progress-fill");
  const progressWrap = viewer?.querySelector(".viewer-progress");
  const tabs = document.querySelectorAll("[data-model-key]");
  const resetBtn = document.getElementById("viewer-reset-btn");
  const fsBtn = document.getElementById("viewer-fullscreen-btn");

  if (!viewer) return;

  // Check WebGL availability
  let hasWebGL = false;
  try {
    const c = document.createElement("canvas");
    hasWebGL = !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    hasWebGL = false;
  }

  function showFallback(modelKey) {
    const m = CONFIG.models[modelKey] || CONFIG.models.house;
    if (fallbackImg) fallbackImg.src = m.fallbackImg;
    if (fallback) fallback.hidden = false;
    viewer.style.display = "none";
  }

  if (!hasWebGL) {
    showFallback("house");
  }

  viewer.addEventListener("progress", (e) => {
    const pct = Math.round((e.detail?.totalProgress ?? 0) * 100);
    if (progressFill) progressFill.style.width = `${Math.max(8, pct)}%`;
    if (progressWrap) progressWrap.classList.toggle("hide", pct >= 100);
  });

  viewer.addEventListener("load", () => {
    if (progressWrap) progressWrap.classList.add("hide");
    if (fallback) fallback.hidden = true;
    viewer.style.display = "block";
  });

  viewer.addEventListener("error", () => {
    const activeKey = document.querySelector("[data-model-key].is-active")?.dataset.modelKey || "house";
    showFallback(activeKey);
  });

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const key = tab.dataset.modelKey;
      const model = CONFIG.models[key];
      if (!model) return;

      tabs.forEach((btn) => {
        const isSel = btn === tab;
        btn.classList.toggle("is-active", isSel);
        btn.setAttribute("aria-selected", String(isSel));
      });

      if (modelNameEl) modelNameEl.textContent = t(model.nameKey);
      if (fallbackImg) fallbackImg.src = model.fallbackImg;

      if (hasWebGL) {
        if (fallback) fallback.hidden = true;
        viewer.style.display = "block";
        if (progressWrap) progressWrap.classList.remove("hide");
        if (progressFill) progressFill.style.width = "14%";
        viewer.setAttribute("src", model.src);
        viewer.setAttribute("poster", model.poster);
      }
    });
  });

  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      if (typeof viewer.resetTurntableRotation === "function") {
        viewer.resetTurntableRotation();
      }
      viewer.cameraOrbit = "auto auto auto";
      viewer.fieldOfView = "auto";
    });
  }

  if (fsBtn && shell) {
    fsBtn.addEventListener("click", () => {
      if (!document.fullscreenElement) {
        shell.requestFullscreen?.().catch(() => {});
      } else {
        document.exitFullscreen?.().catch(() => {});
      }
    });
  }
}

/* ============================================================================
   5. PROJECTS GALLERY + LIGHTBOX + BEFORE/AFTER SLIDER
   ============================================================================ */
function renderProjects() {
  const gallery = document.getElementById("projects-gallery");
  if (!gallery) return;

  state.filteredProjects =
    state.projectFilter === "all"
      ? [...CONFIG.projects]
      : CONFIG.projects.filter((p) => p.category === state.projectFilter);

  gallery.innerHTML = state.filteredProjects
    .map(
      (item, idx) => `
      <article class="project-card">
        <button type="button" class="project-card__btn" data-open-lightbox="${idx}" aria-label="View ${item.title}">
          <div class="project-card__media">
            <img src="${item.src}" alt="${item.title} — ${item.location}" loading="lazy" />
          </div>
          <div class="project-card__body">
            <div class="project-card__meta">${item.location}</div>
            <h3 class="project-card__title">${item.title}</h3>
          </div>
        </button>
      </article>
    `
    )
    .join("");
}

function initProjectsAndLightbox() {
  renderProjects();

  const filterWrap = document.getElementById("project-filters");
  const gallery = document.getElementById("projects-gallery");
  const lightbox = document.getElementById("lightbox");
  const lbImg = document.getElementById("lb-img");
  const lbTitle = document.getElementById("lb-title");
  const lbCategory = document.getElementById("lb-category");
  const lbCounter = document.getElementById("lb-counter");
  const lbPrev = document.getElementById("lb-prev");
  const lbNext = document.getElementById("lb-next");
  const lbFigure = document.getElementById("lb-figure");

  if (filterWrap) {
    filterWrap.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-filter]");
      if (!btn) return;
      state.projectFilter = btn.dataset.filter;
      filterWrap.querySelectorAll("[data-filter]").forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-pressed", String(active));
      });
      renderProjects();
    });
  }

  function showLightboxSlide(index) {
    const list = state.filteredProjects;
    if (!list.length) return;
    state.lightboxIndex = (index + list.length) % list.length;
    const item = list[state.lightboxIndex];
    lbImg.src = item.src;
    lbImg.alt = `${item.title} — ${item.location}`;
    lbTitle.textContent = item.title;
    lbCategory.textContent = item.location;
    lbCounter.textContent = `${state.lightboxIndex + 1} / ${list.length}`;
  }

  function openLightbox(index) {
    if (!lightbox) return;
    showLightboxSlide(index);
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    if (!lightbox || lightbox.hidden) return;
    lightbox.hidden = true;
    document.body.style.overflow = "";
  }

  if (gallery) {
    gallery.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-open-lightbox]");
      if (!btn) return;
      openLightbox(Number(btn.dataset.openLightbox));
    });
  }

  document.querySelectorAll("[data-close-lightbox]").forEach((el) => {
    el.addEventListener("click", closeLightbox);
  });
  lbPrev?.addEventListener("click", () => showLightboxSlide(state.lightboxIndex - 1));
  lbNext?.addEventListener("click", () => showLightboxSlide(state.lightboxIndex + 1));

  document.addEventListener("keydown", (e) => {
    if (!lightbox || lightbox.hidden) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") showLightboxSlide(state.lightboxIndex - 1);
    if (e.key === "ArrowRight") showLightboxSlide(state.lightboxIndex + 1);
  });

  // Touch swipe inside lightbox
  if (lbFigure) {
    let touchStartX = 0;
    lbFigure.addEventListener(
      "touchstart",
      (e) => {
        touchStartX = e.changedTouches[0].clientX;
      },
      { passive: true }
    );
    lbFigure.addEventListener(
      "touchend",
      (e) => {
        const dx = e.changedTouches[0].clientX - touchStartX;
        if (Math.abs(dx) > 45) {
          showLightboxSlide(state.lightboxIndex + (dx < 0 ? 1 : -1));
        }
      },
      { passive: true }
    );
  }

  // Before / After Slider
  const baSlider = document.getElementById("ba-slider");
  const baRange = document.getElementById("ba-range");
  if (baSlider && baRange) {
    const updateSplit = (val) => {
      baSlider.style.setProperty("--split", `${clamp(Number(val), 5, 95)}%`);
    };
    baRange.addEventListener("input", () => updateSplit(baRange.value));
    updateSplit(baRange.value);
  }
}

/* ============================================================================
   6. FLOOR PLANS (ZOOM & PAN)
   ============================================================================ */
function initFloorPlans() {
  const viewport = document.getElementById("plan-viewport");
  const img = document.getElementById("plan-image");
  const zoomLabel = document.getElementById("plan-zoom-label");
  const titleEl = document.getElementById("plan-title");
  const descEl = document.getElementById("plan-desc");
  const roomListEl = document.getElementById("plan-room-list");
  const tabs = document.querySelectorAll("[data-plan]");
  const thumbs = document.querySelectorAll("[data-plan-thumb]");
  const customPlanBtn = document.getElementById("request-custom-plan-btn");

  if (!viewport || !img) return;

  function applyTransform() {
    const maxPan = (state.planZoom - 1) * 190;
    state.planPanX = clamp(state.planPanX, -maxPan, maxPan);
    state.planPanY = clamp(state.planPanY, -maxPan, maxPan);
    img.style.transform = `translate3d(${state.planPanX}px, ${state.planPanY}px, 0) scale(${state.planZoom})`;
    if (zoomLabel) zoomLabel.textContent = `${Math.round(state.planZoom * 100)}%`;
  }

  function resetView() {
    state.planZoom = 1;
    state.planPanX = 0;
    state.planPanY = 0;
    applyTransform();
  }

  function loadPlan(key) {
    const plan = CONFIG.floorPlans[key];
    if (!plan) return;
    state.planKey = key;
    img.src = plan.src;
    img.alt = `${t(plan.titleKey)} architectural floor plan by The Green Builders`;
    if (titleEl) titleEl.textContent = t(plan.titleKey);
    if (descEl) descEl.textContent = plan.desc;
    if (roomListEl) {
      roomListEl.innerHTML = plan.rooms
        .map((r) => `<li><strong>${r.name}</strong><span>${r.detail}</span></li>`)
        .join("");
    }

    tabs.forEach((btn) => {
      const match = btn.dataset.plan === key || (key === "groundTop" && btn.dataset.plan === "ground");
      btn.classList.toggle("is-active", match);
      btn.setAttribute("aria-selected", String(match));
    });
    thumbs.forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.planThumb === key);
    });

    resetView();
  }

  tabs.forEach((btn) => btn.addEventListener("click", () => loadPlan(btn.dataset.plan)));
  thumbs.forEach((btn) => btn.addEventListener("click", () => loadPlan(btn.dataset.planThumb)));

  document.getElementById("plan-zoom-in")?.addEventListener("click", () => {
    state.planZoom = clamp(state.planZoom + 0.35, 1, 3);
    applyTransform();
  });
  document.getElementById("plan-zoom-out")?.addEventListener("click", () => {
    state.planZoom = clamp(state.planZoom - 0.35, 1, 3);
    applyTransform();
  });
  document.getElementById("plan-zoom-reset")?.addEventListener("click", resetView);

  // Drag to pan
  let dragging = false;
  let startX = 0;
  let startY = 0;
  let origX = 0;
  let origY = 0;

  viewport.addEventListener("pointerdown", (e) => {
    if (state.planZoom <= 1) return;
    dragging = true;
    startX = e.clientX;
    startY = e.clientY;
    origX = state.planPanX;
    origY = state.planPanY;
    viewport.setPointerCapture?.(e.pointerId);
  });

  viewport.addEventListener("pointermove", (e) => {
    if (!dragging) return;
    state.planPanX = origX + (e.clientX - startX);
    state.planPanY = origY + (e.clientY - startY);
    applyTransform();
  });

  const endDrag = () => {
    dragging = false;
  };
  viewport.addEventListener("pointerup", endDrag);
  viewport.addEventListener("pointercancel", endDrag);

  // Wheel zoom inside viewport
  viewport.addEventListener(
    "wheel",
    (e) => {
      e.preventDefault();
      const delta = e.deltaY < 0 ? 0.2 : -0.2;
      state.planZoom = clamp(state.planZoom + delta, 1, 3);
      applyTransform();
    },
    { passive: false }
  );

  if (customPlanBtn) {
    customPlanBtn.addEventListener("click", () => {
      const sel = document.getElementById("cf-service");
      if (sel) sel.value = "Custom Floor Plan";
    });
  }

  loadPlan("ground");
}

/* ============================================================================
   7. INTERACTIVE COST ESTIMATOR + BREAKDOWN CHART + WHATSAPP BUILDER
   ============================================================================ */
function formatINRShort(amount) {
  if (amount >= 10000000) {
    return `Rs ${(amount / 10000000).toFixed(2)} Cr`;
  }
  return `Rs ${(amount / 100000).toFixed(2)} Lakh`;
}

function formatINRFull(amount) {
  return `Rs ${Math.round(amount).toLocaleString("en-IN")}`;
}

function initCostEstimator() {
  const areaInput = document.getElementById("est-area-input");
  const areaRange = document.getElementById("est-area-range");
  const floorBtns = document.querySelectorAll("[data-floors]");
  const finishWrap = document.getElementById("finish-cards");
  const interiorsToggle = document.getElementById("est-interiors");
  const design3dToggle = document.getElementById("est-3d");
  const rangeOutput = document.getElementById("est-range-output");
  const metaOutput = document.getElementById("est-meta-output");
  const barsWrap = document.getElementById("est-breakdown-bars");
  const waBtn = document.getElementById("est-whatsapp-btn");

  if (!finishWrap || !barsWrap) return;

  function renderFinishCards() {
    finishWrap.innerHTML = CONFIG.estimator.rates
      .map(
        (pkg) => `
        <button
          type="button"
          class="finish-card ${state.estFinish === pkg.id ? "is-active" : ""}"
          data-finish="${pkg.id}"
          aria-pressed="${state.estFinish === pkg.id}"
        >
          <span class="finish-card__name">${t(pkg.nameKey)}</span>
          <span class="finish-card__rate">Rs ${pkg.rate.toLocaleString("en-IN")} / sq ft</span>
          <span class="finish-card__note">${t(pkg.noteKey)}</span>
        </button>
      `
      )
      .join("");
  }

  function updateEstimate() {
    const pkg = CONFIG.estimator.rates.find((r) => r.id === state.estFinish) || CONFIG.estimator.rates[0];
    const totalSqft = state.estArea * state.estFloors;
    const baseCost = totalSqft * pkg.rate;
    const interiorsCost = state.estInteriors ? totalSqft * CONFIG.estimator.interiorsPerSqft : 0;
    const design3dCost = state.est3d ? CONFIG.estimator.design3dFlat : 0;
    const grandTotal = baseCost + interiorsCost + design3dCost;

    const low = grandTotal * (1 - CONFIG.estimator.variancePercent);
    const high = grandTotal * (1 + CONFIG.estimator.variancePercent);

    if (rangeOutput) {
      rangeOutput.textContent = `${formatINRShort(low)} – ${formatINRShort(high)}`;
    }
    if (metaOutput) {
      metaOutput.textContent = `Total built-up: ${totalSqft.toLocaleString("en-IN")} sq ft · ${t(pkg.nameKey)} (Rs ${pkg.rate.toLocaleString("en-IN")}/sq ft)`;
    }

    // Build breakdown rows
    const rows = CONFIG.estimator.breakdownWeights.map((w) => ({
      label: t(w.labelKey),
      amount: baseCost * w.pct,
    }));
    if (interiorsCost > 0) {
      rows.push({ label: t("estimator.split.interiors"), amount: interiorsCost });
    }
    if (design3dCost > 0) {
      rows.push({ label: t("estimator.split.design3d"), amount: design3dCost });
    }

    barsWrap.innerHTML = rows
      .map((row) => {
        const pct = Math.max(4, Math.round((row.amount / grandTotal) * 100));
        return `
          <div class="bar-row">
            <div class="bar-row__head">
              <span>${row.label}</span>
              <strong>${formatINRFull(row.amount)} (${pct}%)</strong>
            </div>
            <div class="bar-row__track">
              <div class="bar-row__fill" style="width: ${pct}%"></div>
            </div>
          </div>
        `;
      })
      .join("");

    // Pre-filled WhatsApp quote message
    if (waBtn) {
      const msg = [
        "Hi The Green Builders, I used your Cost Estimator on your website:",
        `- Area per floor: ${state.estArea} sq ft`,
        `- Floors: ${state.estFloors} (Total: ${totalSqft} sq ft)`,
        `- Finish package: ${pkg.id.toUpperCase()} (Rs ${pkg.rate}/sq ft)`,
        `- Interiors package: ${state.estInteriors ? "Yes" : "No"}`,
        `- 3D Design & Walkthrough: ${state.est3d ? "Yes" : "No"}`,
        `- Estimated range: ${formatINRShort(low)} to ${formatINRShort(high)}`,
        "Please share details for a site visit in Jalandhar.",
      ].join("\n");
      waBtn.href = `${CONFIG.business.whatsappBase}?text=${encodeURIComponent(msg)}`;
    }
  }

  renderFinishCards();
  updateEstimate();

  areaRange?.addEventListener("input", () => {
    state.estArea = clamp(Number(areaRange.value) || 1500, 400, 10000);
    if (areaInput) areaInput.value = String(state.estArea);
    updateEstimate();
  });

  areaInput?.addEventListener("input", () => {
    const val = Number(areaInput.value);
    if (val >= 400 && val <= 10000) {
      state.estArea = val;
      if (areaRange) areaRange.value = String(clamp(val, 400, 6000));
      updateEstimate();
    }
  });

  floorBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      state.estFloors = Number(btn.dataset.floors);
      floorBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-pressed", String(active));
      });
      updateEstimate();
    });
  });

  finishWrap.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-finish]");
    if (!btn) return;
    state.estFinish = btn.dataset.finish;
    renderFinishCards();
    updateEstimate();
  });

  interiorsToggle?.addEventListener("change", () => {
    state.estInteriors = interiorsToggle.checked;
    updateEstimate();
  });

  design3dToggle?.addEventListener("change", () => {
    state.est3d = design3dToggle.checked;
    updateEstimate();
  });

  // Expose re-render hook for language switches
  window.__refreshEstimator = () => {
    renderFinishCards();
    updateEstimate();
  };
}

/* ============================================================================
   8. PROCESS TIMELINE SCROLL PROGRESS
   ============================================================================ */
function initProcessTimeline() {
  const timeline = document.getElementById("process-timeline");
  const progress = document.getElementById("timeline-progress");
  if (!timeline || !progress) return;

  if (prefersReducedMotion.matches) {
    progress.style.height = "100%";
    return;
  }

  let ticking = false;
  function updateProgress() {
    const rect = timeline.getBoundingClientRect();
    const start = window.innerHeight * 0.72;
    const pct = clamp(((start - rect.top) / rect.height) * 100, 0, 100);
    progress.style.height = `${pct.toFixed(1)}%`;
    ticking = false;
  }

  window.addEventListener(
    "scroll",
    () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(updateProgress);
      }
    },
    { passive: true }
  );
  updateProgress();
}

/* ============================================================================
   9. CLIENT REVIEWS (RATING SUMMARY + FEATURED + DRAG/SNAP CAROUSEL)
   ============================================================================ */
function starIconsHTML(count = 5) {
  return `<div class="stars-row" aria-label="${count} out of 5 stars">${Array.from(
    { length: count },
    () => `<i data-lucide="star" aria-hidden="true"></i>`
  ).join("")}</div>`;
}

function renderReviewsSection() {
  const summaryEl = document.getElementById("rating-summary");
  const featuredEl = document.getElementById("featured-review");
  const trackEl = document.getElementById("reviews-track");
  const dotsEl = document.getElementById("reviews-dots");

  if (summaryEl) {
    const rev = CONFIG.reviews;
    summaryEl.innerHTML = `
      <div class="rating-summary__score">
        <span class="rating-summary__num">${rev.rating.toFixed(1)}</span>
        <span class="rating-summary__of">/ 5</span>
      </div>
      ${starIconsHTML(5)}
      <p class="rating-summary__count">${t("reviews.basedOn").replace("{n}", String(rev.count))}</p>
      <div class="star-bars">
        ${rev.breakdown
          .map(
            (b) => `
            <div class="star-bar-row">
              <span>${b.stars} ★</span>
              <div class="star-bar-track"><div class="star-bar-fill" style="width:${b.pct}%"></div></div>
              <span>${b.pct}%</span>
            </div>
          `
          )
          .join("")}
      </div>
      <a href="${rev.googleReviewsUrl}" target="_blank" rel="noopener noreferrer" class="google-link">
        <span>${t("reviews.googleLink")}</span>
        <i data-lucide="external-link" aria-hidden="true"></i>
      </a>
    `;
  }

  if (featuredEl) {
    const feat = CONFIG.reviews.featured;
    featuredEl.innerHTML = `
      <div>
        <p class="featured-review__kicker">${t("reviews.featuredKicker")} · ${feat.projectType}</p>
        ${starIconsHTML(5)}
        <blockquote class="featured-review__quote">“${feat.quote}”</blockquote>
        <div class="featured-review__author">
          <strong>${feat.clientName}</strong> · ${feat.locality}
        </div>
      </div>
      <button type="button" class="video-thumb-btn" id="open-video-testimonial" aria-label="${t("reviews.watchStory")}">
        <img src="${feat.thumb}" alt="Featured home project in ${feat.locality}" loading="lazy" />
        <span class="video-play-circle"><i data-lucide="play" aria-hidden="true"></i></span>
        <span class="video-thumb-caption">${t("reviews.watchStory")}</span>
      </button>
    `;
  }

  if (trackEl && dotsEl) {
    trackEl.innerHTML = CONFIG.reviews.items
      .map(
        (item) => `
        <article class="review-card">
          <span class="review-card__quote-mark" aria-hidden="true">“</span>
          ${starIconsHTML(5)}
          <p class="review-card__text">“${item.quote}”</p>
          <div class="review-card__footer">
            <div class="review-author">
              <span class="review-avatar" style="background:${item.avatarColor}" aria-hidden="true">${item.initials}</span>
              <div>
                <span class="review-author__name">${item.name} · ${item.locality}</span>
                <span class="review-author__meta">${item.projectType}</span>
              </div>
            </div>
            <img class="review-thumb" src="${item.thumb}" alt="${item.projectType} in ${item.locality}" loading="lazy" />
          </div>
        </article>
      `
      )
      .join("");

    dotsEl.innerHTML = CONFIG.reviews.items
      .map(
        (_, i) => `
        <button
          type="button"
          class="carousel-dot ${i === 0 ? "is-active" : ""}"
          data-slide="${i}"
          aria-label="Go to review ${i + 1}"
          aria-selected="${i === 0}"
        ></button>
      `
      )
      .join("");
  }

  refreshIcons();
}

function initReviewsCarousel() {
  renderReviewsSection();

  const track = document.getElementById("reviews-track");
  const dotsWrap = document.getElementById("reviews-dots");
  const prevBtn = document.getElementById("reviews-prev");
  const nextBtn = document.getElementById("reviews-next");
  const videoModal = document.getElementById("video-modal");
  const videoStage = document.getElementById("video-modal-stage");

  if (!track) return;

  let activeIndex = 0;
  let paused = false;
  let timer = null;

  function getCardStep() {
    const card = track.querySelector(".review-card");
    return card ? card.offsetWidth + 20 : 340;
  }

  function updateDots(idx) {
    activeIndex = idx;
    dotsWrap?.querySelectorAll(".carousel-dot").forEach((dot, i) => {
      dot.classList.toggle("is-active", i === activeIndex);
      dot.setAttribute("aria-selected", String(i === activeIndex));
    });
  }

  function scrollToIndex(idx) {
    const total = CONFIG.reviews.items.length;
    const nextIdx = (idx + total) % total;
    track.scrollTo({
      left: nextIdx * getCardStep(),
      behavior: prefersReducedMotion.matches ? "auto" : "smooth",
    });
    updateDots(nextIdx);
  }

  prevBtn?.addEventListener("click", () => scrollToIndex(activeIndex - 1));
  nextBtn?.addEventListener("click", () => scrollToIndex(activeIndex + 1));

  dotsWrap?.addEventListener("click", (e) => {
    const dot = e.target.closest("[data-slide]");
    if (!dot) return;
    scrollToIndex(Number(dot.dataset.slide));
  });

  // Sync dots on scroll
  let scrollTimeout;
  track.addEventListener(
    "scroll",
    () => {
      clearTimeout(scrollTimeout);
      scrollTimeout = setTimeout(() => {
        const idx = clamp(Math.round(track.scrollLeft / getCardStep()), 0, CONFIG.reviews.items.length - 1);
        updateDots(idx);
      }, 90);
    },
    { passive: true }
  );

  // Pointer drag scrolling
  let isDown = false;
  let startX = 0;
  let startScroll = 0;

  track.addEventListener("pointerdown", (e) => {
    isDown = true;
    paused = true;
    startX = e.clientX;
    startScroll = track.scrollLeft;
    track.classList.add("is-dragging");
  });

  window.addEventListener("pointermove", (e) => {
    if (!isDown) return;
    track.scrollLeft = startScroll - (e.clientX - startX);
  });

  window.addEventListener("pointerup", () => {
    if (!isDown) return;
    isDown = false;
    paused = false;
    track.classList.remove("is-dragging");
  });

  // Pause auto-advance on hover / focus
  const pauseArea = track.closest(".reviews-carousel-wrap");
  pauseArea?.addEventListener("mouseenter", () => (paused = true));
  pauseArea?.addEventListener("mouseleave", () => (paused = false));
  pauseArea?.addEventListener("focusin", () => (paused = true));
  pauseArea?.addEventListener("focusout", () => (paused = false));

  // Auto-advance every 6 seconds
  if (!prefersReducedMotion.matches) {
    timer = setInterval(() => {
      if (!paused && !document.hidden) {
        scrollToIndex(activeIndex + 1);
      }
    }, 6000);
  }

  // Video testimonial modal handler (delegated so it survives language re-renders)
  document.getElementById("featured-review")?.addEventListener("click", (e) => {
    if (!e.target.closest("#open-video-testimonial") || !videoModal) return;
    const url = CONFIG.reviews.featured.videoUrl;
    if (url && videoStage) {
      videoStage.innerHTML = `<iframe width="100%" height="360" src="${url}" title="Client video testimonial" frameborder="0" allowfullscreen style="border-radius:14px"></iframe>`;
    }
    videoModal.hidden = false;
    document.body.style.overflow = "hidden";
  });

  function closeVideoModal() {
    if (!videoModal || videoModal.hidden) return;
    videoModal.hidden = true;
    document.body.style.overflow = "";
  }
  document.querySelectorAll("[data-close-video]").forEach((el) => el.addEventListener("click", closeVideoModal));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && videoModal && !videoModal.hidden) closeVideoModal();
  });

  // Conditionally inject aggregateRating into JSON-LD ONLY if real numbers are marked ready
  if (CONFIG.reviews.isRealData) {
    const schemaEl = document.getElementById("localbusiness-schema");
    if (schemaEl) {
      try {
        const data = JSON.parse(schemaEl.textContent || "{}");
        data.aggregateRating = {
          "@type": "AggregateRating",
          ratingValue: String(CONFIG.reviews.rating),
          reviewCount: String(CONFIG.reviews.count),
        };
        schemaEl.textContent = JSON.stringify(data);
      } catch {
        // Ignore parse error
      }
    }
  }
}

/* ============================================================================
   10. MEET THE TEAM (PORTRAIT FALLBACK + HOVER/TAP BIO REVEAL)
   ============================================================================ */
function renderTeam() {
  const grid = document.getElementById("team-grid");
  if (!grid) return;

  const diamondMotifSVG = `
    <svg class="team-card__motif" viewBox="0 0 40 40" fill="none" aria-hidden="true">
      <rect x="16" y="3" width="9" height="9" rx="2" transform="rotate(45 20.5 7.5)" fill="#5BCB1F"/>
      <rect x="7" y="12" width="9" height="9" rx="2" transform="rotate(45 11.5 16.5)" fill="#0A9F2B"/>
      <rect x="25" y="12" width="9" height="9" rx="2" transform="rotate(45 29.5 16.5)" fill="#06330F"/>
      <rect x="16" y="21" width="9" height="9" rx="2" transform="rotate(45 20.5 25.5)" fill="#0B6B1F"/>
    </svg>
  `;

  grid.innerHTML = CONFIG.team
    .map(
      (member, idx) => `
      <article class="team-card reveal is-revealed" tabindex="0" data-team-card="${idx}">
        ${diamondMotifSVG}
        <div class="team-avatar-ring">
          <div class="team-avatar-inner" data-initials="${member.initials}">
            <img
              src="${member.photo}"
              alt="${member.name} — ${member.role} at The Green Builders"
              loading="lazy"
              onerror="this.replaceWith(document.createTextNode('${member.initials}'))"
            />
          </div>
        </div>
        <h3 class="team-card__name">${member.name}</h3>
        <p class="team-card__role">${member.role}</p>
        <p class="team-card__spec">${member.specialty}</p>
        <span class="team-card__exp">${member.experience}</span>
        <span class="team-card__hint">${t("team.tapHint")}</span>

        <div class="team-card__bio" aria-label="Bio for ${member.role}">
          <h4>${member.role}</h4>
          <p>${member.bio}</p>
          <div class="team-skills">
            ${member.skills.map((sk) => `<span class="team-skill-chip">${sk}</span>`).join("")}
          </div>
        </div>

        <div class="team-card__actions">
          <a
            href="${CONFIG.business.whatsappBase}?text=${encodeURIComponent(`Hi ${CONFIG.business.name}, I would like to connect with your ${member.role}.`)}"
            target="_blank"
            rel="noopener noreferrer"
            class="team-icon-btn"
            aria-label="WhatsApp ${member.role}"
          >
            <i data-lucide="message-circle" aria-hidden="true"></i>
          </a>
          <a href="tel:${member.phone}" class="team-icon-btn" aria-label="Call ${member.role}">
            <i data-lucide="phone" aria-hidden="true"></i>
          </a>
        </div>
      </article>
    `
    )
    .join("");

  refreshIcons();
}

function initTeamSection() {
  renderTeam();
  const grid = document.getElementById("team-grid");
  if (!grid) return;

  // Tap toggle for mobile & keyboard Enter/Space toggle
  grid.addEventListener("click", (e) => {
    if (e.target.closest("a")) return;
    const card = e.target.closest("[data-team-card]");
    if (!card) return;
    card.classList.toggle("is-flipped");
  });

  grid.addEventListener("keydown", (e) => {
    if (e.key !== "Enter" && e.key !== " ") return;
    const card = e.target.closest("[data-team-card]");
    if (!card || e.target.closest("a")) return;
    e.preventDefault();
    card.classList.toggle("is-flipped");
  });
}

/* ============================================================================
   11. FAQ ACCORDION
   ============================================================================ */
function renderFAQ() {
  const list = document.getElementById("faq-list");
  if (!list) return;
  const items = t("faq.items");
  if (!Array.isArray(items)) return;

  list.innerHTML = items
    .map(
      (item, idx) => `
      <div class="faq-item ${idx === 0 ? "is-open" : ""}">
        <button
          type="button"
          class="faq-trigger"
          aria-expanded="${idx === 0}"
          aria-controls="faq-panel-${idx}"
          id="faq-btn-${idx}"
        >
          <span>${item.q}</span>
          <i data-lucide="chevron-down" aria-hidden="true"></i>
        </button>
        <div class="faq-panel" id="faq-panel-${idx}" role="region" aria-labelledby="faq-btn-${idx}">
          <div class="faq-panel__inner">
            <p>${item.a}</p>
          </div>
        </div>
      </div>
    `
    )
    .join("");

  refreshIcons();
}

function initFAQ() {
  renderFAQ();
  const list = document.getElementById("faq-list");
  if (!list) return;

  list.addEventListener("click", (e) => {
    const trigger = e.target.closest(".faq-trigger");
    if (!trigger) return;
    const item = trigger.closest(".faq-item");
    const willOpen = !item.classList.contains("is-open");

    list.querySelectorAll(".faq-item").forEach((el) => {
      el.classList.remove("is-open");
      el.querySelector(".faq-trigger")?.setAttribute("aria-expanded", "false");
    });

    if (willOpen) {
      item.classList.add("is-open");
      trigger.setAttribute("aria-expanded", "true");
    }
  });
}

/* ============================================================================
   12. CONTACT FORM VALIDATION & WHATSAPP PREFILL + FOOTER HYDRATION
   ============================================================================ */
function initContactAndFooter() {
  // Hydrate email, socials, year from CONFIG
  const emailLink = document.getElementById("contact-email-link");
  const emailVal = document.getElementById("contact-email-val");
  const footerEmail = document.getElementById("footer-email");
  const footerYear = document.getElementById("footer-year");
  const socialsWrap = document.getElementById("footer-socials");

  if (emailLink) emailLink.href = `mailto:${CONFIG.business.email}`;
  if (emailVal) emailVal.textContent = CONFIG.business.email;
  if (footerEmail) {
    footerEmail.href = `mailto:${CONFIG.business.email}`;
    footerEmail.textContent = CONFIG.business.email;
  }
  if (footerYear) footerYear.textContent = String(new Date().getFullYear());

  if (socialsWrap) {
    socialsWrap.innerHTML = CONFIG.socials
      .map(
        (soc) => `
        <a href="${soc.url}" target="_blank" rel="noopener noreferrer" class="social-btn" aria-label="${soc.name} (placeholder link)">
          <i data-lucide="${soc.icon}" aria-hidden="true"></i>
        </a>
      `
      )
      .join("");
  }

  const form = document.getElementById("contact-form");
  const statusBox = document.getElementById("contact-status");
  const statusMsg = document.getElementById("contact-status-msg");
  const waFallback = document.getElementById("contact-wa-fallback");

  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const nameEl = document.getElementById("cf-name");
    const phoneEl = document.getElementById("cf-phone");
    const plotEl = document.getElementById("cf-plot");
    const serviceEl = document.getElementById("cf-service");
    const msgEl = document.getElementById("cf-message");

    const errName = document.getElementById("err-name");
    const errPhone = document.getElementById("err-phone");
    const errPlot = document.getElementById("err-plot");

    [nameEl, phoneEl, plotEl].forEach((el) => el.classList.remove("is-invalid"));
    errName.textContent = "";
    errPhone.textContent = "";
    errPlot.textContent = "";

    let valid = true;
    const name = nameEl.value.trim();
    const phoneDigits = phoneEl.value.replace(/\D/g, "");
    const plot = plotEl.value.trim();

    if (name.length < 2) {
      nameEl.classList.add("is-invalid");
      errName.textContent = "Please enter your name.";
      valid = false;
    }
    if (phoneDigits.length < 10 || phoneDigits.length > 13) {
      phoneEl.classList.add("is-invalid");
      errPhone.textContent = "Please enter a valid 10-digit phone or WhatsApp number.";
      valid = false;
    }
    if (plot.length < 2) {
      plotEl.classList.add("is-invalid");
      errPlot.textContent = "Please mention your approximate plot size (e.g. 1,500 sq ft or 5 Marla).";
      valid = false;
    }

    if (!valid) return;

    const text = [
      "Hi The Green Builders, I would like a free consultation & quote:",
      `- Name: ${name}`,
      `- Phone: ${phoneEl.value.trim()}`,
      `- Plot Size: ${plot}`,
      `- Service: ${serviceEl.value}`,
      msgEl.value.trim() ? `- Details: ${msgEl.value.trim()}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    const waUrl = `${CONFIG.business.whatsappBase}?text=${encodeURIComponent(text)}`;

    if (statusBox && statusMsg && waFallback) {
      statusMsg.textContent =
        "Thank you! Your enquiry is ready to send on WhatsApp to +91 75279 74172.";
      waFallback.href = waUrl;
      statusBox.hidden = false;
    }

    // Trigger anchor click safely without window.open popup blocking
    const link = document.createElement("a");
    link.href = waUrl;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.click();
  });
}

/* ============================================================================
   13. TRILINGUAL SWITCHER, SCROLL REVEAL & MAGNETIC HOVER
   ============================================================================ */
function applyLanguage(lang) {
  if (!TRANSLATIONS[lang]) return;
  state.lang = lang;
  document.documentElement.lang = lang === "pa" ? "pa" : lang === "hi" ? "hi" : "en";

  document.querySelectorAll(".lang-btn[data-lang]").forEach((btn) => {
    btn.setAttribute("aria-pressed", String(btn.dataset.lang === lang));
  });

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const val = t(el.dataset.i18n);
    if (typeof val === "string") {
      el.textContent = val;
    }
  });

  // Update dynamic components
  renderStats();
  renderReviewsSection();
  renderTeam();
  renderFAQ();
  if (typeof window.__refreshEstimator === "function") {
    window.__refreshEstimator();
  }

  // Update active 3D model title & floor plan title
  const activeModelKey = document.querySelector("[data-model-key].is-active")?.dataset.modelKey || "house";
  const modelNameEl = document.getElementById("viewer-model-name");
  if (modelNameEl && CONFIG.models[activeModelKey]) {
    modelNameEl.textContent = t(CONFIG.models[activeModelKey].nameKey);
  }
  const planTitleEl = document.getElementById("plan-title");
  if (planTitleEl && CONFIG.floorPlans[state.planKey]) {
    planTitleEl.textContent = t(CONFIG.floorPlans[state.planKey].titleKey);
  }
}

function initLanguageSwitcher() {
  document.querySelectorAll(".lang-btn[data-lang]").forEach((btn) => {
    btn.addEventListener("click", () => applyLanguage(btn.dataset.lang));
  });
}

function initScrollReveal() {
  const els = document.querySelectorAll(".reveal");
  if (!els.length) return;

  if (prefersReducedMotion.matches || !("IntersectionObserver" in window)) {
    els.forEach((el) => el.classList.add("is-revealed"));
    return;
  }

  const obs = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-revealed");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
  );
  els.forEach((el) => obs.observe(el));
}

function initMagneticButtons() {
  if (prefersReducedMotion.matches || window.matchMedia("(pointer: coarse)").matches) return;

  document.querySelectorAll("[data-magnetic]").forEach((el) => {
    el.addEventListener("mousemove", (e) => {
      const rect = el.getBoundingClientRect();
      const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.14;
      const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.14;
      el.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
    });
    el.addEventListener("mouseleave", () => {
      el.style.transform = "";
    });
  });
}

/* ============================================================================
   BOOT
   ============================================================================ */
function boot() {
  initHeroScene();
  initNavigation();
  initStatsCounterAndParallax();
  init3DShowcase();
  initProjectsAndLightbox();
  initFloorPlans();
  initCostEstimator();
  initProcessTimeline();
  initReviewsCarousel();
  initTeamSection();
  initFAQ();
  initContactAndFooter();
  initLanguageSwitcher();
  initScrollReveal();
  initMagneticButtons();
  refreshIcons();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", boot);
} else {
  boot();
}
