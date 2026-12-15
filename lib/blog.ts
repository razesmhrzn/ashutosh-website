/** Published posts live here. Add approved articles to this array to publish them. */
export type BlogBlock =
  | { type: "paragraph"; text: string }
  | { type: "heading"; text: string; level?: 2 | 3 }
  | { type: "list"; items: string[] }
  | { type: "link"; href: string; label: string };

export type BlogPost = {
  slug: string;
  title: string;
  listingTitle?: string;
  listingCounts?: { views: number; comments: number; likes: number };
  description: string;
  featuredImage: string;
  featuredImageAlt: string;
  publishedAt: string; // YYYY-MM-DD
  author: string;
  seoTitle: string;
  metaDescription: string;
  body: BlogBlock[];
};

export const blogPosts: BlogPost[] = [
  {
    slug: "cleaning-supplies-in-kathmandu",
    title: "Cleaning Supplies in Kathmandu for Offices, Hotels, Schools and Healthcare Facilities",
    listingTitle: "Cleaning Supplies in Kathmandu",
    listingCounts: { views: 0, comments: 0, likes: 5 },
    description: "A practical guide to choosing cleaning chemicals, tools and machinery for offices, commercial buildings, hospitality, education and healthcare facilities.",
    featuredImage: "/assets/article-cleaning-supplies-kathmandu.jpg",
    featuredImageAlt: "Cleaning tools, machinery, chemicals, waste bins and housekeeping supplies",
    publishedAt: "2026-12-14",
    author: "Mamata Malla",
    seoTitle: "Cleaning Supplies in Kathmandu | Ashutosh Trade Nepal",
    metaDescription: "Learn how to choose cleaning chemicals, tools and machinery for offices, hotels, schools, hospitals and other facilities in Kathmandu Valley.",
    body: [
      { type: "paragraph", text: "Keeping a workplace or public facility clean requires more than a few basic products. Offices, commercial buildings, hotels, schools, hospitals and clinics need the right combination of cleaning chemicals, tools and machinery for different surfaces, spaces and cleaning routines." },
      { type: "paragraph", text: "If you are searching for cleaning supplies in Kathmandu, Ashutosh Trade can help you explore practical options for everyday housekeeping and facility-maintenance requirements." },
      { type: "link", href: "/products/cleaning-laundry-chemicals", label: "Explore cleaning and laundry chemicals" },
      { type: "link", href: "/products/cleaning-tools-equipment", label: "Browse cleaning tools and safety supplies" },
      { type: "link", href: "/products/machinery-spare-parts", label: "View cleaning machinery and spare parts" },
      { type: "heading", text: "Choosing the Right Cleaning Supplies" },
      { type: "paragraph", text: "Every facility has different cleaning needs. A small office may require daily surface cleaning and washroom supplies, while a hotel or hospital may need structured cleaning equipment for bedrooms, corridors, washrooms and high-traffic areas." },
      { type: "paragraph", text: "Before purchasing, consider:" },
      { type: "list", items: ["The type of facility and areas being cleaned", "Floor, glass, metal and other surface types", "Daily cleaning frequency", "Available storage space", "Whether cleaning is manual or machine-assisted", "Staff training and safe product handling requirements"] },
      { type: "heading", text: "Cleaning Chemicals for Daily Facility Care" },
      { type: "paragraph", text: "Cleaning chemicals are used for specific tasks and should be selected according to the surface and cleaning purpose." },
      { type: "heading", level: 3, text: "Surface and Multi-Purpose Cleaners" },
      { type: "paragraph", text: "These are useful for desks, counters, doors and other washable surfaces in offices, schools, hotels and commercial buildings." },
      { type: "heading", level: 3, text: "Floor-Care Chemicals" },
      { type: "paragraph", text: "Different floors may require different cleaning approaches. Tile, stone, vinyl and other surfaces should be cleaned with products suitable for their finish and maintenance routine." },
      { type: "heading", level: 3, text: "Washroom Cleaners" },
      { type: "paragraph", text: "Washrooms often need dedicated products for toilets, sinks, tiles and other frequently used surfaces. A clear cleaning schedule helps staff use these products consistently." },
      { type: "heading", level: 3, text: "Glass and Mirror Cleaners" },
      { type: "paragraph", text: "Glass cleaners help maintain windows, mirrors, partitions and display surfaces without leaving visible marks when used correctly." },
      { type: "heading", level: 3, text: "Laundry and Hospitality Chemicals" },
      { type: "paragraph", text: "Hotels and other hospitality facilities may require cleaning and laundry products for guest rooms, linen-care routines and housekeeping operations." },
      { type: "paragraph", text: "Always follow the product label, dilution instructions and safety guidance. Chemicals should be stored securely and handled by trained staff." },
      { type: "heading", text: "Cleaning Tools for Manual Housekeeping" },
      { type: "paragraph", text: "Manual tools remain essential even when a facility uses cleaning machines. Useful tools may include:" },
      { type: "list", items: ["Mops and mop handles", "Buckets and wringers", "Brooms and dustpans", "Brushes and scrubbers", "Squeegees", "Microfiber cloths", "Cleaning carts", "Warning signs", "Protective gloves and related safety supplies"] },
      { type: "paragraph", text: "For example, a school may use brooms and microfiber cloths for classrooms, mops for corridors and warning signs during wet-floor cleaning. A hotel housekeeping team may use carts to organize chemicals, cloths and tools while moving between rooms." },
      { type: "heading", text: "Cleaning Machinery for Larger Spaces" },
      { type: "paragraph", text: "Cleaning machinery can support teams working across large floors or high-traffic areas. Depending on the facility, equipment may include:" },
      { type: "heading", level: 3, text: "Vacuum Cleaners" },
      { type: "paragraph", text: "Vacuum cleaners are useful for removing dust and dry debris from offices, carpets, guest rooms and common areas." },
      { type: "heading", level: 3, text: "Wet-and-Dry Vacuums" },
      { type: "paragraph", text: "These machines can support cleaning tasks involving both dry debris and liquid recovery, subject to the machine’s intended use." },
      { type: "heading", level: 3, text: "Scrubber Dryers" },
      { type: "paragraph", text: "Scrubber dryers are designed for floor-cleaning routines in larger commercial or institutional spaces. They can help combine scrubbing and water recovery in one process." },
      { type: "heading", level: 3, text: "Floor Polishers" },
      { type: "paragraph", text: "Floor polishers may be suitable for facilities that maintain specific hard-floor finishes. The correct pad, chemical and operating method should be selected for the floor type." },
      { type: "heading", level: 3, text: "Pressure Washers" },
      { type: "paragraph", text: "Pressure washers may be useful for suitable outdoor or heavy-duty cleaning applications. Operators should follow safety procedures and avoid using excessive pressure on delicate surfaces." },
      { type: "heading", text: "Cleaning Supplies for Different Facilities" },
      { type: "heading", level: 3, text: "Offices and Commercial Buildings" },
      { type: "paragraph", text: "Office cleaning programs commonly include:" },
      { type: "list", items: ["Desk and surface cleaners", "Glass cleaners", "Washroom chemicals", "Mops, microfiber cloths and squeegees", "Vacuum cleaners", "Waste-management supplies"] },
      { type: "paragraph", text: "Cleaning schedules can be organized around reception areas, workspaces, meeting rooms, kitchens, washrooms and shared spaces." },
      { type: "heading", level: 3, text: "Hotels and Hospitality Facilities" },
      { type: "paragraph", text: "Hotels may need supplies for:" },
      { type: "list", items: ["Guest rooms", "Bathrooms", "Corridors and lobbies", "Restaurants and service areas", "Laundry and linen-care routines", "Outdoor or entrance areas"] },
      { type: "paragraph", text: "Housekeeping teams may benefit from organized cleaning carts, clearly labelled products and equipment suited to the property’s floor surfaces." },
      { type: "heading", level: 3, text: "Schools and Colleges" },
      { type: "paragraph", text: "Educational facilities often require supplies for classrooms, staff areas, laboratories, washrooms, corridors and outdoor spaces. Products should be selected with safe handling, storage and staff training in mind." },
      { type: "heading", level: 3, text: "Hospitals and Clinics" },
      { type: "paragraph", text: "Hospitals and clinics have specialized hygiene and cleaning requirements. Cleaning products, tools and machinery should be chosen according to the facility’s procedures and professional guidance. Staff should follow all applicable safety and infection-control protocols." },
      { type: "heading", text: "How to Plan a Cleaning-Supply Purchase" },
      { type: "paragraph", text: "A practical purchasing process can begin with a simple list:" },
      { type: "list", items: ["Identify the areas that require cleaning.", "List the surfaces and cleaning tasks in each area.", "Separate daily, weekly and occasional requirements.", "Match chemicals and tools to each task.", "Identify where machinery could improve efficiency.", "Confirm storage, handling and staff-training needs.", "Request product information before placing an order."] },
      { type: "paragraph", text: "For example, an office may need regular surface cleaning, washroom care and carpet vacuuming. A commercial building may additionally require floor machines, cleaning carts and equipment for larger common areas." },
      { type: "heading", text: "Why Local Product Guidance Can Help" },
      { type: "paragraph", text: "Buying cleaning supplies in Kathmandu from a local supplier can make it easier to discuss your facility, usage requirements and available options. You can ask about:" },
      { type: "list", items: ["Suitable product categories", "Chemical usage and dilution", "Tool and machine compatibility", "Replacement parts or accessories", "Packaging and refill requirements", "Delivery and enquiry procedures"] },
      { type: "paragraph", text: "The best choice depends on your facility rather than on a single product label or brand name." },
      { type: "heading", text: "Frequently Asked Questions" },
      { type: "heading", level: 3, text: "What cleaning supplies are needed for an office?" },
      { type: "paragraph", text: "Most offices need surface cleaners, glass cleaners, washroom products, microfiber cloths, mops, brooms, waste supplies and vacuum-cleaning equipment." },
      { type: "heading", level: 3, text: "Should I buy cleaning chemicals and tools separately?" },
      { type: "paragraph", text: "They can be purchased separately, but it is important to ensure that the tools are suitable for the chemicals and surfaces being cleaned." },
      { type: "heading", level: 3, text: "Which cleaning machinery is suitable for a commercial building?" },
      { type: "paragraph", text: "The right machinery depends on floor area, floor type, cleaning frequency and available staff. Vacuum cleaners, wet-and-dry vacuums, scrubber dryers and floor machines may be considered for different tasks." },
      { type: "heading", level: 3, text: "Can one cleaning product be used on every surface?" },
      { type: "paragraph", text: "Not always. Products should be checked for compatibility with the surface and used according to the label instructions." },
      { type: "heading", level: 3, text: "How can I choose supplies for a hotel or hospital?" },
      { type: "paragraph", text: "Start by listing the facility’s rooms, surfaces, cleaning routines and safety requirements. Then request product guidance based on those specific needs." },
      { type: "heading", text: "Find Cleaning Supplies in Kathmandu" },
      { type: "paragraph", text: "Ashutosh Trade supplies cleaning chemicals, cleaning tools and cleaning machinery for offices, commercial buildings, hotels, schools, colleges, hospitals, clinics and other facilities in the Kathmandu Valley." },
      { type: "paragraph", text: "Contact Ashutosh Trade to discuss your cleaning requirements and explore suitable housekeeping and facility-supply options for your organization." },
      { type: "link", href: "/contact", label: "Contact Ashutosh Trade about your requirements" },
    ],
  },
];

export const publishedBlogPosts = [...blogPosts].sort((a, b) =>
  b.publishedAt.localeCompare(a.publishedAt),
);

export const blogPostBySlug = Object.fromEntries(
  publishedBlogPosts.map(post => [post.slug, post]),
) as Record<string, BlogPost>;
