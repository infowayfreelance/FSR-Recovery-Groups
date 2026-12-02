import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { AreaPageLayout, type AreaPageContent } from "@/components/AreaPage";
import { business } from "@/data/business";

const title = "A67 Recovery, Darlington to Barnard Castle | FSR Recovery";
const description = "24/7 breakdown recovery on the A67 from Darlington to Barnard Castle, incl. Piercebridge and Gainford: verges, ditches, flat tyres. Call +44 7888 502989.";
const path = "/areas/a67";

const ogImage = "/images/a67-breakdown-recovery-flatbed.webp";

export const metadata: Metadata = {
  title: { absolute: title }, description,
  alternates: { canonical: path }, robots: { index: true, follow: true },
  openGraph: {
    title, description, url: path, type: "website", siteName: business.name,
    images: [{ url: ogImage, width: 1536, height: 1024, alt: "Recovery truck viewed from inside a workshop, with Teesdale countryside beyond" }],
  },
  twitter: { card: "summary_large_image", title, description, images: [ogImage] },
};

const content: AreaPageContent = {
  category: "road",
  eyebrow: "A67",
  h1: "A67 Breakdown & Recovery Service",
  heroIntro: "The A67 links Darlington to Barnard Castle through Teesdale, and it's a route right on our doorstep. FSR Recovery Group provides local recovery for breakdowns on the A67 between Darlington and Barnard Castle.",
  heroImage: ogImage,
  heroImageAlt: "Recovery truck viewed from inside a workshop, with Teesdale countryside beyond",
  badges: ["Local Route", "Available 24/7", "Cars & Vans"],
  introHeading: "Recovery Along the A67",
  introImage: "/images/a67-roadside-battery-assistance.webp",
  introImageAlt: "Technician jump-starting a car battery at the roadside near a Teesdale village",
  introParagraphs: [
    "Running west from Darlington through villages such as Piercebridge, Winston and Gainford before reaching Barnard Castle, the A67 is a route we cover as part of our everyday local recovery work.",
    "The road passes through open countryside as well as village centres, so breakdowns here can range from a straightforward roadside fix to a full recovery from a rural verge.",
    "If you've broken down on the A67, pull in safely where possible and call us with your location, ideally naming the nearest village so we can work out the best way to reach you.",
  ],
  localHighlightsTitle: "A67 Coverage Highlights",
  localHighlights: [
    "Darlington to Piercebridge and Winston",
    "Gainford and the surrounding villages",
    "The approach into Barnard Castle",
    "Where the A67 meets the A66 in Darlington",
  ],
  situationsTitle: "Common A67 Breakdown Situations",
  situationsIntro: "These are among the most frequent reasons drivers call us for recovery on the A67.",
  situationsImage: "/images/a67-stuck-on-verge.webp",
  situationsImageAlt: "Technician assessing a van stuck on a soft verge beside a Teesdale road, recovery truck approaching",
  situations: [
    { icon: "fa-solid fa-key", title: "Vehicle Won't Start", text: "A car that won't start after stopping on the A67 near a village is a common local callout." },
    { icon: "fa-solid fa-circle-notch", title: "Tyre Damage", text: "Punctures on the A67's country stretches, where we can fit your spare at the roadside if it's safe." },
    { icon: "fa-solid fa-gears", title: "Mechanical Failure", text: "A mechanical fault on the A67 can be recovered to a garage in Darlington or Barnard Castle." },
    { icon: "fa-solid fa-truck-monster", title: "Stuck on a Verge", text: "Vehicles that end up stuck on a soft verge along the A67 can be winched clear safely." },
    { icon: "fa-solid fa-car-burst", title: "Accident Recovery", text: "Following a collision on the A67, we provide careful vehicle recovery once the scene is safe." },
    { icon: "fa-solid fa-gas-pump", title: "Out of Fuel", text: "Run out of fuel between Darlington and Barnard Castle? We can bring fuel directly to you." },
  ],
  serviceDescriptions: {"jumpstart-services": "Battery jumpstart assistance when a flat battery leaves you stranded.", "changing-spare-tyre": "Roadside spare tyre fitting to get you moving again safely.", "accident-emergency-assistance": "Careful vehicle recovery following a road traffic accident."},
  faqs: [
    { question: "Do you cover the whole length of the A67?", answer: <>{"The A67 runs from Bowes in County Durham to Crathorne in North Yorkshire ("}<a href="https://en.wikipedia.org/wiki/A67_road" target="_blank" rel="noopener" className="font-semibold text-red hover:underline">{"A67 road – Wikipedia"}</a>{"). This page covers the stretch between Darlington and Barnard Castle, including the villages along it. If you are on another part of the road, call us with your location and we'll tell you whether we can help."}</> },
    { question: "How quickly can you reach a breakdown on the A67?", answer: <>{"It depends on where you are on the road, the time of day and what our recovery vehicles are already doing. The A67 runs close to our Darlington base; call us with your location and we'll give you an honest estimate."}</> },
    { question: "Can you recover a vehicle stuck on a verge on the A67?", answer: <>{"Yes, we provide winch-out recovery for vehicles stuck on soft verges or ditches along the A67."}</> },
    { question: "Do you cover villages like Piercebridge and Gainford on the A67?", answer: <>{"Yes, our A67 coverage includes Piercebridge, Winston, Gainford and the other villages along the route."}</> },
    { question: "Is A67 recovery available at night?", answer: <>{"Yes, FSR Recovery Group operates 24/7 on the A67, including overnight and weekend breakdowns."}</> },
    { question: "Can you take my vehicle from the A67 to a garage?", answer: <>{"Yes, once recovered from the A67, we can transport your vehicle to an agreed garage, home address or other suitable destination."}</> },
    { question: "Is the A67 the same road as the A66 in Darlington?", answer: <>{"Along the southern edge of Darlington, yes: the A67 runs together with the A66 from the Blackwell roundabout to Morton Park ("}<a href="https://en.wikipedia.org/wiki/A67_road" target="_blank" rel="noopener" className="font-semibold text-red hover:underline">{"A67 road – Wikipedia"}</a>{"). If you're on that stretch, tell us both road numbers and the nearest roundabout."}</> },
    { question: "Can I get onto the A1(M) from the A67?", answer: <>{"Not directly. The A67 crosses the A1(M) east of Gainford but has no junction with it ("}<a href="https://en.wikipedia.org/wiki/A67_road" target="_blank" rel="noopener" className="font-semibold text-red hover:underline">{"A67 road – Wikipedia"}</a>{"). If you have broken down on the A1(M) itself, see our "}<Link href="/areas/a1m" className="font-semibold text-red hover:underline">{"A1(M) recovery page"}</Link>{"."}</> },
    { question: "I've broken down on a dark country stretch of the A67. What should I do?", answer: <>{"Get the vehicle off the road if you can and put your hazard lights on. Keep your sidelights on, wear something light or reflective, and don't stand between your vehicle and oncoming traffic. If you have a warning triangle, only place it if it is safe to place and retrieve; the Highway Code says to place it at least 45 metres behind the vehicle on the same side of the road ("}<a href="https://www.gov.uk/guidance/the-highway-code/breakdowns-and-incidents-274-to-287" target="_blank" rel="noopener" className="font-semibold text-red hover:underline">{"The Highway Code, rule 276"}</a>{"). Then call us on +44 7888 502989."}</> },
    { question: "Who should I call if my car is blocking the road?", answer: <>{"If the vehicle is in a dangerous position or blocking the road and you can't move it, call 999 first. The A67 is looked after by the local council rather than National Highways ("}<a href="https://en.wikipedia.org/wiki/A67_road" target="_blank" rel="noopener" className="font-semibold text-red hover:underline">{"A67 road – Wikipedia"}</a>{"), so the motorway helplines don't apply. Once you are safe, call us for the recovery."}</> },
    { question: "My car slid onto the verge in snow or ice. Can you get it out?", answer: <>{"Usually, yes. Don't keep spinning the wheels, as it can dig the car in deeper. Tell us how the car is sitting and whether it is level, and we'll bring the right equipment. Our guides on "}<Link href="/blog/winch-out-vs-recovery-stuck-in-mud" className="font-semibold text-red hover:underline">{"winch-out vs recovery"}</Link>{" and "}<Link href="/blog/car-stuck-in-snow-what-to-do" className="font-semibold text-red hover:underline">{"what to do if your car is stuck in snow"}</Link>{" explain more."}</> },
    { question: "What should I tell you when I call?", answer: <>{"The nearest village or landmark, which way you were heading (towards Darlington or towards Barnard Castle), your vehicle make and model, what has happened, and whether the vehicle is somewhere safe. A shared map pin from your phone helps on stretches between villages."}</> },
    { question: "I've had a collision on the A67. Can you help?", answer: <>{"Yes. Make sure everyone is safe and call 999 if anyone is hurt or the road is blocked. Once the scene is safe, we can recover the vehicle. Read "}<Link href="/blog/after-a-car-accident-county-durham" className="font-semibold text-red hover:underline">{"what to do after a car accident in County Durham"}</Link>{" for the steps to take."}</> },
  ],
  ctaHeading: "Broken Down on the A67?",
  ctaText: "Call or WhatsApp FSR Recovery Group now with your location on the A67, and we'll confirm how we can reach you.",
  ctaImage: "/images/a67-village-recovery-transport.webp",
  ctaImageAlt: "Car on a flatbed recovery truck with a Teesdale village in the valley below",
  nearbyAreas: [
    { label: "Barnard Castle", href: "/areas/barnard-castle" },
    { label: "A66 Recovery", href: "/areas/a66" },
    { label: "A1(M)", href: "/areas/a1m" },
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
          "name": "A67",
          "item": "https://fsrrecoverygroups.co.uk/areas/a67"
        }
      ]
    },
    {
      "@type": "Service",
      "@id": "https://fsrrecoverygroups.co.uk/areas/a67#service",
      "name": "A67 Breakdown & Recovery Service",
      "description": "24/7 breakdown recovery and roadside assistance for cars and light vans on the A67 between Darlington and Barnard Castle, including Piercebridge, Winston and Gainford, with recovery to an agreed garage or address.",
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
          "name": "A67 (Darlington to Barnard Castle)"
        },
        {
          "@type": "Place",
          "name": "Darlington"
        },
        {
          "@type": "Place",
          "name": "Piercebridge"
        },
        {
          "@type": "Place",
          "name": "Winston"
        },
        {
          "@type": "Place",
          "name": "Gainford"
        },
        {
          "@type": "Place",
          "name": "Barnard Castle"
        }
      ],
      "url": "https://fsrrecoverygroups.co.uk/areas/a67",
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
      "@id": "https://fsrrecoverygroups.co.uk/areas/a67#faq",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Do you cover the whole length of the A67?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "The A67 runs from Bowes in County Durham to Crathorne in North Yorkshire (A67 road – Wikipedia). This page covers the stretch between Darlington and Barnard Castle, including the villages along it. If you are on another part of the road, call us with your location and we'll tell you whether we can help."
          }
        },
        {
          "@type": "Question",
          "name": "How quickly can you reach a breakdown on the A67?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "It depends on where you are on the road, the time of day and what our recovery vehicles are already doing. The A67 runs close to our Darlington base; call us with your location and we'll give you an honest estimate."
          }
        },
        {
          "@type": "Question",
          "name": "Can you recover a vehicle stuck on a verge on the A67?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes, we provide winch-out recovery for vehicles stuck on soft verges or ditches along the A67."
          }
        },
        {
          "@type": "Question",
          "name": "Do you cover villages like Piercebridge and Gainford on the A67?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes, our A67 coverage includes Piercebridge, Winston, Gainford and the other villages along the route."
          }
        },
        {
          "@type": "Question",
          "name": "Is A67 recovery available at night?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes, FSR Recovery Group operates 24/7 on the A67, including overnight and weekend breakdowns."
          }
        },
        {
          "@type": "Question",
          "name": "Can you take my vehicle from the A67 to a garage?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes, once recovered from the A67, we can transport your vehicle to an agreed garage, home address or other suitable destination."
          }
        },
        {
          "@type": "Question",
          "name": "Is the A67 the same road as the A66 in Darlington?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Along the southern edge of Darlington, yes: the A67 runs together with the A66 from the Blackwell roundabout to Morton Park (A67 road – Wikipedia). If you're on that stretch, tell us both road numbers and the nearest roundabout."
          }
        },
        {
          "@type": "Question",
          "name": "Can I get onto the A1(M) from the A67?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Not directly. The A67 crosses the A1(M) east of Gainford but has no junction with it (A67 road – Wikipedia). If you have broken down on the A1(M) itself, see our A1(M) recovery page."
          }
        },
        {
          "@type": "Question",
          "name": "I've broken down on a dark country stretch of the A67. What should I do?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Get the vehicle off the road if you can and put your hazard lights on. Keep your sidelights on, wear something light or reflective, and don't stand between your vehicle and oncoming traffic. If you have a warning triangle, only place it if it is safe to place and retrieve; the Highway Code says to place it at least 45 metres behind the vehicle on the same side of the road (The Highway Code, rule 276). Then call us on +44 7888 502989."
          }
        },
        {
          "@type": "Question",
          "name": "Who should I call if my car is blocking the road?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "If the vehicle is in a dangerous position or blocking the road and you can't move it, call 999 first. The A67 is looked after by the local council rather than National Highways (A67 road – Wikipedia), so the motorway helplines don't apply. Once you are safe, call us for the recovery."
          }
        },
        {
          "@type": "Question",
          "name": "My car slid onto the verge in snow or ice. Can you get it out?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Usually, yes. Don't keep spinning the wheels, as it can dig the car in deeper. Tell us how the car is sitting and whether it is level, and we'll bring the right equipment. Our guides on winch-out vs recovery and what to do if your car is stuck in snow explain more."
          }
        },
        {
          "@type": "Question",
          "name": "What should I tell you when I call?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "The nearest village or landmark, which way you were heading (towards Darlington or towards Barnard Castle), your vehicle make and model, what has happened, and whether the vehicle is somewhere safe. A shared map pin from your phone helps on stretches between villages."
          }
        },
        {
          "@type": "Question",
          "name": "I've had a collision on the A67. Can you help?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Make sure everyone is safe and call 999 if anyone is hurt or the road is blocked. Once the scene is safe, we can recover the vehicle. Read what to do after a car accident in County Durham for the steps to take."
          }
        }
      ]
    }
  ]
};

