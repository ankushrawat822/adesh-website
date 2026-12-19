// js/site-config.js — the ONLY place personal facts live
window.SITE = {
  name: "Adesh Rawat",
  designation: "Advocate",
  city: "Indore, Madhya Pradesh",
  whatsapp: "91XXXXXXXXXX",          // [[PLACEHOLDER]] country code + number, no "+" or spaces
  phone: "+91 XXXXX XXXXX",          // [[PLACEHOLDER]]
  email: "",                          // [[PLACEHOLDER]]
  address: "",                        // [[PLACEHOLDER]]
  mapsUrl: "",                        // [[PLACEHOLDER]] Google Maps link to the office (optional)
  hours: "Mon–Sat, 10:00 am – 7:00 pm", // [[PLACEHOLDER]] confirm
  enrolment: { council: "Bar Council of Madhya Pradesh", number: "", year: "2023" }, // number: [[PLACEHOLDER]] enrolment number still needed
  education: [                        // [{ degree, institution, year }]
    { degree: "BA LLB", institution: "Indore Institute of Law", year: "2017–2022" },
    { degree: "LLM", institution: "", year: "" }   // [[PLACEHOLDER]] institution and year
  ],
  memberships: [],                    // ["Name of bar association", ...] confirmed memberships only
  courts: [                           // confirmed courts only
    "High Court of Madhya Pradesh, Indore",
    "High Court of Madhya Pradesh, Jabalpur"      // listed on public eCourtsIndia records; owner to confirm
  ],
  achievements: [                     // ["Reported judgment with citation", ...] only if supplied
    "Registered Trademark Attorney / IP Agent (Code: 53139)",
    "Counsel for the petitioner in a criminal miscellaneous petition, Dashrath Solanki (disposed), High Court of Madhya Pradesh",
    "Counsel for the petitioner in a criminal miscellaneous petition, Adnan (pending), High Court of Madhya Pradesh",
    "Counsel for the petitioner in a civil writ petition, Shashank Mahule, High Court of Madhya Pradesh, Jabalpur"
  ],                                  // filings taken from public eCourtsIndia records; owner to confirm
  languages: ["Hindi", "English"],
  links: { linkedin: "", advocateindex: "" }, // [[PLACEHOLDER]] profile URLs; shown in the footer only when filled
  stats: {                            // shown ONLY if all three are filled
    yearsOfPractice: null,
    matters: null,
    practiceAreas: 8
  },
  showTestimonials: false,            // only true with genuine, consented testimonials
  testimonials: []                    // [{ quote, name or initials, matterType }]
};
