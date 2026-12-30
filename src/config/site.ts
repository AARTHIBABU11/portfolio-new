/**
 * Central configuration for local assets, proof links, and contact handling.
 *
 * Local asset locations:
 * - Portrait photo: public/aarthi-new.jpeg
 * - Résumé PDF:     public/downloads/Aarthi-Babu-Resume.pdf
 *
 * Optional proof links:
 * Add your GeeksforGeeks profile or competition certificate URLs below
 * and clickable verification links will appear automatically on the site.
 */
export const siteConfig = {
  name: "Aarthi Babu",
  email: "aarthi200611@gmail.com",
  phoneDisplay: "+91 63744 60114",
  phoneHref: "tel:+916374460114",
  profileImageUrl: "/aarthi-new.jpeg" as string | null,
  profileImageAlt: "Portrait of Aarthi Babu",
  resumeUrl: "/downloads/Aarthi-Babu-Resume.pdf" as string | null,
  resumeFileName: "Aarthi-Babu-Resume.pdf",
  proofLinks: {
    leetcodeUrl: "https://leetcode.com/aarthi2006",
    gfgUrl: null as string | null,
    cipherCertificateUrl: null as string | null,
    debuggingCertificateUrl: null as string | null,
  },
  contactEndpoint: import.meta.env.VITE_CONTACT_ENDPOINT?.trim() || "",
};
