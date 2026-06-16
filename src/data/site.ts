/**
 * Single source of truth for the site's identity and the legally-required company
 * identifiers (shown in the footer on every page and on the Contact page). Update here
 * once and it propagates everywhere.
 */

export const site = {
  name: "Volan",
  tagline: "Mașina ta, în ordine.",
  description:
    "Volan ține evidența mașinii tale — ITP, RCA, rovinietă, service și constatare amiabilă — într-o singură aplicație, cu notificări înainte să expire ceva.",
  url: "https://volan.arkheon.tech",
  locale: "ro_RO",
} as const;

/** Operator — datele firmei (din certificatul ONRC). */
export const company = {
  legalName: "LEȘ DAVID Persoană Fizică Autorizată",
  shortName: "LEȘ DAVID PFA",
  cui: "51487165",
  regCom: "F2025009152006",
  euid: "ROONRC.F2025009152006",
  caen: "6210 — Activități de realizare a soft-ului la comandă",
  address: {
    street: "Strada Din Jos nr. 19",
    locality: "Sat Tulghieș, Comuna Mireșu Mare",
    county: "Județul Maramureș",
    country: "România",
  },
  email: "contact@arkheon.tech",
  phone: "0774637115",
  phoneE164: "+40774637115",
  registeredSince: "19.03.2025",
} as const;

export const company_address_line = `${company.address.street}, ${company.address.locality}, ${company.address.county}, ${company.address.country}`;

/** Data ultimei actualizări a documentelor legale. */
export const legalUpdatedAt = "15 iunie 2026";

export const nav = [
  { href: "/#functionalitati", label: "Funcționalități" },
  { href: "/#cum-functioneaza", label: "Cum funcționează" },
  { href: "/#asistent", label: "Asistent AI" },
  { href: "/contact", label: "Contact" },
] as const;

export const legalNav = [
  { href: "/termeni", label: "Termeni și Condiții" },
  { href: "/confidentialitate", label: "Confidențialitate (GDPR)" },
  { href: "/cookies", label: "Politică de Cookies" },
  { href: "/livrare-retur", label: "Livrare și Retur" },
  { href: "/anulare", label: "Anulare comandă" },
  { href: "/stergere-cont", label: "Ștergerea contului" },
  { href: "/contact", label: "Contact" },
] as const;
