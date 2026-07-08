import { advocate, blogPosts, faqs, practiceAreas, socialLinks } from "./site.js";

const siteUrl = "https://example.com";

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": ["LegalService", "LocalBusiness"],
    name: `Advocate ${advocate.name}`,
    url: siteUrl,
    email: advocate.email,
    telephone: advocate.phones.map((phone) => `+91${phone}`),
    address: {
      "@type": "PostalAddress",
      streetAddress: "No.132/114, Ennore High Road, Karnesan Nagar, Korukkupet",
      addressLocality: "Chennai",
      addressRegion: "Tamil Nadu",
      postalCode: "600021",
      addressCountry: "IN"
    },
    areaServed: ["Chennai", "Korukkupet", "Madras High Court"],
    sameAs: socialLinks.filter((link) => !["call", "whatsapp"].includes(link.key)).map((link) => link.url)
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Advocate M. Tamilselvan",
    url: siteUrl,
    potentialAction: {
      "@type": "SearchAction",
      target: `${siteUrl}/resources?search={search_term_string}`,
      "query-input": "required name=search_term_string"
    }
  };
}

export function faqSchema(items = faqs) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map(([question, answer]) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: {
        "@type": "Answer",
        text: answer
      }
    }))
  };
}

export function breadcrumbSchema(items) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${siteUrl}${item.path}`
    }))
  };
}

export function articleSchema(post) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    author: {
      "@type": "Person",
      name: post.author
    },
    publisher: organizationSchema(),
    mainEntityOfPage: `${siteUrl}/resources/${post.slug}`
  };
}

export function blogSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: "Legal Resources",
    blogPost: blogPosts.map((post) => ({
      "@type": "BlogPosting",
      headline: post.title,
      url: `${siteUrl}/resources/${post.slug}`
    }))
  };
}

export function serviceSchema(area) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: area.title,
    description: area.description,
    provider: organizationSchema(),
    areaServed: "Chennai"
  };
}

export { blogPosts, practiceAreas };
