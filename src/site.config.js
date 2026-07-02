// ============================================================
// SREE AMMAN BOREWELLS — Site-wide configuration
// Update phone numbers, email and domain here; every page,
// schema block and CTA reads from this single file.
// ============================================================

module.exports = {
  business: {
    name: "Sree Amman Borewells",
    legalName: "Sree Amman Borewells",
    tagline: "Trusted Borewell Drilling Experts for Homes, Industries & Large-Scale Projects",
    // PLACEHOLDER — replace with the real numbers before go-live
    phone: "+91 98765 43210",
    phoneHref: "+919876543210",
    whatsapp: "919876543210",
    email: "info@sreeammanborewells.com",
    address: {
      street: "GST Road", // PLACEHOLDER — replace with full street address
      locality: "Tambaram",
      region: "Chennai, Tamil Nadu",
      postalCode: "600045", // PLACEHOLDER
      country: "IN"
    },
    geo: { lat: 12.9249, lng: 80.1000 }, // PLACEHOLDER — Tambaram approx.
    hours: "Mo-Su 07:00-20:00",
    founded: "2008", // PLACEHOLDER — replace with actual year
    gst: "33XXXXXXXXXXXXX" // PLACEHOLDER — replace with real GSTIN
  },

  // Canonical domain used for canonical tags, OG tags and sitemap.xml.
  // PLACEHOLDER — replace with the purchased domain before deployment.
  domain: "https://www.sreeammanborewells.com",

  stats: [
    { value: 15, suffix: "+", label: "Years of Drilling Experience" },
    { value: 6, suffix: "", label: "Advanced Borewell Rigs" },
    { value: 4800, suffix: "+", label: "Borewells Successfully Drilled" },
    { value: 1500, suffix: " ft", label: "Maximum Drilling Depth" }
  ],

  serviceAreas: [
    "Tambaram", "East Tambaram", "West Tambaram", "Selaiyur", "Camp Road",
    "Rajakilpakkam", "Sembakkam", "Medavakkam", "Madambakkam", "Vengaivasal",
    "Perungalathur", "Peerkankaranai", "Vandalur", "Mannivakkam", "Mudichur",
    "Urapakkam", "Guduvanchery", "Nandivaram", "Kayarambedu", "Potheri",
    "Kattankulathur", "Maraimalai Nagar", "Ford SIPCOT", "Mahindra World City",
    "Singaperumal Koil", "Paranur", "Sattamangalam", "Acharapakkam Road",
    "Melmaruvathur Road", "Chengalpattu", "Thirukazhukundram", "Chromepet",
    "Pallavaram", "Anakaputhur", "Pozhichalur", "Hasthinapuram", "Chitlapakkam",
    "Tambaram Sanatorium", "Adhanur", "Walajabad Road", "GST Road Industrial Belt",
    "OMR Corridor", "ECR Corridor", "Sholinganallur", "Sriperumbudur",
    "Kanchipuram", "Tiruvallur", "Villupuram", "Cuddalore", "Puducherry"
  ],

  nav: [
    { label: "Home", href: "/" },
    {
      label: "Services", href: "/services/",
      children: [
        { label: "Borewell Drilling", href: "/services/borewell-drilling/" },
        { label: "Deep Borewell Drilling", href: "/services/deep-borewell-drilling/" },
        { label: "Industrial Borewell", href: "/services/industrial-borewell/" },
        { label: "Residential Borewell", href: "/services/residential-borewell/" },
        { label: "Agricultural Borewell", href: "/services/agricultural-borewell/" },
        { label: "Borewell Cleaning", href: "/services/borewell-cleaning/" },
        { label: "Borewell Flushing", href: "/services/borewell-flushing/" },
        { label: "Compressor Cleaning", href: "/services/compressor-cleaning/" },
        { label: "Pump Installation", href: "/services/pump-installation/" },
        { label: "Borewell Recharging", href: "/services/borewell-recharging/" },
        { label: "Borewell Maintenance", href: "/services/borewell-maintenance/" },
        { label: "Yield Testing", href: "/services/yield-testing/" }
      ]
    },
    { label: "Corporate", href: "/corporate/" },
    { label: "Projects", href: "/projects/" },
    {
      label: "Locations", href: "/locations/",
      children: [
        { label: "Chennai", href: "/locations/borewell-drilling-chennai/" },
        { label: "Tambaram", href: "/locations/borewell-drilling-tambaram/" },
        { label: "Chengalpattu", href: "/locations/borewell-drilling-chengalpattu/" },
        { label: "OMR", href: "/locations/borewell-drilling-omr/" },
        { label: "ECR", href: "/locations/borewell-drilling-ecr/" },
        { label: "Sholinganallur", href: "/locations/borewell-drilling-sholinganallur/" },
        { label: "Sriperumbudur", href: "/locations/borewell-drilling-sriperumbudur/" },
        { label: "Kanchipuram", href: "/locations/borewell-drilling-kanchipuram/" },
        { label: "Tiruvallur", href: "/locations/borewell-drilling-tiruvallur/" },
        { label: "Puducherry", href: "/locations/borewell-drilling-puducherry/" },
        { label: "Villupuram", href: "/locations/borewell-drilling-villupuram/" },
        { label: "Cuddalore", href: "/locations/borewell-drilling-cuddalore/" }
      ]
    },
    {
      label: "Company", href: "/about/",
      children: [
        { label: "About Us", href: "/about/" },
        { label: "Machinery / Our Rigs", href: "/machinery/" },
        { label: "Industries We Serve", href: "/industries/" },
        { label: "Gallery", href: "/gallery/" }
      ]
    },
    { label: "Blog", href: "/blog/" },
    { label: "Contact", href: "/contact/" }
  ]
};
