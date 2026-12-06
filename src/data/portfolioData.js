export const PILLARS = [
  {
    id: "portfolio",
    index: "01",
    label: "Portfolio",
    shortLabel: "Work",
    flapNote: "Stacked folders -> zoom in",
    flapDir: "tl",
  },
  {
    id: "experience",
    index: "02",
    label: "Experience",
    shortLabel: "Exp.",
    flapNote: "Tap a text -> say hi",
    flapDir: "tr",
  },
  {
    id: "education",
    index: "03",
    label: "Education",
    shortLabel: "Edu.",
    flapNote: "Flip my studio cards",
    flapDir: "bl",
  },
  {
    id: "hobbies",
    index: "04",
    label: "Hobbies",
    shortLabel: "Shelf",
    flapNote: "Pull a book off the shelf",
    flapDir: "br",
  },
];

export const DISCIPLINES = [
  {
    id: "featured",
    label: "Featured Selection",
    tabLines: ["FEATURED", "WORK"],
    count: 6,
    tone: "#B1A56B",
    isDark: false,
    tabPos: "12%",
    insetLeft: "0%",
    marginNote: "Best starting point — 6 flagship projects across physical + digital.",
  },
  {
    id: "product",
    label: "Product & Industrial Design",
    tabLines: ["PRODUCT &", "INDUSTRIAL"],
    count: 5,
    tone: "#66140E",
    isDark: true,
    tabPos: "52%",
    insetLeft: "0%",
    marginNote: "Ergonomics, form exploration, vehicles, ceramics & mechatronics.",
  },
  {
    id: "uiux",
    label: "Digital UI / UX & Systems",
    tabLines: ["UI / UX &", "DIGITAL"],
    count: 3,
    tone: "#F4D4A6",
    isDark: false,
    tabPos: "10%",
    insetLeft: "0%",
    marginNote: "Systems thinking, interaction flows & human-centered AI tools.",
  },
  {
    id: "graphics",
    label: "Graphics, Brand & Game Design",
    tabLines: ["GRAPHICS", "& PLAY"],
    count: 3,
    tone: "#8C0610",
    isDark: true,
    tabPos: "62%",
    insetLeft: "4%",
    marginNote: "Posters, visual merchandising, game design & narrative craft.",
  },
  {
    id: "archive",
    label: "Full Studio Archive (Sem 3–7)",
    tabLines: ["STUDIO", "ARCHIVE"],
    count: 4,
    tone: "#B1A56B",
    isDark: false,
    tabPos: "26%",
    insetLeft: "0%",
    marginNote: "Foundational CAD, CAE, DMC & semester explorations.",
  },
];

