
export const siteConfig = {
    name: "Industrial Co.",
    shortName: "Industrial Co.",
    url: "https://www.example.com",
    email: "info@example.com",
    telephone: "+39 000 000 0000",
    description:
        "Industrial Co. sources electrical, rotating and process equipment for energy and industrial " +
        "projects, with procurement, inspection and after-sales support in one place.",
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
