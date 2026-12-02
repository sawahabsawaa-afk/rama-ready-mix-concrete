export const locationUrl = "https://maps.app.goo.gl/ba3wXxF43EkhN5uk6?g_st=ac";

// Owner-supplied phone numbers and email; working hours are still a placeholder.
export const contact = {
  phones: ["+91 95813 11155", "+91 95814 11155"],
  email: "sales@shreeramarmc.com",
  hours: "Mon – Sat, 8:00 AM – 7:00 PM",
};

export const telHref = (phone: string) => `tel:${phone.replace(/\s/g, "")}`;
export const mailHref = `mailto:${contact.email}`;

export const navigation = [
  { label: "Home", to: "/" },
  { label: "About Us", to: "/about" },
  { label: "Our Products", to: "/products" },
  { label: "Why Us", to: "/why-us" },
  { label: "Projects", to: "/projects" },
  { label: "Contact Us", to: "/contact" },
] as const;

export const grades = [
  { name: "M10 – M15", use: "PCC, levelling courses, flooring base and non-structural work." },
  { name: "M20 – M25", use: "Residential slabs, beams, columns, footings and RCC work." },
  { name: "M30 – M35", use: "Commercial buildings, heavy slabs, pavements and industrial floors." },
  { name: "M40", use: "Our highest standard grade — heavily loaded columns, beams and demanding structural work." },
  { name: "Customised", use: "Grades and mixes made to your engineer's specification, for work the standard grades do not cover." },
];

export const services = [
  { title: "Concrete Pumping", text: "Our pumps place concrete exactly where it is needed — upper floors, deep foundations and hard-to-reach corners of the site. Pumping is faster and cleaner than moving concrete by hand, and it keeps the pour continuous so the structure sets as one solid piece." },
  { title: "Dispatch Services", text: "Our dispatch team plans every delivery around your pour. Trucks leave the plant in the right order and at the right gap, so concrete reaches your site fresh, your crew is never left waiting, and large pours carry on without a break." },
  { title: "Mix Consultation", text: "Not sure which mix suits your work? Our team studies your structure, site conditions and schedule, then recommends the right grade and mix. You get straightforward advice before you order, and guidance on placing and curing afterwards." },
  { title: "Customised Grades", text: "Beyond our standard M10 to M40 range, we design and supply customised grades to your engineer's specification — adjusted for strength, workability, setting time or durability, and tested before they leave the plant." },
];

export const specialties = [
  { title: "Self-Compacting Concrete", text: "Flows into dense rebar and complex forms without vibration." },
  { title: "Pump Mix Concrete", text: "Designed for smooth pumping to upper floors and long distances." },
  { title: "Waterproof Concrete", text: "Admixture-enhanced mixes for basements, tanks and roofs." },
  { title: "Fibre Reinforced Concrete", text: "Improved crack resistance for floors and pavements." },
  { title: "Early Strength Concrete", text: "Faster de-shuttering to keep tight schedules on track." },
  { title: "Light Weight Concrete", text: "Lower dead load for fillings, partitions and roof slopes." },
];

export const stats = [
  { value: "M10–M40", label: "Concrete grades" },
  { value: "100%", label: "Batch-tested mixes" },
  { value: "On-time", label: "Planned deliveries" },
  { value: "24×7", label: "Site support on request" },
];

export function pageHead(title: string, description: string) {
  const full = `${title} | Shree Rama Ready Mix Concrete`;
  return {
    meta: [
      { title: full },
      { name: "description", content: description },
      { property: "og:title", content: full },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  };
}

