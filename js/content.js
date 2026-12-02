/* FARESI GROUP — Site content and configuration (edit contact details, services, projects here) */

const CONFIG = {
  whatsapp: "201152830940",
  email: "faresigroupeg@gmail.com",
  socials: {
    Instagram: "https://www.instagram.com/faresigroup_/",
    Facebook: "https://www.facebook.com/profile.php?id=61595323613870",
    TikTok: "",
    LinkedIn: "",
    YouTube: ""
  }
};
// whatsapp: digits with country code, e.g. "20xxxxxxxxxx"
const SERVICES = [
  {
    t: "Photography",
    s: "We create professional visual content for brands, businesses, and commercial projects.",
    l: [
      "Product Photography",
      "Food & Beverage Photography",
      "Restaurant & Café Photography",
      "Business & Brand Photography",
      "Promotional Photography",
      "Professional Photos for Social Media and Advertising Campaigns"
    ],
    h: "We focus on capturing high-quality images that showcase products, highlight details, and present brands in the best possible way."
  },
  {
    t: "Video Editing",
    s: "We transform raw footage into engaging, professional videos designed to communicate your message and capture attention.",
    l: [
      "Promotional & Commercial Videos",
      "Reels and Short-Form Content",
      "Product Showcase Videos",
      "Social Media Video Editing",
      "Professional Color Grading",
      "Sound Design & Audio Synchronization",
      "Motion Graphics & Visual Effects",
      "Transitions, Typography & Visual Enhancements"
    ],
    h: "From raw footage to the final export, we make every frame serve a purpose."
  },
  {
    t: "Graphic Design",
    s: "We design creative and professional visuals that give brands a strong and consistent visual identity.",
    l: [
      "Advertising Posters",
      "Promotional Designs",
      "Social Media Posts",
      "Product & Offer Designs",
      "Marketing Campaign Creatives",
      "Banners & Promotional Materials",
      "Visual Branding & Graphic Elements"
    ],
    h: "Every design is created to communicate clearly, attract attention, and support your brand's marketing goals."
  },
  {
    t: "Media Buying & Digital Marketing",
    s: "We plan, manage, and optimize paid advertising campaigns to help businesses reach the right audience and achieve measurable results.",
    l: [
      "Facebook & Instagram Ads",
      "Meta Ads Campaign Management",
      "Audience Targeting & Research",
      "Advertising Strategy & Campaign Planning",
      "Lead Generation Campaigns",
      "Brand Awareness Campaigns",
      "Campaign Monitoring & Optimization",
      "Advertising Performance Analysis"
    ],
    h: "We believe successful marketing isn't about spending more money. It's about spending smarter.",
    n: "Our marketing philosophy: Lower cost. Maximum results. Our strategy focuses on reducing unnecessary advertising costs, reaching the right audience, optimizing campaign performance, and achieving the highest possible results within the available budget. Your budget matters. Every campaign should deliver value."
  }
];
// Reels: leave src empty to show a COMING SOON placeholder. To publish a Reel, set src (e.g. "assets/video/reel-1.mp4") and optionally poster.
const REELS = [
  { src: "", poster: "" },
  { src: "", poster: "" },
  { src: "", poster: "" },
  { src: "", poster: "" }
];
const STEPS = [
  [
    "Understand",
    "We learn about your business, objectives, target audience, requirements and challenges before deciding which services are appropriate."
  ],
  [
    "Plan",
    "We identify the relevant services and set a marketing or creative direction aligned with the project's objectives."
  ],
  [
    "Organise",
    "We organise the ideas, content, designs, campaign materials and deliverables according to the agreed scope."
  ],
  [
    "Execute",
    "We carry out the agreed work, keeping it consistent with the project's requirements and objectives."
  ],
  [
    "Review",
    "We review the completed deliverables and, where campaign or project data is available, evaluate performance."
  ]
];
const PROJECTS = [
  {
    tag: "CLIENT PROJECT",
    name: "HEROES ACADEMY",
    d: "A martial arts academy based in Helwan, Egypt. FARESI GROUP designed and developed the academy's official website and provides dedicated content photography, video production, social media management, and marketing services.",
    img: "assets/images/heroes-academy.webp",
    alt: "Heroes Academy boxing ring with branded walls",
    url: "https://gstarmediaeg.github.io/HeroesAcademy/",
    cls: "ph1"
  },
  {
    tag: "THE SNAKE",
    name: "Hossam Mohamed",
    d: "An Egyptian graphic designer.",
    img: "assets/images/the-snake.webp",
    alt: "The Snake — portfolio website of Hossam Mohamed, creative designer and visual artist",
    url: "https://gstarmediaeg.github.io/The-Snake/#hero"
  }
];
const WHY = [
  [
    "Integrated services",
    "We bring marketing, creative services and selected digital solutions together, with front-end website services to complement them."
  ],
  [
    "Objective-led planning",
    "We consider your business objectives and audience needs when planning every project."
  ],
  [
    "Goal-based campaigns",
    "Marketing strategy and paid advertising are organised around the campaign goals we agree with you."
  ],
  [
    "Design and video",
    "Graphic design and video editing support your brand communication and promotional activities."
  ],
  [
    "Organised presence",
    "Social media management and creative planning keep your presence organised and tie content ideas to marketing objectives."
  ],
  [
    "Realistic expectations",
    "Deliverables depend on your requirements and the agreed scope. We keep communication clear and expectations realistic."
  ]
];
