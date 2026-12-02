import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { AreaPageLayout, type AreaPageContent } from "@/components/AreaPage";
import { business } from "@/data/business";

const title = "A1(M) Breakdown Recovery, Catterick to Durham | FSR Recovery";
const description = "24/7 breakdown recovery on the A1(M) around Catterick, Scotch Corner, Darlington and Durham. Call FSR Recovery Group on +44 7888 502989.";
const path = "/areas/a1m";

const ogImage = "/images/a1m-breakdown-recovery-flatbed.webp";

export const metadata: Metadata = {
  title: { absolute: title }, description,
  alternates: { canonical: path }, robots: { index: true, follow: true },
  openGraph: {
    title, description, url: path, type: "website", siteName: business.name, locale: "en_GB",
    images: [{ url: ogImage, width: 1536, height: 1024, alt: "Car being loaded onto a flatbed recovery truck on a dual carriageway near the A1(M)" }],
  },
  twitter: { card: "summary_large_image", title, description, images: [ogImage] },
};

const content: AreaPageContent = {
  category: "road",
  eyebrow: "A1(M)",
  h1: "24/7 Breakdown Recovery on the A1(M)",
  heroIntro: "A breakdown on the A1(M) needs a careful, safety-first response. FSR Recovery Group provides 24/7 recovery along the A1(M) through County Durham and North Yorkshire, including the junctions near Darlington, Scotch Corner, Catterick and Durham.",
  heroImage: ogImage,
  heroImageAlt: "Car being loaded onto a flatbed recovery truck on a dual carriageway near the A1(M)",
  badges: ["Available 24/7", "Motorway Recovery", "Cars & Vans"],
  introHeading: "Recovery Along the A1(M)",
  introParagraphs: [
    "The A1(M) is the main north-south motorway through our coverage area, running past Darlington, Scotch Corner, Catterick and Durham on its way between Yorkshire and the North East. A breakdown here — whether on the carriageway, a hard shoulder or a slip road — puts you and other drivers at risk, so a careful response matters.",
    "FSR Recovery Group is regularly called to breakdowns and accidents on the A1(M), and we follow appropriate safety procedures for motorway recovery, including working with the emergency services when required.",
    <>{"If you've broken down on the A1(M), stay safe first — if possible, move to the hard shoulder or a place of relative safety, keep your hazard lights on, and call us with your exact location, including the nearest junction number if you know it. Our guide on "}<Link href="/blog/broken-down-on-the-a1m" className="font-semibold text-red hover:underline">{"what to do if you break down on the A1(M)"}</Link>{" explains each step."}</>,
    "If you are stranded in moving traffic and cannot safely leave the vehicle, stay inside with your seat belt fastened and hazard lights on, call 999 and ask for the police, and do not attempt to cross moving traffic. Once you and the vehicle are safe, call us to arrange recovery.",
  ],
  localHighlightsTitle: "A1(M) Coverage Highlights",
  localHighlights: [
    "Darlington and Scotch Corner junctions",
    "Catterick and the A1(M)/A66 interchange",
    "Durham and the approach to Chester-le-Street",
    "Connections to Newcastle and the wider A1 corridor",
  ],
  situationsTitle: "Common A1(M) Breakdown Situations",
  situationsIntro: "These are among the most frequent reasons drivers call us for recovery on the A1(M).",
  situations: [
    { icon: "fa-solid fa-gears", title: "Sudden Mechanical Failure", text: "A mechanical fault at motorway speed on the A1(M) needs careful recovery to a safe location." },
    { icon: "fa-solid fa-car-battery", title: "Flat Battery", text: "A vehicle that won't restart after stopping on the A1(M) hard shoulder is a common recovery callout." },
    { icon: "fa-solid fa-circle-notch", title: "Tyre Blowout", text: "A tyre blowout on the A1(M) can be dangerous — we recover the vehicle once it's safe to do so." },
    { icon: "fa-solid fa-temperature-high", title: "Overheating", text: "An overheating engine on a long A1(M) journey is recovered before it causes further damage." },
    { icon: "fa-solid fa-car-burst", title: "Accident Recovery", text: "Following a collision on the A1(M), we provide careful vehicle recovery in coordination with other responders where needed." },
    { icon: "fa-solid fa-gas-pump", title: "Running Out of Fuel", text: <>{"Running low on fuel on a long stretch of the A1(M) can happen to anyone — we can bring fuel to you ("}<Link href="/services/refueling" className="font-semibold text-red hover:underline">{"refueling"}</Link>{")."}</> },
  ],
  featured: [
    {
      image: "/images/a1m-equipped-recovery-van.webp",
      imageAlt: "Technician selecting recovery equipment from a fully stocked van at night",
      eyebrow: "Ready for Anything",
      heading: "Fully Equipped, Day or Night",
      text: "Our recovery vehicles carry the equipment needed for safe assistance on the A1(M) at any hour — from winching gear to roadside tools — so we're ready to get to work as soon as we arrive.",
    },
    {
      image: "/images/a1m-customer-handover.webp",
      imageAlt: "Technician talking through the paperwork with a customer beside their recovered car",
      eyebrow: "Clear Communication",
      heading: "Talking You Through Your Options",
      text: "Once we reach you, we'll explain what's happened and the options available — roadside assistance, recovery or onward transport — so you know exactly what to expect before we get moving.",
    },
  ],
  serviceDescriptions: {"jumpstart-services": "Battery jumpstart assistance when a flat battery leaves you stranded.", "changing-spare-tyre": "Roadside spare tyre fitting to get you moving again safely.", "accident-emergency-assistance": "Careful vehicle recovery following a road traffic accident."},
  faqs: [
    { question: "Do you recover vehicles broken down on the A1(M) hard shoulder?", answer: <>{"Yes, we respond to breakdowns on the A1(M) hard shoulder, following appropriate motorway safety procedures throughout."}</> },
    { question: "What junctions of the A1(M) do you cover?", answer: <>{"We cover the A1(M) through our region, including the junctions near Darlington, Scotch Corner, Catterick and Durham. Call us with your nearest junction number."}</> },
    { question: "What should I do if I break down on the A1(M)?", answer: <>{"If possible, move to the hard shoulder or a place of relative safety, switch on your hazard lights, and call us with your exact location before staying somewhere safe until we arrive. Our guide on "}<Link href="/blog/broken-down-on-the-a1m" className="font-semibold text-red hover:underline">{"what to do if you break down on the A1(M)"}</Link>{" explains each step."}</> },
    { question: "Can you recover a vehicle after an accident on the A1(M)?", answer: <>{"Yes, we provide vehicle recovery following accidents on the A1(M), working carefully and in coordination with other emergency responders where required."}</> },
    { question: "Is A1(M) recovery available at night?", answer: <>{"Yes, FSR Recovery Group operates 24/7 on the A1(M), including overnight and weekend breakdowns."}</> },
    { question: "Can you take my vehicle from the A1(M) to a garage?", answer: <>{"Yes, once recovered from the A1(M), we can transport your vehicle to an agreed garage, home address or other suitable destination."}</> },
    { question: "Do you cover the A1(M) near Scotch Corner?", answer: <>{"Yes, the Scotch Corner interchange, where the A1(M) meets the A66, is within our regular coverage area."}</> },
    { question: "Does it matter which side of the A1(M) I'm on?", answer: <>{"Yes. Tell us whether you're northbound or southbound, and the last junction you passed. The two carriageways can be a long way apart by road, so the direction helps us reach the right side first time."}</> },
    { question: "How do I find my exact location on the A1(M)?", answer: <>{"Look for the numbers and letters on the marker posts or driver location signs along the edge of the road and read them to us, or share your location from a mapping app ("}<a href="https://nationalhighways.co.uk/road-safety/breakdowns/" target="_blank" rel="noopener" className="font-semibold text-red hover:underline">{"National Highways"}</a>{")."}</> },
    { question: "Can you recover an automatic or a car with an electronic handbrake?", answer: <>{"Tell us when you call if the vehicle is automatic, has an electronic parking brake, or won't roll or steer. That tells us how the vehicle needs to be loaded, and we'll explain the options before we set off."}</> },
    { question: "I'm a long way from home. Can you take my vehicle back?", answer: <>{"Tell us where you'd like the vehicle to go. We can discuss recovering it to a local garage or "}<Link href="/services/vehicle-transporting" className="font-semibold text-red hover:underline">{"transporting it"}</Link>{" to your home or another agreed destination."}</> },
    { question: "Is the A1 north of Birtley still the A1(M)?", answer: <>{"No. The A1(M) section through our area ends at Birtley in Tyne and Wear, and the road continues north as the A1 ("}<a href="https://en.wikipedia.org/wiki/A1(M)_motorway" target="_blank" rel="noopener" className="font-semibold text-red hover:underline">{"A1(M) motorway – Wikipedia"}</a>{"). If you're not sure which road you're on, describe the last junction or services you passed."}</> },
    { question: "How much does recovery from the A1(M) cost?", answer: <>{"It depends on where the vehicle is, what's wrong with it and where it needs to go. Call +44 7888 502989 with those details and we'll explain the price before the recovery is arranged."}</> },
  ],
  ctaHeading: "Broken Down on the A1(M)?",
  ctaText: "Call or WhatsApp FSR Recovery Group now with your exact location and nearest junction, and we'll talk you through what happens next.",
  nearbyAreas: [
    { label: "Durham", href: "/areas/durham" },
    { label: "Catterick", href: "/areas/catterick" },
    { label: "A66 Recovery", href: "/areas/a66" },
  ],
};

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://fsrrecoverygroups.co.uk/"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Areas",
          "item": "https://fsrrecoverygroups.co.uk/areas"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "A1(M)",
          "item": "https://fsrrecoverygroups.co.uk/areas/a1m"
        }
      ]
    },
    {
      "@type": "Service",
      "@id": "https://fsrrecoverygroups.co.uk/areas/a1m#service",
      "name": "24/7 Breakdown Recovery on the A1(M)",
      "description": "Vehicle recovery and roadside assistance for cars and light vans on the A1(M) through North Yorkshire and County Durham, including the junctions near Catterick, Scotch Corner, Darlington and Durham, 24/7.",
      "serviceType": "Vehicle recovery and roadside assistance",
      "provider": {
        "@type": "AutomotiveBusiness",
        "@id": "https://fsrrecoverygroups.co.uk/#business",
        "name": "FSR Recovery Group",
        "telephone": "+447888502989",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "135 Gladstone St",
          "addressLocality": "Darlington",
          "postalCode": "DL3 6LB",
          "addressCountry": "GB"
        }
      },
      "areaServed": [
        {
          "@type": "Place",
          "name": "A1(M)"
        },
        {
          "@type": "Place",
          "name": "Catterick, North Yorkshire"
        },
        {
          "@type": "Place",
          "name": "Scotch Corner"
        },
        {
          "@type": "City",
          "name": "Darlington"
        },
        {
          "@type": "City",
          "name": "Durham"
        }
      ],
      "url": "https://fsrrecoverygroups.co.uk/areas/a1m",
      "availableChannel": {
        "@type": "ServiceChannel",
        "servicePhone": {
          "@type": "ContactPoint",
          "telephone": "+447888502989",
          "contactType": "customer service",
          "availableLanguage": "English"
        }
      }
    },
    {
      "@type": "FAQPage",
      "@id": "https://fsrrecoverygroups.co.uk/areas/a1m#faq",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Do you recover vehicles broken down on the A1(M) hard shoulder?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes, we respond to breakdowns on the A1(M) hard shoulder, following appropriate motorway safety procedures throughout."
          }
        },
        {
          "@type": "Question",
          "name": "What junctions of the A1(M) do you cover?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "We cover the A1(M) through our region, including the junctions near Darlington, Scotch Corner, Catterick and Durham. Call us with your nearest junction number."
          }
        },
        {
          "@type": "Question",
          "name": "What should I do if I break down on the A1(M)?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "If possible, move to the hard shoulder or a place of relative safety, switch on your hazard lights, and call us with your exact location before staying somewhere safe until we arrive. Our guide on what to do if you break down on the A1(M) explains each step."
          }
        },
        {
          "@type": "Question",
          "name": "Can you recover a vehicle after an accident on the A1(M)?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes, we provide vehicle recovery following accidents on the A1(M), working carefully and in coordination with other emergency responders where required."
          }
        },
        {
          "@type": "Question",
          "name": "Is A1(M) recovery available at night?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes, FSR Recovery Group operates 24/7 on the A1(M), including overnight and weekend breakdowns."
          }
        },
        {
          "@type": "Question",
          "name": "Can you take my vehicle from the A1(M) to a garage?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes, once recovered from the A1(M), we can transport your vehicle to an agreed garage, home address or other suitable destination."
          }
        },
        {
          "@type": "Question",
          "name": "Do you cover the A1(M) near Scotch Corner?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes, the Scotch Corner interchange, where the A1(M) meets the A66, is within our regular coverage area."
          }
        },
        {
          "@type": "Question",
          "name": "Does it matter which side of the A1(M) I'm on?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Tell us whether you're northbound or southbound, and the last junction you passed. The two carriageways can be a long way apart by road, so the direction helps us reach the right side first time."
          }
        },
        {
          "@type": "Question",
          "name": "How do I find my exact location on the A1(M)?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Look for the numbers and letters on the marker posts or driver location signs along the edge of the road and read them to us, or share your location from a mapping app (National Highways)."
          }
        },
        {
          "@type": "Question",
          "name": "Can you recover an automatic or a car with an electronic handbrake?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Tell us when you call if the vehicle is automatic, has an electronic parking brake, or won't roll or steer. That tells us how the vehicle needs to be loaded, and we'll explain the options before we set off."
          }
        },
        {
          "@type": "Question",
          "name": "I'm a long way from home. Can you take my vehicle back?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Tell us where you'd like the vehicle to go. We can discuss recovering it to a local garage or transporting it to your home or another agreed destination."
          }
        },
        {
          "@type": "Question",
          "name": "Is the A1 north of Birtley still the A1(M)?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No. The A1(M) section through our area ends at Birtley in Tyne and Wear, and the road continues north as the A1 (A1(M) motorway – Wikipedia). If you're not sure which road you're on, describe the last junction or services you passed."
          }
        },
        {
          "@type": "Question",
          "name": "How much does recovery from the A1(M) cost?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "It depends on where the vehicle is, what's wrong with it and where it needs to go. Call +44 7888 502989 with those details and we'll explain the price before the recovery is arranged."
          }
        }
      ]
    }
  ]
};

