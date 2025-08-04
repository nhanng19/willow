export const FOOTER_SECTIONS = [
  {
    title: "About Us",
    id: "about",
    links: [
      { title: "About Us Overview" },
      { title: "Leadership Team" },
      { title: "Values In Action" },
      { title: "Franchising info" },
      { title: "Recalls & Alerts" },
      { title: "Real Estate" },
      { title: "Accessibility" },
      { title: "Investor Relations" },
      { title: "News & Notifications" }
    ]
  },
  {
    title: "Services",
    id: "services",
    links: [
      { title: "Services Overview" },
      { title: "Delivery Partners" },
      { title: "Wi-Fi" },
      { title: "PlayPlaces & Parties" },
      { title: "Mobile Order & Pay" },
      { title: "Trending Now" },
      { title: "McDonald's Merchandise" },
      { title: "Family Fun Hub" },
      { title: "MyMcDonald's Rewards" },
      { title: "McCafé®" }
    ]
  },
  {
    title: "Community",
    id: "community",
    links: [
      { title: "Community Overview" },
      { title: "Now Serving" },
      { title: "Scholarship Overview" },
      { title: "Ronald McDonald House Charities®" },
      { title: "McDonald's International" }
    ]
  },
  {
    title: "Contact Us",
    id: "contact",
    links: [
      { title: "Contact Us Overview" },
      { title: "Gift Card FAQs" },
      { title: "Donations" },
      { title: "Employment" },
      { title: "Customer Feedback" },
      { title: "Frequently Asked Questions" }
    ]
  }
] as const;

export const SOCIAL_LINKS = [
  { name: "Facebook", icon: "/images/logos/facebook.png" },
  { name: "X", icon: "/images/logos/x.png" },
  { name: "YouTube", icon: "/images/logos/youtube.png" },
  { name: "Instagram", icon: "/images/logos/instagram.png" },
  { name: "Tumblr", icon: "/images/logos/tumblr.png" },
  { name: "Spotify", icon: "/images/logos/spotify.png" }
] as const;

export const APP_STORE_LINKS = {
  ios: {
    image: "/images/logos/app_store_badge.png",
    alt: "Download the McDonald's app on the App Store"
  },
  android: {
    image: "/images/logos/DownloadApp_Googleplay_154x40.png",
    alt: "Get the McDonald's app on Google Play"
  }
} as const;

export const LEGAL_LINKS = [
  { title: "Privacy (Updated)" },
  { title: "California Privacy Notice" },
  { title: "Consumer Health Data" },
  { title: "Terms & Conditions" },
  { title: "Accessibility" },
  { title: "Do Not Sell or Share My Personal Information" }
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