export const PROJECTS = [
  {
    slug: "vehicle-design-concept",
    title: "Urban Micro-Mobility Concept",
    subject: "Vehicle Design",
    semester: "Sem 06",
    discipline: "product",
    featured: true,
    sketchType: "vehicle",
    tagline: "Human-centered mobility form study paired with a full-scale graphic poster series.",
    role: "Industrial & Form Designer",
    duration: "10 Weeks",
    tools: ["Procreate", "Blender / Rhino", "Sketch Modeling", "Poster Layout"],
    overview:
      "An industrial vehicle design exploration focusing on approachable urban proportions, intuitive rider ergonomics, and tactile material storytelling — unified with an exhibition-grade graphic poster narrative.",
    problem:
      "Compact urban commuters often look aggressively utilitarian or overly futuristic, intimidating everyday riders rather than inviting effortless daily use.",
    process: [
      "Thumbnails & silhouette studies in Procreate exploring soft-geometric shells and friendly headlight expressions.",
      "Ergonomic buck measurements and 1:5 scale physical form validation.",
      "Final surface refinement, studio photography, and a 10x refined exhibition poster tying the graphic language directly to the vehicle form.",
    ],
    outcome:
      "Delivered a cohesive physical-meets-graphic showcase demonstrating full industrial form craft alongside brand-level visual presentation.",
    externalLinks: [
      { label: "Full Process PDF (Slot)", href: "#add-pdf-link", kind: "pdf" },
      { label: "Figma Board (Slot)", href: "#add-figma-link", kind: "figma" },
    ],
  },
  {
    slug: "advanced-ui-ux-system",
    title: "Tactile Companion App Experience",
    subject: "Advanced UI / UX",
    semester: "Sem 04",
    discipline: "uiux",
    featured: true,
    sketchType: "ui",
    tagline: "Reducing digital friction through calm visual hierarchy and playful micro-feedback.",
    role: "Lead Product & Interaction Designer",
    duration: "8 Weeks",
    tools: ["Figma", "Interactive Prototyping", "User Interviews", "Usability Testing"],
    overview:
      "A digital product redesign translating physical mental models into an intuitive mobile interface — designed so every tap feels clear, intentional, and emotionally warm.",
    problem:
      "Users reported feeling overwhelmed by dense dashboards and sterile flows that offered no clarity on what to do next.",
    process: [
      "Mapped user pain points through structured interviews and rapid paper-wireframe sprints.",
      "Tested three navigation mental models before converging on a progressive disclosure flow.",
      "Crafted interactive Figma prototypes with thoughtful micro-states and clear empty states.",
    ],
    outcome:
      "Cut task-completion steps by 40% during peer usability sessions while earning standout feedback on visual clarity.",
    externalLinks: [
      { label: "Interactive Figma Prototype (Slot)", href: "#add-figma-link", kind: "figma" },
      { label: "Case Deck PDF (Slot)", href: "#add-pdf-link", kind: "pdf" },
    ],
  },
  {
    slug: "ai-in-design-workflow",
    title: "Co-Creative AI Product Tool",
    subject: "AI in Design",
    semester: "Sem 05",
    discipline: "uiux",
    featured: true,
    sketchType: "ai",
    tagline: "Bridging physical product ideation and intelligent digital assistance without losing human craft.",
    role: "Product & UX Designer",
    duration: "6 Weeks",
    tools: ["Figma", "Prompt Prototyping", "Systems Mapping", "Sketching"],
    overview:
      "Explores how AI tools can act as a quiet studio assistant for designers — helping organize messy research and iterate constraints while keeping the designer's hand in control.",
    problem:
      "Most AI design interfaces spit out finished-looking screens that bypass creative intent and leave designers fighting generic templates.",
    process: [
      "Audited how industrial and digital designers transition from rough Procreate sketches to structured specs.",
      "Designed a 'sketch-first, prompt-second' interaction canvas with controllable variation sliders.",
      "Validated with studio peers to confirm faster early divergence without aesthetic homogenization.",
    ],
    outcome:
      "Produced a hybrid Product + UI/UX case study showcasing both interaction architecture and human-centered AI ethics.",
    externalLinks: [
      { label: "Figma Case Study (Slot)", href: "#add-figma-link", kind: "figma" },
    ],
  },
  {
    slug: "mechatronics-interactive-object",
    title: "Responsive Desk Object",
    subject: "Mechatronics",
    semester: "Sem 05",
    discipline: "product",
    featured: true,
    sketchType: "mech",
    tagline: "A tangible physical product blending sensors, motion, and approachable enclosure design.",
    role: "Product Designer & Hardware Prototyper",
    duration: "8 Weeks",
    tools: ["Arduino / Sensors", "CAD Enclosure", "Physical Prototyping", "User Testing"],
    overview:
      "Designed and built a working electro-mechanical product prototype that communicates state through gentle physical motion instead of noisy phone notifications.",
    problem:
      "Screen fatigue makes digital alerts easy to ignore or stressful to acknowledge during deep studio work.",
    process: [
      "Sketched kinetic feedback idioms inspired by analog desk toys and mechanical switches.",
      "Breadboarded sensor-to-servo interactions and tuned easing speeds so movement felt organic, not robotic.",
      "Engineered a clean, snap-fit enclosure housing all electronics cleanly.",
    ],
    outcome:
      "Functioning physical prototype demonstrating end-to-end hardware + interaction design fluency.",
    externalLinks: [
      { label: "Documentation PDF (Slot)", href: "#add-pdf-link", kind: "pdf" },
    ],
  },
  {
    slug: "game-design-world",
    title: "Playful Tabletop-to-Screen Game",
    subject: "Game Design",
    semester: "Sem 03",
    discipline: "graphics",
    featured: true,
    sketchType: "game",
    tagline: "Mechanics, tactile rules, and illustrated visual worldbuilding built for instant replayability.",
    role: "Game & Visual Designer",
    duration: "6 Weeks",
    tools: ["Procreate", "Playtesting", "Graphic Systems", "Card & Board Craft"],
    overview:
      "A fast-paced playful game combining clever physical/visual mechanics with witty editorial illustration — proving playfulness can still be tightly structured.",
    problem:
      "Many indie games bury their fun under ten minutes of rules explanation.",
    process: [
      "Iterated through 5 paper playtest cycles to trim rules down to a 60-second teach.",
      "Illustrated custom iconography and tactile card layouts so players read board state intuitively.",
    ],
    outcome:
      "High-energy group playtests and a complete illustrated asset kit spanning Product + Graphics.",
    externalLinks: [
      { label: "Playtest Deck (Slot)", href: "#add-pdf-link", kind: "pdf" },
    ],
  },
  {
    slug: "ceramics-tactile-vessels",
    title: "Tactile Ceramic Form Study",
    subject: "Ceramics",
    semester: "Sem 07",
    discipline: "product",
    featured: true,
    sketchType: "ceramics",
    tagline: "Exploring hand-feel, weight distribution, and organic surface rhythm in clay.",
    role: "Product & Material Designer",
    duration: "5 Weeks",
    tools: ["Wheel & Hand-Building", "Glaze Tests", "Form Drawing", "Studio Photography"],
    overview:
      "A hands-on material study investigating how subtle curvature, lip thickness, and raw-vs-glazed contrast guide how a hand naturally holds an everyday vessel.",
    problem:
      "Digital CAD forms can easily lose touch with physical weight and tactile warmth unless grounded in real material craft.",
    process: [
      "Created iterative silhouette studies and hand-pinched grip tests.",
      "Tested contrasting matte and satin textures to cue thumb placement subtly.",
    ],
    outcome:
      "A cohesive family of fired vessels that directly informs my tactile approach to both industrial and digital products.",
    externalLinks: [
      { label: "Photo Gallery (Slot)", href: "#add-gallery-link", kind: "figma" },
    ],
  },
  {
    slug: "pdd-product-development",
    title: "Product Design & Development (PDD)",
    subject: "PDD Studio",
    semester: "Sem 05",
    discipline: "product",
    featured: false,
    sketchType: "pdd",
    tagline: "End-to-end industrial product workflow from user ethnography to manufacturable CAD.",
    role: "Industrial Designer",
    duration: "12 Weeks",
    tools: ["User Research", "SolidWorks / CAD", "Mockups", "CMF"],
    overview:
      "Comprehensive studio project balancing real-world manufacturing constraints, assembly logic, and everyday human ergonomics.",
    problem: "Placeholder slot ready for your Sem 5 Industrial Design PDD submission details.",
    process: [
      "Field research & ergonomic opportunity framing.",
      "Concept sketching, blue-foam form testing, and CMF specification.",
    ],
    outcome: "Ready to drop in your PDD classroom photos & final renders.",
    externalLinks: [{ label: "Classroom PDF (Slot)", href: "#add-pdf-link", kind: "pdf" }],
  },
  {
    slug: "visual-merchandising-display",
    title: "Spatial Visual Merchandising",
    subject: "Visual Merchandising",
    semester: "Sem 05",
    discipline: "graphics",
    featured: false,
    sketchType: "merch",
    tagline: "Translating brand storytelling into physical retail touchpoints and spatial focal points.",
    role: "Spatial & Visual Designer",
    duration: "5 Weeks",
    tools: ["Spatial Sketching", "Display Mockups", "Graphic Signage"],
    overview:
      "Designed a modular spatial display concept that draws passersby in through clear sightlines, layered depth, and cohesive print graphics.",
    problem: "Retail displays often clutter products instead of framing a memorable visual hook.",
    process: [
      "Mapped eye-level sightlines and customer circulation paths.",
      "Built scaled graphic-and-structure mockups to test lighting and hierarchy.",
    ],
    outcome: "Ready for your Figma link and final visual merchandising renders.",
    externalLinks: [{ label: "Figma Link (Slot)", href: "#add-figma-link", kind: "figma" }],
  },
  {
    slug: "marketing-brand-graphics",
    title: "Brand Narrative & Campaign",
    subject: "Marketing Fundamentals",
    semester: "Sem 05",
    discipline: "graphics",
    featured: false,
    sketchType: "brand",
    tagline: "Positioning a product concept through cohesive graphic systems and audience-first messaging.",
    role: "Product & Brand Designer",
    duration: "5 Weeks",
    tools: ["Figma", "Brand Strategy", "Typography", "Packaging"],
    overview:
      "Combined product positioning with crisp editorial graphics, packaging mockups, and campaign storytelling.",
    problem: "Even great physical products struggle to connect without a clear, honest brand voice.",
    process: [
      "Defined target audience personas and product narrative pillars.",
      "Built visual identity touchpoints across print and digital.",
    ],
    outcome: "Ready for ISA/ESA visuals and your Figma link.",
    externalLinks: [{ label: "Figma Link (Slot)", href: "#add-figma-link", kind: "figma" }],
  },
  {
    slug: "hfd-human-factors",
    title: "Human Factors & Ergonomics Study",
    subject: "HFD",
    semester: "Sem 04",
    discipline: "product",
    featured: false,
    sketchType: "hfd",
    tagline: "Anthropometric testing and comfort-driven physical product refinement.",
    role: "Product Researcher & Designer",
    duration: "6 Weeks",
    tools: ["Anthropometrics", "Foam Prototyping", "Observation"],
    overview:
      "Hands-on human factors study evaluating grip posture, repetitive strain, and intuitive affordances.",
    problem: "Everyday handheld objects often assume an 'average' hand that barely exists.",
    process: [
      "Measured grip variations across diverse participants.",
      "Iterated quick physical mockups to optimize weight balance and tactile cues.",
    ],
    outcome: "Ready for your Sem 4 HFD photos and testing sheets.",
    externalLinks: [{ label: "Process Photos (Slot)", href: "#add-pdf-link", kind: "pdf" }],
  },
  {
    slug: "disi-systems-interaction",
    title: "Design for Interactive Systems (DISI)",
    subject: "DISI",
    semester: "Sem 06",
    discipline: "uiux",
    featured: false,
    sketchType: "ui",
    tagline: "Connecting physical context with responsive digital touchpoints.",
    role: "Systems & Interaction Designer",
    duration: "8 Weeks",
    tools: ["Figma", "Service Blueprinting", "Prototyping"],
    overview:
      "Mapped end-to-end user touchpoints across physical and digital moments to eliminate handoff friction.",
    problem: "Placeholder slot ready for your Sem 6 DISI Figma deck.",
    process: [
      "System journey mapping and stakeholder interviews.",
      "Interactive screen and touchpoint validation.",
    ],
    outcome: "Ready to drop in your DISI project visuals.",
    externalLinks: [{ label: "Figma Group Deck (Slot)", href: "#add-figma-link", kind: "figma" }],
  },
  {
    slug: "archive-cae-dss-dmc",
    title: "CAD, CAE, DSS & Studio Archive",
    subject: "Sem 03–06 Explorations",
    semester: "Archive",
    discipline: "archive",
    featured: false,
    sketchType: "archive",
    tagline: "Design & Manufacturing (DMC), CAE in PD, DSS & PDS technical foundations.",
    role: "Product Design Student",
    duration: "Ongoing",
    tools: ["CAD / CAE", "DFM", "Technical Drawings", "Material Studies"],
    overview:
      "A tidy archival drawer holding technical product studies — Design for Manufacturing (DMC), CAE stress/form simulations, Design Systems Studio (DSS), and PDS projects.",
    problem:
      "Keeping 18+ college projects on the front page creates clutter; tucking foundational technical studies here keeps the main shelf focused while proving depth.",
    process: [
      "Grouped Sem 3–6 technical deliverables cleanly by subject.",
      "Ready to expand with individual Canva/PDF links and college studio photos.",
    ],
    outcome: "Gives design engineers & hiring managers quick proof of technical rigor without overwhelming the core portfolio.",
    externalLinks: [{ label: "Archive Folder (Slot)", href: "#add-pdf-link", kind: "pdf" }],
  },
];

