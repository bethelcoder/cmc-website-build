import { CONTACT_INFO } from "@/data/siteData";
import { assetPath } from "@/lib/assetPath";

const emailAbout = (subject: string) =>
  `mailto:${CONTACT_INFO.email}?subject=${encodeURIComponent(subject)}`;

export interface FaqItem {
  id: string;
  title: string;
  paragraphs: string[];
  details?: string[];
  buttonLabel?: string;
  buttonHref?: string;
}

export interface GiveTowardsCard {
  id: string;
  title: string;
  titleBreak?: [string, string];
  description: string;
  paragraphs?: string[];
  learnMoreHref: string;
  giveHref: string;
  maskSvg: string;
  image: string;
  cardClass: string;
  parentClass: string;
  imgFitClass?: string;
}

export interface StatementGroup {
  id: string;
  headingLines: string[];
  items: { id: string; title: string; paragraphs: string[] }[];
}

export interface ConnectCard {
  id: string;
  title: string;
  description: string;
  buttonLabel: string;
  buttonHref: string;
}

export interface DraggableImageItem {
  id: string;
  src: string;
  alt: string;
  className: string;
}

// =========================================================
// /give DATA
// =========================================================
export const GIVE_INTRO = {
  heading: "Thank you for investing into the lives of others",
  description:
    "If you’d like to donate to SOUL Church, whether as a one-off or by setting up regular giving, you’re in the right place. We’re so thankful for your support – you’re part of something life-changing!",
  buttonLabel: "give online",
  buttonHref: "https://soul.churchsuite.com/donate/",
};

export const GIVE_FAQS: FaqItem[] = [
  {
    id: "uk-standing-orders",
    title: "UK Standing orders and bank transfers",
    paragraphs: [
      "Setting up a standing order means there are no transaction fees, it's easy to set up with your bank, just use the account details provided and your Giving Number [if applicable] as the reference.",
    ],
    details: [
      "Banking Details",
      "Account Name: SOUL Church Ltd",
      "Sort Code: 20-62-53",
      "Account Number: 53967565",
      "Iban: GB55BUKB20625353967565S",
      "SWIFTBIC: BUKBGB22",
      "Reference: Your Giving Number [if applicable]",
    ],
  },
  {
    id: "uk-gift-aid",
    title: "UK Gift Aid",
    paragraphs: [
      "Boost your donation by 25p of Gift Aid for every £1 you donate. If you are a UK taxpayer, you can register for Gift Aid, please contact us via email with your details below:",
    ],
    buttonLabel: "finance@soulchurch.com",
    buttonHref: "mailto:finance@soulchurch.com",
  },
  {
    id: "us-donors",
    title: "US Donors",
    paragraphs: [
      "For a tax-efficient way to give, please click the button below.",
    ],
    buttonLabel: "Click here",
    buttonHref:
      "https://portal.trustbridgeglobal.com/public/donate?id=0e3f5b740d3e9c62e937dbaa12f7eced80a91504",
  },
];

export const GIVE_TOWARDS_CARDS: GiveTowardsCard[] = [
  {
    id: "soul-church",
    title: "Give to SOUL Church",
    titleBreak: ["Give to", "SOUL Church"],
    description:
      "We love the people of our city and we aim to keep our doors open at least five days a week. We have toddler groups, wellbeing groups, friendship groups and study groups among others. Church is so much more than a Sunday service. Thanks for your support!",
    learnMoreHref: "#other-ways-to-give",
    giveHref: "https://soul.churchsuite.co.uk/donate/",
    maskSvg: assetPath("/images/give-towards-mask-2.svg"),
    image: assetPath("/images/church-life-hero-img.webp"),
    cardClass: "is-3",
    parentClass: "is-1",
  },
  {
    id: "our-new-home",
    title: "Our new home",
    description:
      "We’re building a home for the people of Norwich, where everyone is welcome. It will be a valuable community asset as well as the place we gather as a church. There will be a nursery, soft play, a café, meeting rooms, our social supermarket, sports facilities, and plenty more.",
    learnMoreHref: "https://our-new-home.webflow.io/",
    giveHref: "https://soul.churchsuite.com/donate/?fund=64.",
    maskSvg: assetPath("/images/give-towards-mask-1.svg"),
    image: assetPath("/images/soul-church-new-build-2.webp"),
    cardClass: "is-2",
    parentClass: "is-2",
  },
  {
    id: "soul-foundation",
    title: "Soul Foundation",
    description: "",
    paragraphs: [
      "We support a number of initiatives in Norwich and further afield, feeding the homeless, offering education and medicine to those overseas, and so much more, as well as running a social supermarket from our church site.",
      "You can find out more about these initiatives on our dedicated SOUL Foundation site. Together, we can change lives!",
    ],
    learnMoreHref: "https://www.soulfoundation.org.uk/",
    giveHref: "https://www.stewardship.org.uk/partners/20304119",
    maskSvg: assetPath("/images/give-towards-mask-2.svg"),
    image: assetPath("/images/get-towards-img-01.jpg"),
    cardClass: "is-1",
    parentClass: "is-3",
    imgFitClass: "fit-top-left",
  },
];

