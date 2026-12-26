import { assetPath } from "@/lib/assetPath";

export interface HeroSlide {
  id: string;
  title: string;
  description: string;
  buttonLabel: string;
  buttonHref: string;
  image?: string;
  useVideo?: boolean;
}

export interface ChurchCard {
  id: string;
  title: string;
  description: string;
  buttonLabel: string;
  buttonHref: string;
}

export interface NavMenuItem {
  label: string;
  href: string;
  isCurrent?: boolean;
  className: string;
}

export interface SubjectFormItem {
  id: "new-to-faith" | "prayer" | "praise" | "general-enquiry";
  title: string;
  description: string;
  wrapperClass: string;
  email: string;
  formName: string;
  checkboxId: string;
  namePlaceholder: string;
  emailPlaceholder: string;
  messagePlaceholder: string;
}

export const SITE_META = {
  title: "SOUL Church",
  description:
    "SOUL Church is a vibrant and friendly church in the beautiful city of Norwich. We love Jesus and we love people. We'd love to see you here soon!",
  ogImage: assetPath("/images/og-image.jpg"),
  favicon: assetPath("/images/favicon.png"),
  webclip: assetPath("/images/webclip.png"),
};

export const CONTACT_INFO = {
  name: "SOUL CHURCH",
  address: "4 Mason Rd, NR6 6RF",
  email: "info@soulchurch.com",
  emailMailto: "mailto:info@soulchurch.com?subject=Soul%20church%20website",
  phoneDisplay: "01603 488880",
  footerPhoneDisplay: "01234 567890",
  phoneHref: "tel:01603488880",
  mapsUrl: "https://goo.gl/maps/3c1aBRPsRzCHukXj6",
  watchOnlineUrl:
    "https://www.youtube.com/playlist?list=PLOLrTKvnU-5FHzPm5O2cz8qM1AlXv2PMS",
  creditLabel: "Kabarza Studio",
  creditUrl: "https://www.kabarza.com/",
};

export const SOCIAL_LINKS = [
  {
    name: "Facebook",
    href: "https://www.facebook.com/soulchurchuk/",
    icon: assetPath("/images/facebook.svg"),
    iconClass: "is-facebook",
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/soulchurchuk/",
    icon: assetPath("/images/instagram.svg"),
    iconClass: "is-instagram",
  },
  {
    name: "Youtube",
    href: "https://www.youtube.com/channel/UCpsb1Tl-wBUiC5F_UozWUsg",
    icon: assetPath("/images/youtube.svg"),
    iconClass: "is-youtube",
  },
  {
    name: "Twitter",
    href: "https://twitter.com/SoulChurchUK",
    icon: assetPath("/images/twitter.svg"),
    iconClass: "is-twitter",
  },
];

export const MEGA_MENU_LINKS: NavMenuItem[] = [
  { label: "Home", href: "/", isCurrent: true, className: "is-1" },
  { label: "Giving", href: "#how-we-do-church", className: "is-2" },
  { label: "Connect", href: "#how-we-do-church", className: "is-6" },
  { label: "About us", href: "#welcome", className: "is-3" },
  { label: "Church life", href: "#mission", className: "is-4" },
  { label: "Plan your visit", href: "#footer", className: "is-5" },
];

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: "follow-jesus",
    title: "Follow Jesus",
    description:
      "Our 7-week discipleship course is back – if you are new to faith, this is for you! Starting 21st May",
    buttonLabel: "Sign Up",
    buttonHref: "https://soul.churchsuite.com/events/blnt9kkn",
    image: assetPath("/images/hero-image-02.jpg"),
  },
  {
    id: "fundraiser-kit",
    title: "Miracles in May Fundraiser Kit",
    description:
      "Looking for ways to get involved with the Miracles in May fundraiser? Get all the information in our handy guide.",
    buttonLabel: "Get the guide",
    buttonHref:
      "https://www.dropbox.com/s/3ljy9juk0tvq09f/SOULFundraisingtoolkit23.pdf?dl=0",
    image: assetPath("/images/hero-image-01.jpg"),
  },
  {
    id: "open-home-23",
    title: "Open Home 23",
    description:
      "This is an opportunity for us as SOUL Church to open our home to other churches, to inspire and equip leaders and pastors to see their churches grow and flourish.",
    buttonLabel: "Register here",
    buttonHref: "https://soul.churchsuite.com/events/x4ltgudy",
    useVideo: true,
  },
  {
    id: "miracles-in-may",
    title: "Miracles in May",
    description:
      "Get involved with our fundraising month in May for our new building.",
    buttonLabel: "Learn more",
    buttonHref: "https://www.justgiving.com/campaign/MiM2023",
    useVideo: true,
  },
];

export const SERVICE_TIMES = ["9am", "11am", "5pm"];

export const NAVBAR_MARQUEE_TEXT = "Donate to Miracles in May – ";
export const NAVBAR_MARQUEE_HREF = "https://www.justgiving.com/campaign/MiM2023";