export const CHAT_PROMPTS = [
  {
    id: "work-history",
    question: "Where have you worked?",
    reply: `Product Strategy Intern
O A K T R E E
10’ January – 10' March 2025
• Researched, tested, and benchmarked The Only Chair from patent history to live MVP, compiled competitive analysis and presented findings to shape the product's direction.

Design Research Intern
K A Y U L I V I N G
16' July – 31' August 2025
• Led design research and concept development for furniture and lifestyle projects.
• Created visual content, presentations, catalogues and marketing assets aligned with brand identity. Directed product photoshoots and coordinated across teams from concept to delivery.

Graphic Design Intern
WAGWAN · Startup company
21' May – 21' July 2025
• Designed graphics and campaign creatives for social media and brand communication.
• Maintained brand consistency across deliverables, incorporating feedback throughout.

Exhibition & Event Design Intern
B E N G A L U R U   H A B B A
12' December – 18' January 2025
• Researched and developed concepts for cultural exhibition experiences.
• Designed artifacts, motifs, and badges from historical references; assisted in physical installation.

Bidriware | Craft Documentation & Field Research
14' June - 29' July 2026
• Conducted field research in Bidar, Karnataka, documenting the traditional Bidriware craft through artisan interactions, interviews, and first-hand observation.
• Studied its cultural and historical context, material exploration, traditional production techniques, and the challenges faced by practising artisans.

Marketing Head
P L A T E   N E X T D O O R · U S - B a s e d c o m p a n y
26' April – 26' May 2021
• Scaled brand visibility and revenue for the company through targeted digital campaigns, blog content, and strategic marketing initiatives.

Founder
B R O W N
2023 – Present
• Built a collegiate baking business; Single-handedly conceptualised and executed all brand strategy, poster design, and marketing for Brown, selling out every stall at events of 3,000+ attendees.

Volunteer
R E A P   B E N E F I T
• Participated in community-led cleanup drives and contributed to solving localised civic issues, including infrastructure repairs and resource optimisation initiatives.

Founder
Y U M N U T
• Founded and ran a small-batch peanut butter business at age 14, production, packaging, and sales independently managed`,
    experiences: [
      {
        role: "Product Strategy Intern",
        company: "O A K T R E E",
        dates: "10’ January – 10' March 2025",
        bullets: [
          "Researched, tested, and benchmarked The Only Chair from patent history to live MVP, compiled competitive analysis and presented findings to shape the product's direction.",
        ],
      },
      {
        role: "Design Research Intern",
        company: "K A Y U L I V I N G",
        dates: "16' July – 31' August 2025",
        bullets: [
          "Led design research and concept development for furniture and lifestyle projects.",
          "Created visual content, presentations, catalogues and marketing assets aligned with brand identity. Directed product photoshoots and coordinated across teams from concept to delivery.",
        ],
      },
      {
        role: "Graphic Design Intern",
        company: "WAGWAN · Startup company",
        dates: "21' May – 21' July 2025",
        bullets: [
          "Designed graphics and campaign creatives for social media and brand communication.",
          "Maintained brand consistency across deliverables, incorporating feedback throughout.",
        ],
      },
      {
        role: "Exhibition & Event Design Intern",
        company: "B E N G A L U R U\u00A0\u00A0\u00A0H A B B A",
        dates: "12' December – 18' January 2025",
        bullets: [
          "Researched and developed concepts for cultural exhibition experiences.",
          "Designed artifacts, motifs, and badges from historical references; assisted in physical installation.",
        ],
      },
      {
        role: "Bidriware | Craft Documentation & Field Research",
        company: "",
        dates: "14' June - 29' July 2026",
        bullets: [
          "Conducted field research in Bidar, Karnataka, documenting the traditional Bidriware craft through artisan interactions, interviews, and first-hand observation.",
          "Studied its cultural and historical context, material exploration, traditional production techniques, and the challenges faced by practising artisans.",
        ],
      },
      {
        role: "Marketing Head",
        company: "P L A T E\u00A0\u00A0\u00A0N E X T D O O R · U S - B a s e d c o m p a n y",
        dates: "26' April – 26' May 2021",
        bullets: [
          "Scaled brand visibility and revenue for the company through targeted digital campaigns, blog content, and strategic marketing initiatives.",
        ],
      },
      {
        role: "Founder",
        company: "B R O W N",
        dates: "2023 – Present",
        bullets: [
          "Built a collegiate baking business; Single-handedly conceptualised and executed all brand strategy, poster design, and marketing for Brown, selling out every stall at events of 3,000+ attendees.",
        ],
      },
      {
        role: "Volunteer",
        company: "R E A P\u00A0\u00A0\u00A0B E N E F I T",
        dates: "",
        bullets: [
          "Participated in community-led cleanup drives and contributed to solving localised civic issues, including infrastructure repairs and resource optimisation initiatives.",
        ],
      },
      {
        role: "Founder",
        company: "Y U M N U T",
        dates: "At age 14",
        bullets: [
          "Founded and ran a small-batch peanut butter business at age 14, production, packaging, and sales independently managed",
        ],
      },
    ],
    marginNote: null,
    sticker: null,
  },
  {
    id: "skills",
    question: "What are your skills?",
    reply:
      "Leadership & Collaboration\nCommunication\nProblem Solving\nAdaptability\nTime Management\nAttention to Detail",
    skills: [
      "Leadership & Collaboration",
      "Communication",
      "Problem Solving",
      "Adaptability",
      "Time Management",
      "Attention to Detail",
    ],
    marginNote: null,
    sticker: null,
  },
];

