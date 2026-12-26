import { assetPath } from "@/lib/assetPath";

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

export interface VisionCard {
  id: string;
  text: string;
  bgColor: string;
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
  heading: "Life is better when you go through it together.",
  description:
    "Be part of the SOUL family – join a group and team and get connected today.",
  transcriptLabel: "transcript",
  transcript:
    "Church is a really great place to gather and to meet with people, but it can be easy to get lost in the crowd. And what matters to us here at SOUL Church is that you find your people. Here on our connect page, there are two great ways that you can get involved. We have our groups and we have our dream team. Our groups are Bible study groups or interest groups that happen across the week in various areas of our city. And a great opportunity for you to find some small group community and get into the word of God. And then our dream team. Maybe you have some time, some skill set, some expertise that you really want to devote towards helping to build church. Well, check out this page. We'd love to have you as part of our dream team. And if there's anything that we can do, our team would love to help you find your place.",
  thumbnail: assetPath("/images/connect-team-soul-church.webp"),
  vimeoEmbedUrl:
    "https://player.vimeo.com/video/805517824?h=035e867e66&badge=0&autopause=0&player_id=0&app_id=58479&autoplay=1",
};

export const CONNECT_NEW_HERE_CARDS: ConnectCard[] = [
  {
    id: "soul-path",
    title: "SOUL Path",
    description:
      "Your chance to find out more about us, ask questions and meet key members of our team and leadership.",
    buttonLabel: "Sign Up",
    buttonHref: "https://soul.churchsuite.com/events/nkbvuidr",
  },
  {
    id: "alpha",
    title: "Alpha",
    description:
      "Who is Jesus? Why read the Bible? Why do bad things happen to good people? Register your interest for Alpha to ask the big questions.",
    buttonLabel: "enquire",
    buttonHref: "mailto:connections@soulchurch.com",
  },
  {
    id: "follow-jesus",
    title: "Follow Jesus",
    description:
      "If you’re a new Christian, this is for you. Our seven-session course will help you learn and grow on your faith journey.",
    buttonLabel: "Sign up",
    buttonHref: "https://soul.churchsuite.com/events/blnt9kkn",
  },
  {
    id: "bible-resources",
    title: "Bible resources",
    description:
      "Not sure where to start with the Bible? Find out more about it here and dive right in!",
    buttonLabel: "learn more",
    buttonHref: "https://open-this-book.webflow.io/",
  },
];

export const FIND_GROUP_SECTION = {
  heading: ["find a", "group"] as [string, string],
  description:
    "Whether you’re into sewing or cycling, curry or creative, there’s a group here for you. We have special interests, Bible study, social groups and more.",
  buttonLabel: "learn more",
  buttonHref: "https://online.soulchurch.com/groups",
  images: [
    {
      id: "group-1",
      src: assetPath("/images/draggable-img-04.png"),
      alt: "SOUL Church group",
      className: "is-1",
    },
    {
      id: "group-2",
      src: assetPath("/images/draggable-img-03.png"),
      alt: "SOUL Church group",
      className: "is-2",
    },
    {
      id: "group-3",
      src: assetPath("/images/draggable-img-05.png"),
      alt: "SOUL Church group",
      className: "is-3",
    },
  ] as DraggableImageItem[],
};

export const FIND_TEAM_SECTION = {
  heading: ["find a", "team"] as [string, string],
  description:
    "Serving on a team is the best way to meet people and put down roots. Whether you’re into tech, photography, building maintenance, admin or you’re a friendly face, we can help you find your perfect fit!",
  buttonLabel: "learn more",
  buttonHref: "https://online.soulchurch.com/teams",
  images: [
    {
      id: "team-1",
      src: assetPath("/images/draggable-img-01.png"),
      alt: "SOUL Church team",
      className: "is-4",
    },
    {
      id: "team-2",
      src: assetPath("/images/draggable-img-02.png"),
      alt: "SOUL Church team",
      className: "is-5",
    },
  ] as DraggableImageItem[],
};

// =========================================================
// /about-us DATA
// =========================================================
export const ABOUT_PASTORS = {
  heading: "Our Pastors",
  paragraphs: [
    "Jon and Chantel met at Bible College in Australia and married in 2006, before moving to Cape Town, South Africa to serve the church there. They returned to Norwich, Jon’s childhood home, in 2014 and launched SOUL Church. They have two beautiful children.",
    "“We’re passionate about loving God with all our heart, soul, strength, mind and loving our neighbour as ourselves. Whether you’re here for the first time or you call SOUL Church home, we pray you connect with God and discover the unique purpose He has for your life.”",
  ],
  image: assetPath("/images/our-pastors-img.webp"),
  imageAlt: "Pastors Jon and Chantel",
};

