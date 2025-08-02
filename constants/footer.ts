export const FOOTER_SECTIONS = [
  {
    title: "About Us",
    id: "about",
    links: [
      { title: "About Us Overview", href: "/about-us" },
      { title: "Leadership Team", href: "/leadership-team" },
      { title: "Values In Action", href: "/values-in-action" },
      { title: "Franchising info", href: "/franchising" },
      { title: "Recalls & Alerts", href: "/recalls" },
      { title: "Real Estate", href: "/real-estate" },
      { title: "Accessibility", href: "/accessibility" },
      { title: "Investor Relations", href: "https://corporate.mcdonalds.com/corpmcd/investors.html", external: true },
      { title: "News & Notifications", href: "https://corporate.mcdonalds.com/corpmcd/our-stories.html", external: true }
    ]
  },
  {
    title: "Services",
    id: "services",
    links: [
      { title: "Services Overview", href: "/services" },
      { title: "Delivery Partners", href: "/food-delivery-near-me" },
      { title: "Wi-Fi", href: "/services/free-wi-fi" },
      { title: "PlayPlaces & Parties", href: "/services/playplaces-and-parties" },
      { title: "Mobile Order & Pay", href: "/mobile-order-and-pay" },
      { title: "Trending Now", href: "/whats-hot" },
      { title: "McDonald's Merchandise", href: "https://goldenarchesunlimited.com/", external: true },
      { title: "Family Fun Hub", href: "/family-fun-hub" },
      { title: "MyMcDonald's Rewards", href: "/mymcdonalds" },
      { title: "McCafé®", href: "/mccafe" }
    ]
  },
  {
    title: "Community",
    id: "community",
    links: [
      { title: "Community Overview", href: "/community" },
      { title: "Now Serving", href: "/now-serving" },
      { title: "Scholarship Overview", href: "/mcdonalds-scholarships" },
      { title: "Ronald McDonald House Charities®", href: "/community/giving-back-with-ronald-mcdonald-house" },
      { title: "McDonald's International", href: "https://corporate.mcdonalds.com/corpmcd.html", external: true }
    ]
  },
  {
    title: "Contact Us",
    id: "contact",
    links: [
      { title: "Contact Us Overview", href: "/contact-us" },
      { title: "Gift Card FAQs", href: "/faq/arch-card" },
      { title: "Donations", href: "/faq/business#donation" },
      { title: "Employment", href: "/faq/employment" },
      { title: "Customer Feedback", href: "/feedback" },
      { title: "Frequently Asked Questions", href: "/faq" }
    ]
  }
] as const;

export const SOCIAL_LINKS = [
  { name: "Facebook", href: "https://www.facebook.com/McDonalds/", icon: "/images/logos/facebook.png" },
  { name: "X", href: "https://www.x.com/McDonalds", icon: "/images/logos/x.png" },
  { name: "YouTube", href: "https://www.youtube.com/channel/UCRI5ZedBs0_BYY4PlxD6m7w", icon: "/images/logos/youtube.png" },
  { name: "Instagram", href: "https://www.instagram.com/mcdonalds/", icon: "/images/logos/instagram.png" },
  { name: "Tumblr", href: "https://mcdonalds.tumblr.com/", icon: "/images/logos/tumblr.png" },
  { name: "Spotify", href: "https://open.spotify.com/user/mcdonalds", icon: "/images/logos/spotify.png" }
] as const;

export const APP_STORE_LINKS = {
  ios: {
    href: "https://itunes.apple.com/us/app/mcdonalds-mobile/id922103212?mt=8",
    image: "/images/logos/app_store_badge.png",
    alt: "Download the McDonald's app on the App Store"
  },
  android: {
    href: "https://play.google.com/store/apps/details?id=com.mcdonalds.app&hl=en",
    image: "/images/logos/DownloadApp_Googleplay_154x40.png",
    alt: "Get the McDonald's app on Google Play"
  }
} as const;

export const LEGAL_LINKS = [
  { title: "Privacy (Updated)", href: "/privacy-overview" },
  { title: "California Privacy Notice", href: "/privacy#California-notice" },
  { title: "Consumer Health Data", href: "/consumer-health-data-privacy-policy" },
  { title: "Terms & Conditions", href: "/terms-and-conditions" },
  { title: "Accessibility", href: "/accessibility" },
  { title: "Do Not Sell or Share My Personal Information", href: "https://privacyportal-mcdonalds.my.onetrust.com/webform/98901b0b-bb24-4c98-a47b-817910394b5f/5cd84102-ae80-41ce-8b3d-1fba28a2702d", external: true }
] as const;

export const FOOTER_METADATA = {
  copyright: `© 2017 - ${new Date().getFullYear()} McDonald's. All Rights Reserved`,
  logo: {
    src: "/images/logos/arches-logo_108x108.jpg",
    alt: "McDonald's Logo",
    width: 48,
    height: 48
  }
} as const;