export const SUBJECT_FORMS: SubjectFormItem[] = [
  {
    id: "new-to-faith",
    title: "New to Faith",
    description:
      "We’re here to help as you begin your faith journey following Jesus.",
    wrapperClass: "is-new-to-faith",
    email: "info@soulchurch.com",
    formName: "New to Faith Form",
    checkboxId: "New-To-Faith-Checkbox",
    namePlaceholder: "Name",
    emailPlaceholder: "Email",
    messagePlaceholder: "Message",
  },
  {
    id: "prayer",
    title: "Prayer",
    description:
      "Let us know your prayer request and our prayer team will be praying with you.",
    wrapperClass: "is-prayer",
    email: "info@soulchurch.com",
    formName: "Prayer Form",
    checkboxId: "Prayer-Checkbox",
    namePlaceholder: "Name",
    emailPlaceholder: "Email",
    messagePlaceholder: "Message",
  },
  {
    id: "praise",
    title: "Praise",
    description:
      "Share your praise reports here so we as a church can celebrate with you.",
    wrapperClass: "is-praise",
    email: "info@soulchurch.com",
    formName: "Praise Form",
    checkboxId: "Praise-Checkbox",
    namePlaceholder: "Name",
    emailPlaceholder: "Email",
    messagePlaceholder: "Message",
  },
  {
    id: "general-enquiry",
    title: "General Enquiry",
    description:
      "This is a general enquiries form and our team will get back to you within 48 hours.",
    wrapperClass: "is-general-enquiry",
    email: "info@soulchurch.com",
    formName: "General Enquiry Form",
    checkboxId: "General-Enquiry-Checkbox",
    namePlaceholder: "Name",
    emailPlaceholder: "Email",
    messagePlaceholder: "Message",
  },
];

export const WELCOME_CONTENT = {
  heading: "Welcome Home",
  body: "SOUL Church is a vibrant and friendly church in the beautiful city of Norwich. We love Jesus and we love people. We'd love to see you here soon!",
  image: assetPath("/images/soul-church-auditorium.webp"),
  imageAlt: "SOUL Church Auditorium",
};

export const HOW_WE_DO_CHURCH_CARDS: ChurchCard[] = [
  {
    id: "services",
    title: "Services",
    description:
      "With accessible parking, a SEN room and more, everyone is welcome. Click below to find out what to expect when you visit us.",
    buttonLabel: "learn more",
    buttonHref: "https://www.soulchurch.com/plan-your-visit",
  },
  {
    id: "pastoral-care",
    title: "Pastoral Care",
    description:
      "Looking for prayer support? Our pastoral care team is on hand to pray with you. Submit your prayer requests here.",
    buttonLabel: "Email us",
    buttonHref: "mailto:pastoral@soulchurch.com",
  },
  {
    id: "connect",
    title: "Connect",
    description:
      "We're big on friendship and community, so we run lots of groups where you can connect with like-minded people.",
    buttonLabel: "learn more",
    buttonHref: "https://www.soulchurch.com/connect",
  },
  {
    id: "grow",
    title: "Grow",
    description:
      "We love our amazing Dream Team! There are so many opportunities at SOUL for volunteers – and it’s a great way to meet people too.",
    buttonLabel: "learn more",
    buttonHref: "https://www.soulchurch.com/connect",
  },
  {
    id: "generations",
    title: "Generations",
    description:
      "From tots to teens and beyond, we have groups for every age. You’re never too young or too old to be part of SOUL Church!",
    buttonLabel: "learn more",
    buttonHref: "https://www.soulchurch.com/church-life",
  },
  {
    id: "foundation",
    title: "Foundation",
    description:
      "SOUL Foundation is our outreach arm, meeting the needs of the people in Norwich and showing them Jesus' love.",
    buttonLabel: "get involved",
    buttonHref: "https://www.soulfoundation.org.uk/",
  },
];

export const VALUES_MARQUEE = [
  "Christ Centred",
  "People Empowering",
  "Life Giving",
  "Outward Focused",
];

export const FOOTER_LINKS = [
  { label: "Connect", href: "#how-we-do-church" },
  { label: "Homepage", href: "/", isCurrent: true },
  { label: "About", href: "#welcome" },
  { label: "Giving", href: "#how-we-do-church" },
  { label: "Church Life", href: "#mission" },
  { label: "Plan your visit", href: "#footer" },
  {
    label: "New Build",
    href: "https://our-new-home.webflow.io/",
    external: true,
    hasArrow: true,
  },
  { label: "Policies", href: "#footer" },
  { label: "Vacancies", href: "#footer" },
];

export const FOOTER_MEDIA_LINKS = [
  {
    label: "Youtube",
    href: "https://www.youtube.com/channel/UCpsb1Tl-wBUiC5F_UozWUsg",
  },
  { label: "Instagram", href: "https://www.instagram.com/soulchurchuk/" },
  { label: "Twitter", href: "https://twitter.com/SoulChurchUK" },
  { label: "Facebook", href: "https://www.facebook.com/soulchurchuk/" },
  {
    label: "Podcast",
    href: "https://podcasts.apple.com/gb/podcast/soul-church-uk/id1501389403",
  },
];
