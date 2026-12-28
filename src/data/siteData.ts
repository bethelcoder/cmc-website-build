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
  title: "Charis Missionary Church | Thohoyandou, Limpopo",
  description:
    "Charis Missionary Church is a Spirit-empowered church family in Lufule, Thohoyandou. Charis means grace, and there's a place here for you. Join us on Sundays at 10am.",
  ogImage: assetPath("/images/charis/og-image.jpg"),
  favicon: assetPath("/images/favicon.png"),
  webclip: assetPath("/images/webclip.png"),
};

export const CONTACT_INFO = {
  name: "CHARIS MISSIONARY CHURCH",
  address: "Lufule 1 Village, Thohoyandou, Limpopo",
  postalAddress: "PO Box 118, Thohoyandou, 0950",
  email: "charismissionarychurch@live.com",
  emailMailto: "mailto:charismissionarychurch@live.com?subject=Website%20enquiry",
  phoneDisplay: "076 649 6585",
  phoneHref: "tel:+27766496585",
  officePhoneDisplay: "076 332 4978",
  officePhoneHref: "tel:+27763324978",
  mapsUrl:
    "https://maps.google.com/?q=Lufule+1+Village,+Thohoyandou,+Limpopo,+South+Africa",
  watchOnlineUrl: "https://www.youtube.com/@charismissionarychurchinte4845",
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
  { label: "Giving", href: "/give", className: "is-2" },
  { label: "Connect", href: "/connect", className: "is-6" },
  { label: "About us", href: "/about-us", className: "is-3" },
  { label: "Church culture", href: "/church-culture", className: "is-4" },
  { label: "Contact us", href: "/contact-us", className: "is-5" },
];

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: "sundays",
    title: "Sundays at Charis",
    description:
      "Come as you are and worship with us. Our main service starts at 10am every Sunday, and there's a seat with your name on it.",
    buttonLabel: "Plan a visit",
    buttonHref: "/contact-us",
    image: assetPath("/images/hero-image-02.jpg"),
  },
  {
    id: "jubilee-celebration",
    title: "Jubilee Celebration",
    description:
      "Every April our church family comes together to thank God for His grace. Come and celebrate with us!",
    buttonLabel: "Ask about it",
    buttonHref:
      "mailto:charismissionarychurch@live.com?subject=Jubilee%20Celebration",
    image: assetPath("/images/hero-image-01.jpg"),
  },
  {
    id: "premacco",
    title: "PREMACCO Youth Conference",
    description:
      "Calling all young people! Join us in June/July to worship, grow in the Word and live out your faith with zeal.",
    buttonLabel: "Ask about it",
    buttonHref:
      "mailto:charismissionarychurch@live.com?subject=PREMACCO%20Youth%20Conference",
    useVideo: true,
  },
  {
    id: "family-conference",
    title: "Charis Family Conference",
    description:
      "One faith, one family. Bring yours along as we gather around God's Word every September.",
    buttonLabel: "Ask about it",
    buttonHref:
      "mailto:charismissionarychurch@live.com?subject=Charis%20Family%20Conference",
    useVideo: true,
  },
];

export const SERVICE_TIMES = ["9am", "10am"];

export const NAVBAR_MARQUEE_TEXT = "Join us this Sunday at 10am – ";
export const NAVBAR_MARQUEE_HREF = CONTACT_INFO.mapsUrl;

export const SUBJECT_FORMS: SubjectFormItem[] = [
  {
    id: "new-to-faith",
    title: "New to Faith",
    description:
      "We’re here to help as you begin your faith journey following Jesus.",
    wrapperClass: "is-new-to-faith",
    email: "charismissionarychurch@live.com",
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
    email: "charismissionarychurch@live.com",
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
    email: "charismissionarychurch@live.com",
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
      "Have a question about Charis? Ask us here. We'd love to hear from you.",
    wrapperClass: "is-general-enquiry",
    email: "charismissionarychurch@live.com",
    formName: "General Enquiry Form",
    checkboxId: "General-Enquiry-Checkbox",
    namePlaceholder: "Name",
    emailPlaceholder: "Email",
    messagePlaceholder: "Message",
  },
];

export const WELCOME_CONTENT = {
  heading: "Welcome Home",
  body: "Charis means grace, and grace has a place for everyone. We're a Spirit-empowered church family in Lufule, Thohoyandou, and we'd love to worship with you this Sunday!",
  image: assetPath("/images/charis/welcome.webp"),
  imageAlt: "Three smiling women from Charis Missionary Church",
};

/** Scroll-animated mission section: small centre phrase and three giant words. */
export const MISSION_CONTENT = {
  phrase: [
    ["our", "name", "is"],
    ["our", "mission"],
  ],
  words: ["grace", "for", "all"],
};

export const HOW_WE_DO_CHURCH_CARDS: ChurchCard[] = [
  {
    id: "services",
    title: "Services",
    description:
      "Sundays start at 9am with prayer, youth and fathers' ministries. Then we all come together for the main service at 10am.",
    buttonLabel: "learn more",
    buttonHref: "/contact-us",
  },
  {
    id: "prayer",
    title: "Prayer",
    description:
      "We pray together every Wednesday and Saturday from 5pm to 6pm. Can't make it? Send us your prayer request.",
    buttonLabel: "Email us",
    buttonHref:
      "mailto:charismissionarychurch@live.com?subject=Prayer%20request",
  },
  {
    id: "connect",
    title: "Connect",
    description:
      "Church is more than a Sunday. Every Monday we meet in home cells, where friendships grow and nobody walks alone.",
    buttonLabel: "learn more",
    buttonHref: "/connect",
  },
  {
    id: "grow",
    title: "Grow",
    description:
      "God has a purpose for you. Through discipleship and serving, we help one another reach our full potential in Christ.",
    buttonLabel: "learn more",
    buttonHref: "/connect",
  },
  {
    id: "generations",
    title: "Generations",
    description:
      "Women meet on Thursdays, youth on Fridays and fathers on Sunday mornings. Whatever your age, you belong at Charis!",
    buttonLabel: "learn more",
    buttonHref: "/church-culture",
  },
  {
    id: "develop-africa-focus",
    title: "Develop Africa",
    description:
      "Develop Africa Focus is how we serve our community, taking on poverty and underdevelopment with the love of Jesus.",
    buttonLabel: "get involved",
    buttonHref:
      "mailto:charismissionarychurch@live.com?subject=Develop%20Africa%20Focus",
  },
];

export const VALUES_MARQUEE = [
  "Worship God",
  "Share the Gospel",
  "Make Disciples",
  "Build Fellowship",
  "Serve the World",
];

export const FOOTER_LINKS = [
  { label: "Connect", href: "/connect" },
  { label: "Homepage", href: "/", isCurrent: true },
  { label: "About", href: "/about-us" },
  { label: "Giving", href: "/give" },
  { label: "Church Culture", href: "/church-culture" },
  { label: "Contact us", href: "/contact-us" },
  {
    label: "New Build",
    href: "https://our-new-home.webflow.io/",
    external: true,
    hasArrow: true,
  },
  { label: "Policies", href: "/policy-documents" },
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