export default function A67AreaPage() {
  return (
    <>
      <Header activePath="/areas" />
      <main>
        <AreaPageLayout content={content} path={path} schema={schema} afterIntro={<A67Guidance sections={guidance.slice(0, 1)} />} afterSituations={<A67Guidance sections={guidance.slice(1)} />} />
      </main>
      <Footer />
    </>
  );
}

const guidance = [
  { title: "Finding You on the A67", content: <><p className="my-4 leading-7 text-navy/70"><>{"The part of the A67 we cover runs west from Darlington through Piercebridge and Gainford to Barnard Castle ("}<a href="https://en.wikipedia.org/wiki/A67_road" target="_blank" rel="noopener" className="font-semibold text-red hover:underline">{"A67 road – Wikipedia"}</a>{"). A few things help us find you:"}</></p><ul className="my-5 space-y-3 pl-6 list-disc"><li><><strong><>{"Name the nearest village"}</></strong>{" — Piercebridge, Winston, Gainford — or the approach into Barnard Castle."}</></li><li><><strong><>{"Say which way you were heading:"}</></strong>{" towards Darlington or towards Barnard Castle."}</></li><li><><strong><>{"In Darlington, the A67 and the A66 are the same road"}</></strong>{" along the southern edge of the town, between the Blackwell roundabout and Morton Park, so give both numbers and the nearest roundabout."}</></li><li><><strong><>{"The A67 crosses the A1(M) without a junction."}</></strong>{" If you are on the A1(M) itself, use our "}<Link href="/areas/a1m" className="font-semibold text-red hover:underline">{"A1(M) recovery page"}</Link>{"."}</></li><li><><strong><>{"Between villages, share a map pin"}</></strong>{" from your phone."}</></li></ul></> },
  { title: "Breaking Down on an Unlit Country Stretch", content: <><p className="my-4 leading-7 text-navy/70"><>{"Much of the A67 between Darlington and Barnard Castle runs through open countryside. If your vehicle stops there, the Highway Code says to:"}</></p><ul className="my-5 space-y-3 pl-6 list-disc"><li><><strong><>{"get the vehicle off the road if you can"}</></strong>{" and use your hazard lights if it is causing an obstruction;"}</></li><li><><strong><>{"keep sidelights on"}</></strong>{" if it is dark or visibility is poor, and wear light-coloured or reflective clothing;"}</></li><li><><strong><>{"place a warning triangle at least 45 metres behind"}</></strong>{" the vehicle on the same side of the road, if you have one and it is safe to do so;"}</></li><li><><strong><>{"never stand between your vehicle and oncoming traffic"}</></strong>{" ("}<a href="https://www.gov.uk/guidance/the-highway-code/breakdowns-and-incidents-274-to-287" target="_blank" rel="noopener" className="font-semibold text-red hover:underline">{"The Highway Code, rule 276"}</a>{")."}</></li></ul><p className="my-4 leading-7 text-navy/70"><>{"If the vehicle is blocking the road and you can't move it, "}<strong><>{"call 999 first"}</></strong>{". The A67 is a council road, not a National Highways one ("}<a href="https://en.wikipedia.org/wiki/A67_road" target="_blank" rel="noopener" className="font-semibold text-red hover:underline">{"A67 road – Wikipedia"}</a>{"). Then call us on +44 7888 502989."}</></p></> },
  { title: "Verges, Ditches and Winter Weather in Teesdale", content: <><p className="my-4 leading-7 text-navy/70"><>{"Soft verges and ditches catch drivers out on the A67, especially in rain, snow or ice. If your car has slid off the road, don't keep spinning the wheels: it can dig the car in deeper. Tell us how the car is sitting and we'll bring "}<Link href="/services/winch-out" className="font-semibold text-red hover:underline">{"winch-out"}</Link>{" equipment if it's needed. Our guides explain "}<Link href="/blog/winch-out-vs-recovery-stuck-in-mud" className="font-semibold text-red hover:underline">{"when a winch-out is enough and when you need recovery"}</Link>{" and "}<Link href="/blog/car-stuck-in-snow-what-to-do" className="font-semibold text-red hover:underline">{"what to do if your car is stuck in snow"}</Link>{". Run out of fuel between Darlington and Barnard Castle? See "}<Link href="/blog/run-out-of-fuel-what-to-do" className="font-semibold text-red hover:underline">{"what to do if you run out of fuel"}</Link>{"."}</></p></> },
];

function A67Guidance({ sections }: { sections: typeof guidance }) {
  return <>{sections.map((section) => (
    <section key={section.title} className="py-16 sm:py-24">
      <div className="container-site fade-up">
        <h2 className="mb-5 text-3xl font-extrabold text-navy sm:text-4xl">{section.title}</h2>
        {section.content}
      </div>
    </section>
  ))}</>;
}
