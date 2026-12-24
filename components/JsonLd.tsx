import {
  SITE_URL,
  DEFAULT_OG_IMAGE,
  absoluteUrl,
  organization,
} from "@/lib/seo";

type JsonLdProps = {
  data: Record<string, unknown> | Record<string, unknown>[];
};

export default function JsonLd({ data }: JsonLdProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": ["Organization", "ProfessionalService"],
    name: organization.legalName,
    alternateName: organization.alternateName,
    url: organization.url,
    logo: organization.logo,
    description: organization.description,
    email: organization.email,
    telephone: organization.phone,
    foundingDate: "2019",
    address: {
      "@type": "PostalAddress",
      streetAddress: "9002 Tampines Street 93, #02-50",
      addressLocality: "Singapore",
      postalCode: "528836",
      addressCountry: "SG",
    },
    areaServed: {
      "@type": "Country",
      name: organization.areaServed,
    },
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ],
      opens: "09:00",
      closes: "22:00",
    },
    sameAs: [...organization.sameAs],
    identifier: {
      "@type": "PropertyValue",
      name: "UEN",
      value: organization.uen,
    },
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: organization.alternateName,
    url: `${SITE_URL}/`,
    publisher: {
      "@type": "Organization",
      name: organization.legalName,
    },
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function serviceJsonLd({
  name,
  description,
  path,
}: {
  name: string;
  description: string;
  path: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    url: absoluteUrl(path),
    provider: {
      "@type": "ProfessionalService",
      name: organization.legalName,
      url: SITE_URL,
    },
    areaServed: {
      "@type": "Country",
      name: organization.areaServed,
    },
  };
}

export function blogPostingJsonLd({
  title,
  description,
  slug,
  date,
  author,
  image,
  basePath = "/blog",
}: {
  title: string;
  description: string;
  slug: string;
  date: string;
  author: string;
  image?: string;
  basePath?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: title,
    description,
    datePublished: date,
    dateModified: date,
    author: {
      "@type": "Person",
      name: author,
    },
    publisher: {
      "@type": "Organization",
      name: organization.legalName,
      logo: {
        "@type": "ImageObject",
        url: organization.logo,
      },
    },
    mainEntityOfPage: absoluteUrl(`${basePath}/${slug}`),
    image: `${SITE_URL}${image ?? DEFAULT_OG_IMAGE}`,
  };
}

export function faqPageJsonLd(faqs: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}