export const EDUCATION_CARDS = [
  {
    id: "card-1",
    index: "CARD 01 / 03",
    era: "2010 – 2020",
    title: "Sri Kumaran Children's Home",
    subtitle: "Schooling · 2010–2020",
    highlights: [],
    doodleNote: null,
  },
  {
    id: "card-2",
    index: "CARD 02 / 03",
    era: "2021 – 2023",
    title: "JAIN (Deemed-to-be University)",
    subtitle: "Pre-University · 2021–2023",
    highlights: [],
    doodleNote: null,
  },
  {
    id: "card-3",
    index: "CARD 03 / 03",
    era: "2023 – 2027",
    title: "PES University",
    subtitle: "B.Des, Product Design · 2023–2027",
    highlights: [
      "Distinction certificate · Issued by PES University in Sem 3 | SGPA: 8.04",
      "C.N.R Scholarship · Issued by PES University in Sem 5 | SGPA: 9.32",
      "C.N.R Scholarship · Issued by PES University in Sem 6 | SGPA: 9.27",
    ],
    doodleNote: null,
  },
];

export const BOOKSHELF_ITEMS = [
  {
    slug: "brown-founder-baker",
    spineTitle: "BROWN — BAKER",
    spineTag: "01",
    height: 225,
    width: 52,
    tone: "#8C0610",
    isDark: true,
    category: "Founder & Baker",
    spreadTitle: "Brown — Founder & Baker",
    paragraphs: [
      "What began as a childhood hobby gradually grew into a small business of my own. I took my first big leap during my first year of college, preparing nearly 200 cookies from scratch for a collegiate stall which was a scale I'd never attempted before. With no prior business experience, I handled everything from recipe development and production to marketing and sales.",
      "Selling out at my first event gave me the confidence to take Brown further. What followed was repeat success at college events, custom orders for friends, family and special occasions, and customers who went out of their way to find me after that first stall. Brown has since become an ongoing venture that lets me bring together my love for baking, experimentation and building something of my own.",
    ],
    photoSlot: "Cookies, recipe trials & collegiate stall photo slot",
    scribble: "From childhood hobby to sold-out stalls.",
  },
  {
    slug: "basketball",
    spineTitle: "BASKETBALL",
    spineTag: "02",
    height: 205,
    width: 46,
    tone: "#B1A56B",
    isDark: false,
    category: "Semi-Pro Athletics",
    spreadTitle: "Basketball",
    paragraphs: [
      "I started playing basketball in ninth grade, and what began as an interest gradually became a big part of my life. From playing casually to joining clubs, captaining my team and eventually representing my university at a semi-professional level, basketball has given me a strong sense of belonging. Being part of different teams taught me to understand people, adapt to different personalities and work towards a shared goal. It's a space I've always felt comfortable growing in.",
    ],
    photoSlot: "Team jersey, games & captaincy photo slot",
    scribble: "Captaining, competing & team chemistry.",
  },
  {
    slug: "riding",
    spineTitle: "RIDING",
    spineTag: "03",
    height: 190,
    width: 42,
    tone: "#66140E",
    isDark: true,
    category: "Continental GT 650",
    spreadTitle: "Riding",
    paragraphs: [
      "At twelve, I made my dad promise to buy me a bike when i was older. He kept his word, and  for my 20th birthday I became the owner of my own Continental GT 650. I've been riding ever since.",
    ],
    photoSlot: "Continental GT 650 & open road photo slot",
    scribble: "A promise kept at twenty.",
  },
  {
    slug: "dancing",
    spineTitle: "DANCING",
    spineTag: "04",
    height: 210,
    width: 48,
    tone: "#B1A56B",
    isDark: false,
    category: "Community & Freestyle",
    spreadTitle: "Dancing",
    paragraphs: [
      "I've been dancing since I was around nine, exploring different styles along the way. My love for dance eventually grew beyond just performing. Around the age of 14–15, after being involved with Reap Benefit and its social initiatives, I started informal dance classes of my own, teaching neighbourhood and underprivileged children in my area. I've always enjoyed building little communities around things I love, and dance became one of the first ways I explored that. Today, I still gravitate towards freestyle and hip-hop.",
    ],
    photoSlot: "Freestyle workshops & neighbourhood classes photo slot",
    scribble: "Teaching, building community & hip-hop.",
  },
  {
    slug: "digital-sketching",
    spineTitle: "DIGITAL SKETCHING",
    spineTag: "05",
    height: 230,
    width: 54,
    tone: "#F4D4A6",
    isDark: false,
    category: "Procreate Visual Language",
    spreadTitle: "Digital Sketching",
    paragraphs: [
      "What began as an extension of my college design projects gradually became something I explored for fun. During my internship at Wagwan, I was encouraged to experiment with Procreate, playing with forms, motion and compositions to develop my own visual language.",
    ],
    photoSlot: "Procreate form studies & doodle sheets slot",
    scribble: "Forms, motion & personal visual language.",
  },
  {
    slug: "ceramics",
    spineTitle: "CERAMICS",
    spineTag: "06",
    height: 200,
    width: 46,
    tone: "#8C0610",
    isDark: true,
    category: "Studio Pottery & Clay",
    spreadTitle: "Ceramics",
    paragraphs: [
      "My college ceramics class turned into a much deeper interest than I anticipated. I love the process of working with clay, manipulating it into forms and losing track of time in the studio. It's one of the few activities that completely quietens my mind, and something I've considered pursuing further.",
    ],
    photoSlot: "Studio clay work & pottery forms photo slot",
    scribble: "Losing track of time in the studio.",
  },
  {
    slug: "strength-training",
    spineTitle: "STRENGTH TRAINING",
    spineTag: "07",
    height: 220,
    width: 50,
    tone: "#66140E",
    isDark: true,
    category: "Physical Discipline & Clarity",
    spreadTitle: "Strength Training",
    paragraphs: [
      "Having grown up playing sports, physical activity has always been an important part of my routine. When college gradually took me away from competitive sports, I realised how much I missed having that physical outlet. Strength training became a natural transition, keeping me active, mentally clear and accountable to myself.",
    ],
    photoSlot: "Daily training, accountability & gym photo slot",
    scribble: "Staying active, clear & accountable.",
  },
];