export default function A1MAreaPage() {
  return (
    <>
      <Header activePath="/areas" />
      <main>
        <AreaPageLayout content={content} path={path} schema={schema} afterIntro={<A1MGuidance sections={guidance.slice(0, 1)} />} afterFeatured={<A1MGuidance sections={guidance.slice(1)} />} />
      </main>
      <Footer />
    </>
  );
}

const guidance = [
  { title: "The A1(M) Through Our Area", content: <><p className="my-4 leading-7 text-navy/70"><>{"Through North Yorkshire and County Durham the A1(M) is now one continuous motorway: the Leeming to Barton section opened in 2018 and joined the motorway near Scotch Corner to the stretch running north past Darlington and Durham to Birtley ("}<a href="https://en.wikipedia.org/wiki/A1(M)_motorway" target="_blank" rel="noopener" className="font-semibold text-red hover:underline">{"A1(M) motorway – Wikipedia"}</a>{"). We cover it around:"}</></p><ul className="my-5 space-y-3 pl-6 list-disc"><li><><strong><>{"Catterick"}</></strong>{" and the junction serving the town ("}<Link href="/areas/catterick" className="font-semibold text-red hover:underline">{"Catterick recovery"}</Link>{"),"}</></li><li><><strong><>{"Scotch Corner"}</></strong>{", where the A1(M) meets the A66 ("}<Link href="/areas/a66" className="font-semibold text-red hover:underline">{"A66 recovery"}</Link>{"),"}</></li><li><><strong><>{"the Darlington junctions"}</></strong>{", close to our base at 135 Gladstone St,"}</></li><li><><strong><>{"Durham"}</></strong>{" and the approach to Chester-le-Street ("}<Link href="/areas/durham" className="font-semibold text-red hover:underline">{"Durham recovery"}</Link>{"),"}</></li><li><>{"and the connections north towards "}<Link href="/areas/newcastle" className="font-semibold text-red hover:underline">{"Newcastle"}</Link>{", where the road continues as the A1."}</></li></ul></> },
  { title: "What to Tell Us When You Call", content: <><ul className="my-5 space-y-3 pl-6 list-disc"><li><><strong><>{"Which way you're heading:"}</></strong>{" northbound or southbound, and the last junction or services you passed."}</></li><li><><strong><>{"The marker post or driver location sign"}</></strong>{" nearest to you: read out the numbers and letters ("}<a href="https://nationalhighways.co.uk/road-safety/breakdowns/" target="_blank" rel="noopener" className="font-semibold text-red hover:underline">{"National Highways"}</a>{")."}</></li><li><><strong><>{"Where the vehicle is:"}</></strong>{" hard shoulder, emergency area, slip road or a live lane."}</></li><li><><strong><>{"What happened"}</></strong>{" and whether the vehicle will "}<strong><>{"roll, steer and select neutral"}</></strong>{"; mention if it's an automatic or has an electronic parking brake."}</></li><li><><strong><>{"Where you want it to go:"}</></strong>{" a garage, your home or another destination."}</></li><li><><strong><>{"Who's with you,"}</></strong>{" so we know how many people are waiting."}</></li></ul><p className="my-4 leading-7 text-navy/70"><>{"If you're in a live lane and can't get out safely, call 999 first."}</></p></> },
  { title: "After the Recovery: Getting Home from a Long Journey", content: <><p className="my-4 leading-7 text-navy/70"><>{"Many A1(M) breakdowns happen a long way from home. Once the vehicle is safely off the motorway, we'll talk through the options: a nearby garage, your home, or "}<Link href="/services/vehicle-transporting" className="font-semibold text-red hover:underline">{"planned vehicle transport"}</Link>{" to another agreed destination. If the problem can be fixed at the roadside once you're safe, such as a "}<Link href="/services/jumpstart-services" className="font-semibold text-red hover:underline">{"flat battery"}</Link>{" or "}<Link href="/services/refueling" className="font-semibold text-red hover:underline">{"running out of fuel"}</Link>{", we'll tell you. For more help before you travel, read our guides on "}<Link href="/blog/car-overheating-while-driving" className="font-semibold text-red hover:underline">{"an overheating car"}</Link>{" and "}<Link href="/blog/run-out-of-fuel-what-to-do" className="font-semibold text-red hover:underline">{"running out of fuel"}</Link>{"."}</></p></> },
];

function A1MGuidance({ sections }: { sections: typeof guidance }) {
  return <>{sections.map((section) => (
    <section key={section.title} className="py-16 sm:py-24">
      <div className="container-site fade-up">
        <h2 className="mb-5 text-3xl font-extrabold text-navy sm:text-4xl">{section.title}</h2>
        {section.content}
      </div>
    </section>
  ))}</>;
}
