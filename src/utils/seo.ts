export const SEO_CONFIG = {
  site: {
    url: "https://smrx.vercel.app",
    title: "Shekh Mohibur Rahman - Founder & CEO, Piccoit | Python & Django Developer",
    description:
      "Founder & CEO of Piccoit, building web applications with Python, Django and PostgreSQL. Explore my products: Talk2Air, IT Inventory, Clipmaker and Free Online Tools.",
    image:
      "https://avatars.githubusercontent.com/u/119482264?s=400&u=528b8a3ab360e942989b48ebb5c448eabb6657ac&v=4",
    twitterHandle: "@mdmohibur_",
    twitterUrl: "https://x.com/mdmohibur_",
    name: "Shekh Mohibur Rahman",
    email: "mohibur.rahman2003@gmail.com",
    phone: "+8801849314613",
    location: "Bangladesh",
  },

  keywords: [
    "Python developer",
    "Django developer",
    "Founder Piccoit",
    "full stack developer",
    "PostgreSQL",
    "Flask",
    "web development",
    "JavaScript",
    "Tailwind CSS",
    "portfolio",
  ],

  schemas: {
    person: {
      "@type": "Person",
      "@id": "https://smrx.vercel.app/#person",
      name: "Shekh Mohibur Rahman",
      url: "https://smrx.vercel.app/",
      jobTitle: "Founder & CEO, Piccoit",
      email: "mohibur.rahman2003@gmail.com",
      telephone: "+8801849314613",
      worksFor: {
        "@type": "Organization",
        name: "Piccoit",
        url: "https://piccoit.com",
      },
    },

    organization: {
      "@type": "Organization",
      name: "Piccoit",
      url: "https://piccoit.com",
      logo: "https://piccoit.com/static/landing/img/piccoit-icon-180.png",
      sameAs: [
        "https://github.com/shekhmohibur",
        "https://facebook.com/mdmohib01",
      ],
    },
  },
};

export function generateMetaTags(
  title: string = SEO_CONFIG.site.title,
  description: string = SEO_CONFIG.site.description,
  image: string = SEO_CONFIG.site.image,
) {
  return {
    title,
    description,
    image,
  };
}

export function generateJsonLd(schema: Record<string, any>) {
  return {
    __html: JSON.stringify(schema),
  };
}

// Utility to create canonical URL
export function getCanonicalUrl(path: string = "/") {
  return `${SEO_CONFIG.site.url}${path}`;
}

// Rich snippet for skills
export function getSkillsSchema(skills: string[]) {
  return {
    "@type": "Thing",
    knowsAbout: skills,
  };
}

// FAQ Schema for frequently asked questions
export function getFaqSchema(
  faqs: Array<{ question: string; answer: string }>,
) {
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