export const TEAR_OFF_STRIPS = [
  {
    id: "resume",
    label: "RESUME PDF",
    sub: "Download CV",
    tone: "#B1A56B",
    isDark: false,
    actionType: "toast",
    toastText: "Resume slot ready! Drop your PDF into /public/resume.pdf.",
  },
  {
    id: "email",
    label: "COPY EMAIL",
    sub: "raaga@studio.design",
    tone: "#8C0610",
    isDark: true,
    actionType: "copy",
    value: "raaga@studio.design",
    toastText: "Email copied to clipboard! (Replace with your real address)",
  },
  {
    id: "phone",
    label: "CONTACT NUMBER",
    sub: "+91 ••••• •••••",
    tone: "#B36C60",
    isDark: true,
    actionType: "copy",
    value: "+91 98765 43210",
    toastText: "Contact number copied to clipboard! (Ready for your real number)",
  },
  {
    id: "linkedin",
    label: "LINKEDIN",
    sub: "/in/raaga-design",
    tone: "#F4D4A6",
    isDark: false,
    actionType: "link",
    href: "https://linkedin.com",
    toastText: "Opening LinkedIn slot...",
  },
  {
    id: "behance",
    label: "BEHANCE",
    sub: "Case Studies",
    tone: "#66140E",
    isDark: true,
    actionType: "link",
    href: "https://behance.net",
    toastText: "Opening Behance slot...",
  },
];