// =========================================================
// /connect DATA
// =========================================================
export const CONNECT_VIDEO_CONTENT = {
  heading: "Grace grows when we share it.",
  description:
    "Be part of the Charis family – join a home cell, serve on a team and get connected today.",
  // The transcript below belongs to the current video. Replace them together.
  transcriptLabel: "transcript",
  transcript:
    "Church is a really great place to gather and to meet with people, but it can be easy to get lost in the crowd. And what matters to us here at SOUL Church is that you find your people. Here on our connect page, there are two great ways that you can get involved. We have our groups and we have our dream team. Our groups are Bible study groups or interest groups that happen across the week in various areas of our city. And a great opportunity for you to find some small group community and get into the word of God. And then our dream team. Maybe you have some time, some skill set, some expertise that you really want to devote towards helping to build church. Well, check out this page. We'd love to have you as part of our dream team. And if there's anything that we can do, our team would love to help you find your place.",
  thumbnail: assetPath("/images/charis/connect-video.webp"),
  vimeoEmbedUrl:
    "https://player.vimeo.com/video/805517824?h=035e867e66&badge=0&autopause=0&player_id=0&app_id=58479&autoplay=1",
};

export const CONNECT_NEW_HERE_CARDS: ConnectCard[] = [
  {
    id: "first-sunday",
    title: "First Sunday",
    description:
      "Joining us for the first time? Our main service starts at 10am. Here's what to expect, so you can feel at home from the start.",
    buttonLabel: "plan a visit",
    buttonHref: "/contact-us",
  },
  {
    id: "new-to-faith",
    title: "New to faith",
    description:
      "Just said yes to Jesus, or still asking the big questions? We'd love to pray with you and walk with you as you begin.",
    buttonLabel: "talk to us",
    buttonHref: emailAbout("New to faith"),
  },
  {
    id: "discipleship",
    title: "Discipleship",
    description:
      "Faith is made to grow. Our disciple-making courses help you know Jesus, understand His Word and live it out every day.",
    buttonLabel: "enquire",
    buttonHref: emailAbout("Discipleship courses"),
  },
  {
    id: "bible-academy",
    title: "Bible Academy",
    description:
      "Called to lead, or hungry to go deeper? The Charis NLNS Bible Academy, named after our founders, trains pastors and equips leaders to serve their churches well.",
    buttonLabel: "enquire",
    buttonHref: emailAbout("Charis NLNS Bible Academy"),
  },
];

export const FIND_GROUP_SECTION = {
  heading: ["Find a", "group"] as [string, string],
  description:
    "There's a place for you here. Meet in a home cell on Mondays, join the women on Thursdays or the youth on Fridays, and spend Sunday mornings with the fathers. Come and find your people.",
  buttonLabel: "learn more",
  buttonHref: "/church-culture",
  images: [
    {
      id: "group-1",
      src: assetPath("/images/charis/group-1.webp"),
      alt: "Friends spending time together at church",
      className: "is-1",
    },
    {
      id: "group-2",
      src: assetPath("/images/charis/group-2.webp"),
      alt: "Friends spending time together at church",
      className: "is-2",
    },
    {
      id: "group-3",
      src: assetPath("/images/charis/group-3.webp"),
      alt: "Friends spending time together at church",
      className: "is-3",
    },
  ] as DraggableImageItem[],
};

