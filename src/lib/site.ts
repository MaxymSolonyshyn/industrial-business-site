
export const siteConfig = {
    name: "Industrial Co.",
    shortName: "Industrial Co.",
    url: "https://www.example.com",
    email: "info@example.com",
    telephone: "+39 000 000 0000",
    description:
        "Industrial Co. — industrial supplier providing dependable mechanical, electrical, " +
        "and energy equipment with end-to-end project support worldwide.",
    locale: "en",
    keywords: [
        "industrial equipment",
        "mechanical equipment",
        "electrical equipment",
        "energy equipment",
        "industrial supply",
        "factory audits",
        "Italy",
    ],
    address: {
        street: "Via Esempio, 1",
        postalCode: "20121",
        city: "Milano",
        region: "MI",
        country: "IT",
    },
} as const;

export const routes = ["", "services", "products_and_solutions", "about", "contacts", "privacy"] as const;
