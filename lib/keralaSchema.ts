const SITE_URL = "https://getsayyan.com";

export interface KeralaFaqItem {
  q: string;
  a: string;
}

export function buildKeralaPageSchema({
  url,
  breadcrumbName,
  serviceName,
  serviceType,
  serviceDescription,
  areaServed,
  faqs,
}: {
  url: string;
  breadcrumbName: string;
  serviceName: string;
  serviceType: string;
  serviceDescription: string;
  areaServed: string[];
  faqs: KeralaFaqItem[];
}) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: breadcrumbName, item: url },
        ],
      },
      {
        "@type": "Service",
        name: serviceName,
        serviceType,
        description: serviceDescription,
        provider: {
          "@type": "ProfessionalService",
          "@id": `${SITE_URL}/#business`,
          name: "Sayyan Web Solutions",
          telephone: "+918086232426",
          address: {
            "@type": "PostalAddress",
            streetAddress: "Near Kacherippadi Stand, Kacherippadi",
            addressLocality: "Manjeri",
            addressRegion: "Kerala",
            addressCountry: "IN",
            postalCode: "676123",
          },
        },
        areaServed,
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