export const ABOUT_VISION_CARDS: VisionCard[] = [
  {
    id: "v1",
    text: "I see a Church that unashamedly proclaims ‘JESUS Hope of the World’.",
    bgColor: "#f5d232",
  },
  {
    id: "v2",
    text: "I see a Church that welcomes everyone HOME into a warm, loving, life giving community where you can belong before you believe.",
    bgColor: "#80aff5",
  },
  {
    id: "v3",
    text: "I see a worshipping Church whose vibrant songs connect us to the heart of God.",
    bgColor: "#f2a79b",
  },
  {
    id: "v4",
    text: "I see a Church where buildings struggle to contain the increase.",
    bgColor: "#e8e1d8",
  },
  {
    id: "v5",
    text: "I see a Church committed to raising, training and empowering the next generation who will go from this place and change the world.",
    bgColor: "#62b179",
  },
  {
    id: "v6",
    text: "I see a church empowered by the Holy Spirit, where God uses ordinary people – The Dream Team – to accomplish the extraordinary.",
    bgColor: "#f5d232",
  },
  {
    id: "v7",
    text: "The Church that I see has Christ at the centre, Jesus is made famous and God gets all the glory.",
    bgColor: "#80aff5",
  },
  {
    id: "v8",
    text: "I see a Church which is a HOME for the broken, a refuge for the lost and a place of healing for the sick.",
    bgColor: "#f2a79b",
  },
  {
    id: "v9",
    text: "I see a Church that champions the cause of the local church in our city, our nation and around the world.",
    bgColor: "#e8e1d8",
  },
  {
    id: "v10",
    text: "I see a multi-generational and multi-cultural Church so young at heart that people from all nations and walks of life find a place of acceptance and family.",
    bgColor: "#62b179",
  },
  {
    id: "v11",
    text: "I see a Church where the impossible becomes possible, through a life-giving atmosphere of expectancy and faith.",
    bgColor: "#f5d232",
  },
  {
    id: "v12",
    text: "I see a Church whose head is Jesus, whose help is the Holy Spirit and whose focus is the Great Commission.",
    bgColor: "#80aff5",
  },
  {
    id: "v13",
    text: "The Church that I see could well be our Church, SOUL Church.",
    bgColor: "#f2a79b",
  },
];

// =========================================================
// /church-life DATA
// =========================================================
export interface ChurchLifeCard {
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
  indexClass: string;
  shadowClass: string;
}

export const CHURCH_LIFE_INTRO = {
  heading: "Church life",
  description:
    "There’s so much more to church than Sunday services. We’re a family, a community, where people of all ages can find a home. Read on to find out about some of the things that happen in our church – on Sundays and during the week.",
};

export const CHURCH_LIFE_CARDS: ChurchLifeCard[] = [
  {
    id: "soul-kids",
    anchorId: "Soul-Kids",
    buttonLabel: "soul kids",
    title: "SOUL Kids",
    description:
      "For ages 3-11, our SOUL Kids meet on Sundays during the services, with termly Creative nights. There’s a SEN room, a family room for parents with babies, as well as a separate room for breastfeeding. Kids worship together, learn about God’s Word, pray, play games and more. We also give them the chance to serve within the kids’ ministry, so they can grow in their unique gifting.",
    image: assetPath("/images/church-cards-05.jpg"),
    primaryLabel: "learn more",
    primaryHref: "#Soul-Kids",
    secondaryLabel: "sign up",
    secondaryHref: "/contact-us",
    indexClass: "is-1",
    shadowClass: "_1",
  },
  {
    id: "soul-youth",
    anchorId: "Soul-youth",
    buttonLabel: "Soul youth",
    title: "SOUL Youth",
    description:
      "Meeting during the Sunday morning services and on Friday nights from 7-9pm, SOUL Youth is for ages 11-18. With a service, plus sports, food, games and groups, it’s a great way for teens to connect with God and meet new people.",
    image: assetPath("/images/church-cards-04.jpg"),
    primaryLabel: "learn more",
    primaryHref: "https://www.instagram.com/soulyouthuk/?hl=en",
    secondaryLabel: "email",
    secondaryHref: "mailto:soulyouth@soulchurch.com",
    indexClass: "is-2",
    shadowClass: "_2",
  },
  {
    id: "soul-young-adults",
    anchorId: "Soul-young-adults",
    buttonLabel: "SOUL young adults",
    title: "SOUL Young Adults",
    description:
      "For young adults age 18-25 there's YA. With various groups and meet ups, services and even a dedicated conference, there’s plenty happening here. We also offer transport from UEA.",
    image: assetPath("/images/church-cards-03.jpg"),
    primaryLabel: "learn more",
    primaryHref: "https://www.instagram.com/soulyauk/?hl=en",
    secondaryLabel: "email",
    secondaryHref: "mailto:info@soulchurch.com",
    indexClass: "is-3",
    shadowClass: "_3",
  },
  {
    id: "soul-nursery",
    anchorId: "Soul-Nursery",
    buttonLabel: "SOUL NURSERY",
    title: "SOUL Nursery",
    description:
      "Our Ofsted-registered nursery offers a nurturing and caring environment for your little ones in those all-important early years. Visit our page to find out more about us.",
    image: assetPath("/images/soul-nursery-outdoors.webp"),
    primaryLabel: "learn more",
    primaryHref: "https://www.facebook.com/soulnursery",
    secondaryLabel: "call us",
    secondaryHref: "tel:+441603439586",
    indexClass: "is-4",
    shadowClass: "_4",
  },
  {
    id: "chapel",
    anchorId: "Chapel",
    buttonLabel: "CHAPEL",
    title: "Chapel",
    description:
      "Every Tuesday in term-time, we gather to worship, pray and study the Word, with a particular focus on leadership and lifestyle at 10.30am. Everyone is welcome to come along.",
    image: assetPath("/images/church-cards-02.jpg"),
    primaryLabel: "directions",
    primaryHref: "https://goo.gl/maps/Lqcx99iT5FdrYrJr6",
    secondaryLabel: "email",
    secondaryHref: "mailto:info@soulchurch.com",
    indexClass: "is-5",
    shadowClass: "_5",
  },
  {
    id: "wellbeing-wednesday",
    anchorId: "Wellbeing-Wednesday",
    buttonLabel: "Wellbeing wednesday",
    title: "Wellbeing Wednesday",
    titleBreak: ["Wellbeing", "Wednesday"],
    description:
      "Our wellbeing group meet every Wednesday, with Bible teaching, lunch, a job club, mental health support and more. This is a lovely kind and welcoming group – why not join us and see for yourself?",
    image: assetPath("/images/church-cards-01.jpg"),
    primaryLabel: "directions",
    primaryHref: "https://goo.gl/maps/Lqcx99iT5FdrYrJr6",
    secondaryLabel: "email",
    secondaryHref: "mailto:info@soulchurch.com",
    indexClass: "is-6",
    shadowClass: "_6",
  },
];