export const FIND_TEAM_SECTION = {
  heading: ["Find a", "team"] as [string, string],
  description:
    "Serving together is one of the best ways to make friends and put down roots. Whether you love to sing, pray, usher or lend a hand in the community, we'll help you find where your gifts fit.",
  buttonLabel: "join a team",
  buttonHref: emailAbout("Joining a team"),
  images: [
    {
      id: "team-1",
      src: assetPath("/images/charis/team-1.webp"),
      alt: "Volunteers serving at church",
      className: "is-4",
    },
    {
      id: "team-2",
      src: assetPath("/images/charis/team-2.webp"),
      alt: "Volunteers serving at church",
      className: "is-5",
    },
  ] as DraggableImageItem[],
};

// =========================================================
// /about-us DATA
// =========================================================
export const ABOUT_FOUNDERS = {
  heading: "Our Founders",
  paragraphs: [
    "Charis began in Lufule on 2 April 1989 with about 27 people. It was founded by Dr Ndwammbi Lawrence Khorommbi (1949–2003), a teacher and evangelist from Ha-Rabali in Nzhelele, and his wife, Pastor Ndivhuheni Sophie Khorommbi, who passed on in 2023.",
    "Their calling was to build a missionary church that preaches to the whole person, and meets sin, poverty, underdevelopment, ignorance and sickness with the grace of God. That calling lives on in our sister churches across Southern Africa, and in the Charis NLNS Bible Academy, which carries their initials.",
  ],
  image: assetPath("/images/charis/lufule-church.webp"),
  // The church building stands in until we have a photo of the founders.
  imageAlt: "Aerial view of the Charis Missionary Church building in Lufule",
};

export const PRESIDING_PASTOR = {
  heading: "Our Presiding Pastor",
  paragraphs: [
    "Professor A.E. Nesamvuni is our presiding pastor and leads our headquarters in Lufule.",
    "Pastor Denga serves alongside him as General Overseer, and a pastor cares for each of our sister churches across Southern Africa.",
  ],
  image: assetPath("/images/charis/prof-nesamvuni.webp"),
  imageAlt: "Professor A.E. Nesamvuni preaching at Charis Missionary Church",
};

/** Locations and presiding pastors from the church's own documents, with leadership updates from the church. */
export const SISTER_CHURCHES: ConnectCard[] = [
  {
    id: "lufule",
    title: "Lufule",
    description:
      "Our headquarters, and where it all began in 1989. Lufule 1 Village, Thohoyandou, Limpopo. Led by Professor A.E. Nesamvuni, our presiding pastor.",
    buttonLabel: "directions",
    buttonHref: CONTACT_INFO.mapsUrl,
  },
  {
    id: "nzhelele",
    title: "Nzhelele",
    description:
      "Ha-Rabali, Limpopo. Led by Pastor Denga, our General Overseer.",
    buttonLabel: "get in touch",
    buttonHref: emailAbout("Charis Nzhelele"),
  },
  {
    id: "lunungwi",
    title: "Lunungwi",
    description:
      "Lunungwi, Limpopo. Led by Pastor Tshikhudo.",
    buttonLabel: "get in touch",
    buttonHref: emailAbout("Charis Lunungwi"),
  },
  {
    id: "sidou",
    title: "Sidou",
    description:
      "Sidou, Limpopo. Led by Pastor Mulaudzi.",
    buttonLabel: "get in touch",
    buttonHref: emailAbout("Charis Sidou"),
  },
  {
    id: "tshifudi",
    title: "Tshifudi",
    description:
      "Tshikombole, Limpopo. Led by Pastor Z. Netshifhefhe.",
    buttonLabel: "get in touch",
    buttonHref: emailAbout("Charis Tshifudi"),
  },
  {
    id: "mpheni",
    title: "Mpheni",
    description:
      "Mpheni, Limpopo. Led by Pastor Netshidzati.",
    buttonLabel: "get in touch",
    buttonHref: emailAbout("Charis Mpheni"),
  },
  {
    id: "midrand",
    title: "Midrand",
    description:
      "Midrand, Gauteng. Led by Pastor L. Booi.",
    buttonLabel: "get in touch",
    buttonHref: emailAbout("Charis Midrand"),
  },
  {
    id: "pretoria-west",
    title: "Pretoria West",
    description:
      "Pretoria West, Gauteng. Led by Pastor Raliphata.",
    buttonLabel: "get in touch",
    buttonHref: emailAbout("Charis Pretoria West"),
  },
  {
    id: "mozambique",
    title: "Mozambique",
    description:
      "Boane, Mozambique. Led by Pastor J. Chauke.",
    buttonLabel: "get in touch",
    buttonHref: emailAbout("Charis Mozambique"),
  },
  {
    id: "zambia",
    title: "Zambia",
    description:
      "Kabanana, Lusaka. Led by Pastor K. Chambanenge.",
    buttonLabel: "get in touch",
    buttonHref: emailAbout("Charis Zambia"),
  },
  {
    id: "zimbabwe",
    title: "Zimbabwe",
    description:
      "Kadoma, Zimbabwe. Led by Pastors Gono.",
    buttonLabel: "get in touch",
    buttonHref: emailAbout("Charis Zimbabwe"),
  },
  {
    id: "malawi",
    title: "Malawi",
    description:
      "Chileka, Malawi. Led by Pastor Jerry.",
    buttonLabel: "get in touch",
    buttonHref: emailAbout("Charis Malawi"),
  },
];

