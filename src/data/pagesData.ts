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
