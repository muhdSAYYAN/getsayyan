const SITE_URL = "https://getsayyan.com";

export interface FaqItem {
  q: string;
  a: string;
}

export function buildDubaiPageSchema({
  url,
  breadcrumbName,
  serviceName,
  serviceDescription,
  faqs,
}: {
  url: string;
  breadcrumbName: string;
  serviceName: string;
  serviceDescription: string;
  faqs: FaqItem[];
}) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          {
            "@type": "ListItem",
            position: 2,
            name: breadcrumbName,
            item: url,
          },
        ],
      },
      {
        "@type": "ProfessionalService",
        name: serviceName,
        description: serviceDescription,
        url,
        image: `${SITE_URL}/og-image.jpg`,
        telephone: "+971588103378",
        email: "sayyanelayodan@gmail.com",
        priceRange: "AED 1,500 - AED 15,000+",
        currenciesAccepted: "AED, INR, USD, SAR",
        areaServed: [
          { "@type": "City", name: "Dubai" },
          { "@type": "City", name: "Abu Dhabi" },
          { "@type": "City", name: "Sharjah" },
          { "@type": "Country", name: "United Arab Emirates" },
        ],
        contactPoint: [
          {
            "@type": "ContactPoint",
            telephone: "+971588103378",
            contactType: "sales",
            areaServed: "AE",
            availableLanguage: ["English", "Malayalam", "Hindi"],
          },
          {
            "@type": "ContactPoint",
            telephone: "+918086232426",
            contactType: "sales",
            areaServed: "IN",
            availableLanguage: ["English", "Malayalam", "Hindi"],
          },
        ],
        sameAs: [
          "https://github.com/muhdSAYYAN",
          "https://in.linkedin.com/in/sayyan-muhammed-bb8105282",
          "https://instagram.com/getsayyan",
          "https://www.google.com/maps/place/Sayyan+%7C+Web+Developer+in+Malappuram/@11.0618617,76.0683917,12z/data=!4m22!1m15!4m14!1m6!1m2!1s0x3ba65b1319521a0b:0x5cff8bca110d3c85!2sSayyan+%7C+Web+Developer+in+Malappuram,+near+Kacherippadi+stand,+Kacherippadi,+Manjeri,+Kerala+676123!2m2!1d76.1205454!2d11.1104106!1m6!1m2!1s0x3ba65b1319521a0b:0x5cff8bca110d3c85!2sSayyan+%7C+Web+Developer+in+Malappuram,+near+Kacherippadi+stand,+Kacherippadi,+Manjeri,+Kerala+676123!2m2!1d76.1205454!2d11.1104106!3m5!1s0x3ba65b1319521a0b:0x5cff8bca110d3c85!8m2!3d11.1104106!4d76.1205454!16s%2Fg%2F11n58h_cz7",
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: faqs.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.a,
          },
        })),
      },
    ],
  };
}