/** The church's official statements. Keep the wording in line with its documents. */
export const VISION_MISSION_PILLARS: StatementGroup[] = [
  {
    id: "vision-mission",
    headingLines: ["Vision &", "Mission"],
    items: [
      {
        id: "vision",
        title: "Our Vision",
        paragraphs: [
          "We seek to fulfil God's role for us in bringing the gospel to the world by developing every member to his or her full potential in Jesus Christ, within a vision and value-driven environment and a God-centred community.",
        ],
      },
      {
        id: "mission",
        title: "Our Mission",
        paragraphs: [
          "To establish integrated ministries of outreach, discipleship and development services which encompass the Limpopo Province, with an aim of spreading to the continent and the world.",
          "To be a model Spirit-empowered cell church that provides quality pastoral training and equipping resources for other churches in our province, country, continent and the world.",
        ],
      },
    ],
  },
  {
    id: "pillars",
    headingLines: ["Our", "Pillars"],
    items: [
      {
        id: "worship",
        title: "Worship",
        paragraphs: [
          "To worship God in truth and in Spirit.",
        ],
      },
      {
        id: "evangelism",
        title: "Evangelism",
        paragraphs: [
          "To communicate God's Word through evangelism.",
        ],
      },
      {
        id: "discipleship",
        title: "Discipleship",
        paragraphs: [
          "To educate God's people through discipleship.",
        ],
      },
      {
        id: "fellowship",
        title: "Fellowship",
        paragraphs: [
          "To build a growing, strong fellowship by incorporating new members into our church family.",
        ],
      },
      {
        id: "service",
        title: "Service",
        paragraphs: [
          "To serve the world through Develop Africa Focus.",
        ],
      },
    ],
  },
];

// =========================================================
// /church-culture DATA
// =========================================================
export interface ChurchCultureCard {
  id: string;
  anchorId: string;
  buttonLabel: string;
  title: string;
  titleBreak?: [string, string];
  description: string;
  image: string;
  primaryLabel: string;
  primaryHref: string;
  secondaryLabel: string;
  secondaryHref: string;
}

export const CHURCH_CULTURE_INTRO = {
  heading: "Church culture",
  description:
    "Sunday is just the start. All week long we pray together, meet in homes and cheer each other on in faith. We're a family where every generation has a place. Here's what that looks like, and how you can be part of it.",
};