// =========================================================
// /contact-us (cloned from /plan-your-visit) DATA
// =========================================================
export const CONTACT_VISIT_INTRO = {
  heading: "What’s it like?",
  description:
    "Whoever you are and wherever you’re from, we want you to feel at home from the moment you walk through the door. So here’s some info on what you can expect when you join us at SOUL Church.",
  image: assetPath("/images/soul-church-auditorium.webp"),
  imageAlt: "SOUL Church Auditorium",
};

export const VISIT_FAQS: FaqItem[] = [
  {
    id: "first-time",
    title: "What will happen my first time?",
    paragraphs: [
      "When you turn into Mason Road, our friendly Arrivals Team will show you to a suitable parking space (Blue badge parking available). When you come in to SOUL Church, you'll see our cafe and a central atrium where people can hang out and chat. From here, you can check your kids in to their age groups and come into the main auditorium for the service. Our Host Team will be waiting to show you to your seat. Our services usually last around 90 minutes, and include worship, prayer and a message. We have a family room for those with babies and toddlers and a private breastfeeding area. You'll be able to watch the service on screen from these rooms, so you won't miss anything.",
    ],
  },
  {
    id: "what-to-wear",
    title: "What to wear",
    paragraphs: [
      "Whatever you're comfortable in! With so many people, it can get a bit warm, so layers are always a good idea, but there's no dress code. Some people prefer to come in their jeans or joggers, while others like to dress more smartly. It really doesn't matter - we want you to feel relaxed and at home.",
    ],
  },
  {
    id: "for-family",
    title: "What do you offer for family?",
    paragraphs: [
      "We cater for all ages here. If you have a baby in a pram, we have an area of seating where we can take a number of buggies and prams. It's next to our family room, so if you need to pop out with your little one, there's a place where they can play and you can feed them and change nappies. We have a separate area for breastfeeding if you prefer. Our kids' programme runs throughout the service for those aged 3-11 and our youth programme usually runs at the 9am and 11am services for high school ages. SOUL Youth also runs on Friday nights during term time, from 7-9pm.",
    ],
  },
  {
    id: "additional-needs",
    title: "What about my child’s additional needs?",
    paragraphs: [
      "We do have loud music and flashing lights at our services and we know this won't work for every child. We have a dedicated sensory room for our SOUL Champions, and we offer ear defenders to those who might otherwise feel overwhelmed. Our kids' team are experienced in dealing with children with additional needs and we'll work with you to make sure your child feels safe and settled in this new environment. If you've got any questions, please drop us a line at info@soulchurch.com.",
    ],
  },
];

export const ACCESSIBILITY_CARD = {
  heading: "Accessibility and additional needs",
  description:
    "We have accessible parking on site and all public areas of the building are on the ground floor with no steps. We have facilities for those with sensory issues too. And there's a dedicated private breastfeeding room.",
  emailHref: "mailto:info@soulchurch.com",
  phoneHref: "tel:01603-488880",
  maskSvg: assetPath("/images/second-image-mask.svg"),
  image: assetPath("/images/union.jpg"),
  imageAlt: "Accessible facilities",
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