export const CHURCH_CULTURE_CARDS: ChurchCultureCard[] = [
  {
    id: "home-cells",
    anchorId: "home-cells",
    buttonLabel: "home cells",
    title: "Home Cells",
    description:
      "Home cells are the heartbeat of Charis. Every Monday we meet in small groups to share God's Word, pray and look out for one another. It's where a big church feels like family, and where faith grows in everyday life. Get in touch and we'll help you find a cell.",
    image: assetPath("/images/charis/home-cells.webp"),
    primaryLabel: "find a cell",
    primaryHref: emailAbout("Home cells"),
    secondaryLabel: "call us",
    secondaryHref: CONTACT_INFO.phoneHref,
  },
  {
    id: "women",
    anchorId: "women",
    buttonLabel: "women",
    title: "Charis Women",
    description:
      "Every Thursday from 5pm to 6pm, our women gather to worship, pray and encourage one another. Come after a long day and leave with your heart full. You're welcome just as you are.",
    image: assetPath("/images/charis/women.webp"),
    primaryLabel: "directions",
    primaryHref: CONTACT_INFO.mapsUrl,
    secondaryLabel: "email",
    secondaryHref: emailAbout("Women's service"),
  },
  {
    id: "fathers",
    anchorId: "fathers",
    buttonLabel: "fathers",
    title: "Charis Fathers",
    description:
      "Our fathers meet every Sunday from 9am to 9:45am, before the main service. It's a time for men to grow in the Word, strengthen one another and lead their homes with love.",
    image: assetPath("/images/charis/fathers.webp"),
    primaryLabel: "directions",
    primaryHref: CONTACT_INFO.mapsUrl,
    secondaryLabel: "email",
    secondaryHref: emailAbout("Fathers' ministry"),
  },
  {
    id: "youth",
    anchorId: "youth",
    buttonLabel: "youth",
    title: "Charis Youth",
    description:
      "Young people meet on Fridays from 5pm to 6pm and on Sundays from 9am to 9:45am. It's a place to worship, make real friends and discover God's purpose for your life. And every June/July there's the PREMACCO Youth Conference!",
    image: assetPath("/images/charis/youth.webp"),
    primaryLabel: "directions",
    primaryHref: CONTACT_INFO.mapsUrl,
    secondaryLabel: "email",
    secondaryHref: emailAbout("Charis Youth"),
  },
  {
    id: "children",
    anchorId: "children",
    buttonLabel: "children",
    title: "Charis Children",
    description:
      "Children aren't just the church of tomorrow, they're part of our family today. We help them know Jesus, learn His Word and praise Him with their whole hearts. Bring your little ones along and come say hello.",
    image: assetPath("/images/charis/children.webp"),
    primaryLabel: "ask about it",
    primaryHref: emailAbout("Children's ministry"),
    secondaryLabel: "directions",
    secondaryHref: CONTACT_INFO.mapsUrl,
  },
  {
    id: "worship",
    anchorId: "worship",
    buttonLabel: "worship",
    title: "Worship",
    description:
      "We were made to praise God, in spirit and in truth. Our singers and musicians lead the whole church in lively, heartfelt worship. Do you sing or play an instrument? There's room for you on the team.",
    image: assetPath("/images/charis/worship.webp"),
    primaryLabel: "join the team",
    primaryHref: emailAbout("Worship team"),
    secondaryLabel: "directions",
    secondaryHref: CONTACT_INFO.mapsUrl,
  },
  {
    id: "single-parents-elderly",
    anchorId: "single-parents-elderly",
    buttonLabel: "single parents & elderly",
    title: "Single Parents & Elderly",
    description:
      "Nobody should have to walk alone. We stand with single parents and honour our elders with prayer, friendship and practical care. If you or someone you love needs support, please reach out.",
    image: assetPath("/images/charis/single-parents-elderly.webp"),
    primaryLabel: "get in touch",
    primaryHref: emailAbout("Single parents and elderly ministry"),
    secondaryLabel: "call us",
    secondaryHref: CONTACT_INFO.phoneHref,
  },
  {
    id: "family-life",
    anchorId: "family-life",
    buttonLabel: "family life",
    title: "Family Life",
    description:
      "Strong homes make a strong church. We encourage couples, parents and children to put God at the centre of family life, and every September we gather for the Charis Family Conference.",
    image: assetPath("/images/charis/family-life.webp"),
    primaryLabel: "ask about it",
    primaryHref: emailAbout("Family life ministry"),
    secondaryLabel: "call us",
    secondaryHref: CONTACT_INFO.phoneHref,
  },
  {
    id: "prayer",
    anchorId: "prayer",
    buttonLabel: "prayer",
    title: "Prayer",
    description:
      "Everything we do starts on our knees. Join us on Wednesdays and Saturdays from 5pm to 6pm, or on Sundays from 9am to 9:45am before the main service. Need prayer? Send us your request.",
    image: assetPath("/images/charis/prayer.webp"),
    primaryLabel: "directions",
    primaryHref: CONTACT_INFO.mapsUrl,
    secondaryLabel: "email",
    secondaryHref: emailAbout("Prayer request"),
  },
  {
    id: "conferences",
    anchorId: "conferences",
    buttonLabel: "conferences",
    title: "Conferences",
    description:
      "Three times a year we come together as one big family: the Jubilee Celebration in April, the PREMACCO Youth Conference in June/July and the Charis Family Conference in September. Bring the whole household!",
    image: assetPath("/images/charis/conferences.webp"),
    primaryLabel: "ask about it",
    primaryHref: emailAbout("Church conferences"),
    secondaryLabel: "call us",
    secondaryHref: CONTACT_INFO.phoneHref,
  },
];

// =========================================================
// /contact-us (cloned from /plan-your-visit) DATA
// =========================================================
export const CONTACT_VISIT_INTRO = {
  heading: "What’s it like?",
  description:
    "Lively worship, honest prayer and God's Word for real life. Whoever you are and whatever your story, there's grace for you here. Here's what to expect when you join us at Charis.",
  image: assetPath("/images/charis/contact-worship.webp"),
  imageAlt: "The Charis worship team singing on stage",
};

export const VISIT_FAQS: FaqItem[] = [
  {
    id: "first-time",
    title: "What will happen my first time?",
    paragraphs: [
      "You'll find us in Lufule 1 Village, Thohoyandou. Our main service runs from 10am to 12:30pm every Sunday, with worship, prayer and a message from the Bible.",
      "Want to come earlier? From 9am to 9:45am there's a prayer service, a youth service and a fathers' service. You're welcome at any of them.",
    ],
    buttonLabel: "get directions",
    buttonHref: CONTACT_INFO.mapsUrl,
  },
  {
    id: "what-to-wear",
    title: "What to wear",
    paragraphs: [
      "Come as you are. We're far more interested in meeting you than in what you're wearing.",
    ],
  },
  {
    id: "for-family",
    title: "What do you offer for family?",
    paragraphs: [
      "On Sundays, the youth and fathers meet at 9am, then the whole family worships together at 10am. During the week, women meet on Thursdays and youth on Fridays, both from 5pm to 6pm.",
      "Every September we also hold the Charis Family Conference, and we'd love to see your whole household there.",
    ],
  },
  {
    id: "additional-needs",
    title: "What about my child’s additional needs?",
    paragraphs: [
      "Every child is welcome at Charis. Call or email us before you visit and tell us what helps your child feel safe and settled, so we can talk through what to expect and how we can help.",
    ],
    buttonLabel: "email us",
    buttonHref: emailAbout("Visiting with my child"),
  },
  {
    id: "near-me",
    title: "Is there a Charis near me?",
    paragraphs: [
      "Lufule is our headquarters, and we have sister churches across South Africa and beyond:",
    ],
    details: [
      "Our churches",
      "Limpopo: Lufule, Nzhelele, Tshifudi, Sidou, Lunungwi and Mpheni",
      "Gauteng: Midrand and Pretoria West",
      "Beyond South Africa: Mozambique, Zambia, Zimbabwe and Malawi",
    ],
    buttonLabel: "see our churches",
    buttonHref: "/about-us#sister-churches",
  },
];

export const ACCESSIBILITY_CARD = {
  heading: "Accessibility and additional needs",
  description:
    "Grace is for all, and so is church. If you or someone in your family needs help with access, seating or anything else, let us know before you come and we'll talk through how we can help.",
  emailHref: emailAbout("Accessibility"),
  phoneHref: CONTACT_INFO.phoneHref,
  maskSvg: assetPath("/images/second-image-mask.svg"),
  image: assetPath("/images/charis/accessibility.webp"),
  imageAlt: "People enjoying a church service together",
};

// =========================================================
// /policy-documents DATA
// =========================================================
export const POLICY_DOCUMENTS = [
  {
    id: "social-media",
    label: "Social media",
    href: assetPath("/docs/social-media-policy.pdf"),
  },
  {
    id: "safeguarding",
    label: "safeguarding",
    href: assetPath("/docs/safeguarding-policy.pdf"),
  },
  {
    id: "privacy",
    label: "privacy",
    href: assetPath("/docs/privacy-policy.pdf"),
  },
  {
    id: "equality",
    label: "equality",
    href: assetPath("/docs/equality-policy.pdf"),
  },
  {
    id: "complaints",
    label: "Complaints",
    href: assetPath("/docs/complaints-policy.pdf"),
  },
];
