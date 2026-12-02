import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { AreaPageLayout, type AreaPageContent } from "@/components/AreaPage";
import { business } from "@/data/business";

const title = "Breakdown Recovery in Catterick | FSR Recovery Group";
const description = "Broken down in Catterick village, Catterick Garrison or on the A1(M) near Catterick? FSR Recovery Group is available 24/7. Call +44 7888 502989.";
const path = "/areas/catterick";

export const metadata: Metadata = {
  title: { absolute: title }, description,
  alternates: { canonical: path }, robots: { index: true, follow: true },
  openGraph: { title, description, url: path, type: "website", siteName: business.name },
  twitter: { card: "summary", title, description },
};

const content: AreaPageContent = {
  category: "city",
  eyebrow: "Catterick",
  h1: "Breakdown Recovery in Catterick",
  heroIntro: "FSR Recovery Group provides vehicle recovery and roadside help across Catterick village and Catterick Garrison, including the A1(M) that runs alongside the area.",
  heroImage: "/images/service-roadside.jpg",
  heroImageAlt: "Recovery vehicle assisting a driver near a garrison town",
  badges: ["Available 24/7", "A1(M) Access", "Cars & Vans"],
  introHeading: "Recovery Support for Catterick and Catterick Garrison",
  introParagraphs: [
    "Catterick village and the much larger Catterick Garrison sit just off the A1(M), making the area one we regularly cover for both local residents and personnel travelling through. FSR Recovery Group responds to breakdowns on the estate roads, the village centre and the surrounding lanes.",
    "The A1(M) junction serving Catterick is a key route for traffic heading between Darlington and Ripon, and we assist drivers who break down there or on the roads connecting into the garrison.",
    "Whether you're based in Catterick or just passing through, contact us with your location and vehicle details and we'll explain how we can help.",
    "Tell us which Catterick you're in: the village and Catterick Bridge have DL10 postcodes, and Catterick Garrison is DL9.",
  ],
  localHighlightsTitle: "Catterick Coverage Highlights",
  localHighlights: [
    "Catterick village and Catterick Garrison",
    "A1(M) junction serving Catterick",
    "Estate roads and surrounding residential areas",
    "Rural lanes connecting to nearby villages",
  ],
  situationsTitle: "Common Breakdown Callouts in Catterick",
  situationsIntro: "These are among the recovery situations we most often handle in and around Catterick.",
  situations: [
    { icon: "fa-solid fa-gears", title: "Mechanical Failure", text: "A mechanical fault on the A1(M) near Catterick can be recovered to a suitable garage." },
    { icon: "fa-solid fa-car-battery", title: "Flat Battery", text: <>{"A flat battery on the garrison estate or in Catterick village is a common local callout. See "}<Link href="/services/jumpstart-services" className="font-semibold text-red hover:underline">{"jumpstart services"}</Link>{"."}</> },
    { icon: "fa-solid fa-circle-notch", title: "Tyre Damage", text: "Punctures on the A1(M) or estate roads around Catterick are dealt with safely, by changing to your spare where that's possible." },
    { icon: "fa-solid fa-car-burst", title: "Accident Recovery", text: "Following a collision near Catterick or on the A1(M), we provide careful recovery and can take the vehicle to a garage or home." },
    { icon: "fa-solid fa-gas-pump", title: "Out of Fuel", text: "Run out of fuel near Catterick? We can bring fuel directly to your location." },
    { icon: "fa-solid fa-truck-ramp-box", title: "Vehicle Transport", text: "Need a vehicle moved from Catterick to a garage elsewhere? We can arrange planned transport." },
  ],
  faqs: [
    { question: "Do you cover Catterick Garrison as well as Catterick village?", answer: <>{"Yes, we recover vehicles from both Catterick village and the wider Catterick Garrison area."}</> },
    { question: "Can you help on the A1(M) near Catterick?", answer: <>{"Yes, we assist drivers who break down on the A1(M) at the Catterick junction, following appropriate motorway safety procedures."}</> },
    { question: "Is recovery available in Catterick at night?", answer: <>{"Yes, FSR Recovery Group operates 24/7 across Catterick, including overnight and weekend callouts."}</> },
    { question: "Can you transport my car from Catterick to a garage elsewhere?", answer: <>{"Yes, we can arrange transport from Catterick to an agreed garage, home address or other suitable destination."}</> },
    { question: "How far is Catterick from your Darlington base?", answer: <>{"Catterick is within our coverage area, to the south of our Darlington base. Call us with your exact location and we'll tell you what to expect before anything is booked."}</> },
    { question: "Do you cover rural lanes around Catterick?", answer: <>{"Yes, our Catterick coverage extends to the surrounding rural lanes and nearby villages."}</> },
    { question: "What details help you find me around Catterick?", answer: <>{"First, which Catterick you're in: the village and Catterick Bridge have DL10 postcodes, while Catterick Garrison is DL9 ("}<a href="https://en.wikipedia.org/wiki/Catterick_Garrison" target="_blank" rel="noopener" className="font-semibold text-red hover:underline">{"Catterick Garrison – Wikipedia"}</a>{"). Then the road name or nearest landmark, the make and model, what has gone wrong, whether the vehicle rolls and steers, and where you'd like it taken."}</> },
    { question: "I've broken down on the A1(M) near Catterick. What should I do first?", answer: <>{"If you can, leave at the next junction or pull onto the hard shoulder or an emergency area, as far left as possible, with hazard lights on. Get out on the left side, away from traffic, and wait behind the barrier. If you can't get out safely, stay in the car with your seat belt on and call 999. The Highway Code's "}<a href="https://www.gov.uk/guidance/the-highway-code/breakdowns-and-incidents-274-to-287" target="_blank" rel="noopener" className="font-semibold text-red hover:underline">{"breakdown and incident rules"}</a>{" set out the full steps. Then call +44 7888 502989 and tell us your direction of travel and the last junction you passed."}</> },
    { question: "Can you help if my car breaks down on the garrison?", answer: <>{"Yes, on the public roads through Catterick Garrison. If your vehicle is inside an area with controlled access, tell us when you call: whether we can come in is up to the site, so we may need to meet you at the gate or move the vehicle once it has been brought out."}</> },
    { question: "My car won't start on a cold morning in Catterick. Can you help?", answer: <>{"Often, yes. If it's a flat battery, our "}<Link href="/services/jumpstart-services" className="font-semibold text-red hover:underline">{"jumpstart service"}</Link>{" may get you going where you are. Our guide to a "}<Link href="/blog/flat-battery-cold-morning" className="font-semibold text-red hover:underline">{"flat battery on a cold morning"}</Link>{" explains what to check first. If it still won't start, we can recover the vehicle to a garage."}</> },
    { question: "I've just moved to Catterick and my usual garage is far away. Can you take my car there?", answer: <>{"Yes. We can take it to a local garage or arrange "}<Link href="/services/vehicle-transporting" className="font-semibold text-red hover:underline">{"vehicle transporting"}</Link>{" to an agreed address further away. Give us both postcodes when you call and we'll explain the options before anything is booked."}</> },
    { question: "Which nearby areas do you also cover?", answer: <>{"Around Catterick we also cover "}<Link href="/areas/northallerton" className="font-semibold text-red hover:underline">{"Northallerton"}</Link>{", "}<Link href="/areas/ripon" className="font-semibold text-red hover:underline">{"Ripon"}</Link>{", "}<Link href="/areas/thirsk" className="font-semibold text-red hover:underline">{"Thirsk"}</Link>{", the "}<Link href="/areas/a1m" className="font-semibold text-red hover:underline">{"A1(M)"}</Link>{" and the "}<Link href="/areas/a66" className="font-semibold text-red hover:underline">{"A66"}</Link>{" towards Scotch Corner. Our guide to being "}<Link href="/blog/broken-down-on-the-a1m" className="font-semibold text-red hover:underline">{"broken down on the A1(M)"}</Link>{" covers the motorway in more detail."}</> },
  ],
  ctaHeading: "Broken Down in Catterick?",
  ctaText: "Call or WhatsApp FSR Recovery Group now with your location and we'll explain the next step.",
  nearbyAreas: [
    { label: "Ripon", href: "/areas/ripon" },
    { label: "A1(M) Recovery", href: "/areas/a1m" },
    { label: "Northallerton", href: "/areas/northallerton" },
    { label: "Thirsk", href: "/areas/thirsk" },
    { label: "A66", href: "/areas/a66" },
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
          "name": "Catterick",
          "item": "https://fsrrecoverygroups.co.uk/areas/catterick"
        }
      ]
    },
    {
      "@type": "Service",
      "@id": "https://fsrrecoverygroups.co.uk/areas/catterick#service",
      "name": "Breakdown Recovery in Catterick",
      "description": "Vehicle recovery and roadside assistance for cars and light vans in Catterick village, Catterick Garrison, Catterick Bridge, the A1(M) at Catterick and the surrounding rural lanes, 24/7.",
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
          "name": "Catterick, North Yorkshire"
        },
        {
          "@type": "Place",
          "name": "Catterick Garrison"
        },
        {
          "@type": "Place",
          "name": "Catterick Bridge"
        }
      ],
      "url": "https://fsrrecoverygroups.co.uk/areas/catterick",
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
      "@id": "https://fsrrecoverygroups.co.uk/areas/catterick#faq",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Do you cover Catterick Garrison as well as Catterick village?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes, we recover vehicles from both Catterick village and the wider Catterick Garrison area."
          }
        },
        {
          "@type": "Question",
          "name": "Can you help on the A1(M) near Catterick?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes, we assist drivers who break down on the A1(M) at the Catterick junction, following appropriate motorway safety procedures."
          }
        },
        {
          "@type": "Question",
          "name": "Is recovery available in Catterick at night?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes, FSR Recovery Group operates 24/7 across Catterick, including overnight and weekend callouts."
          }
        },
        {
          "@type": "Question",
          "name": "Can you transport my car from Catterick to a garage elsewhere?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes, we can arrange transport from Catterick to an agreed garage, home address or other suitable destination."
          }
        },
        {
          "@type": "Question",
          "name": "How far is Catterick from your Darlington base?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Catterick is within our coverage area, to the south of our Darlington base. Call us with your exact location and we'll tell you what to expect before anything is booked."
          }
        },
        {
          "@type": "Question",
          "name": "Do you cover rural lanes around Catterick?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes, our Catterick coverage extends to the surrounding rural lanes and nearby villages."
          }
        },
        {
          "@type": "Question",
          "name": "What details help you find me around Catterick?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "First, which Catterick you're in: the village and Catterick Bridge have DL10 postcodes, while Catterick Garrison is DL9 (Catterick Garrison – Wikipedia). Then the road name or nearest landmark, the make and model, what has gone wrong, whether the vehicle rolls and steers, and where you'd like it taken."
          }
        },
        {
          "@type": "Question",
          "name": "I've broken down on the A1(M) near Catterick. What should I do first?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "If you can, leave at the next junction or pull onto the hard shoulder or an emergency area, as far left as possible, with hazard lights on. Get out on the left side, away from traffic, and wait behind the barrier. If you can't get out safely, stay in the car with your seat belt on and call 999. The Highway Code's breakdown and incident rules set out the full steps. Then call +44 7888 502989 and tell us your direction of travel and the last junction you passed."
          }
        },
        {
          "@type": "Question",
          "name": "Can you help if my car breaks down on the garrison?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes, on the public roads through Catterick Garrison. If your vehicle is inside an area with controlled access, tell us when you call: whether we can come in is up to the site, so we may need to meet you at the gate or move the vehicle once it has been brought out."
          }
        },
        {
          "@type": "Question",
          "name": "My car won't start on a cold morning in Catterick. Can you help?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Often, yes. If it's a flat battery, our jumpstart service may get you going where you are. Our guide to a flat battery on a cold morning explains what to check first. If it still won't start, we can recover the vehicle to a garage."
          }
        },
        {
          "@type": "Question",
          "name": "I've just moved to Catterick and my usual garage is far away. Can you take my car there?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. We can take it to a local garage or arrange vehicle transporting to an agreed address further away. Give us both postcodes when you call and we'll explain the options before anything is booked."
          }
        },
        {
          "@type": "Question",
          "name": "Which nearby areas do you also cover?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Around Catterick we also cover Northallerton, Ripon, Thirsk, the A1(M) and the A66 towards Scotch Corner. Our guide to being broken down on the A1(M) covers the motorway in more detail."
          }
        }
      ]
    }
  ]
};

export default function CatterickAreaPage() {
  return (
    <>
      <Header activePath="/areas" />
      <main>
        <AreaPageLayout content={content} path={path} schema={schema} afterIntro={<CatterickGuidance sections={guidance.slice(0, 2)} />} afterSituations={<CatterickGuidance sections={guidance.slice(2)} />} />
      </main>
      <Footer />
    </>
  );
}

const guidance = [
  { title: "Village, Garrison or Catterick Bridge? Telling Us Where You Are", content: <><p className="my-4 leading-7 text-navy/70"><>{"\"Catterick\" can mean three different places, so the first thing that helps is saying which one:"}</></p><ul className="my-5 space-y-3 pl-6 list-disc"><li><><strong><>{"Catterick village"}</></strong>{" (DL10), next to the A1(M)."}</></li><li><><strong><>{"Catterick Bridge"}</></strong>{" (DL10), about a mile north of the village, where Catterick Racecourse is ("}<a href="https://en.wikipedia.org/wiki/Catterick_Bridge" target="_blank" rel="noopener" className="font-semibold text-red hover:underline">{"Catterick Bridge – Wikipedia"}</a>{")."}</></li><li><><strong><>{"Catterick Garrison"}</></strong>{" (DL9), the military town about three miles south of Richmond ("}<a href="https://en.wikipedia.org/wiki/Catterick_Garrison" target="_blank" rel="noopener" className="font-semibold text-red hover:underline">{"Catterick Garrison – Wikipedia"}</a>{"). The A6136 is its main road, running through the Garrison and Colburn towards Catterick ("}<a href="https://en.wikipedia.org/wiki/A6136_road" target="_blank" rel="noopener" className="font-semibold text-red hover:underline">{"A6136 road – Wikipedia"}</a>{")."}</></li></ul><p className="my-4 leading-7 text-navy/70"><>{"When you call +44 7888 502989, add the street or estate name, or the nearest roundabout, shop or car park. If you use what3words, you can send it on WhatsApp."}</></p></> },
  { title: "Stopped on the A1(M) at Catterick or on the A6136?", content: <><ul className="my-5 space-y-3 pl-6 list-disc"><li><><strong><>{"On the A1(M):"}</></strong>{" leave at the next junction if you can, or pull onto the hard shoulder or an emergency area, as far left as possible. Hazard lights on, get out on the left side, and wait behind the barrier. If you can't get out safely, stay in the car with your seat belt on and call 999 ("}<a href="https://www.gov.uk/guidance/the-highway-code/breakdowns-and-incidents-274-to-287" target="_blank" rel="noopener" className="font-semibold text-red hover:underline">{"The Highway Code"}</a>{"). Then call us and say which way you were heading and the last junction you passed."}</></li><li><><strong><>{"On the A6136 through the Garrison:"}</></strong>{" this road can be busy with commuters and school traffic ("}<a href="https://en.wikipedia.org/wiki/A6136_road" target="_blank" rel="noopener" className="font-semibold text-red hover:underline">{"A6136 road – Wikipedia"}</a>{"). If the car will still roll, move into a side road, lay-by or car park rather than stopping in the traffic, then call us with the nearest roundabout or junction."}</></li></ul><p className="my-4 leading-7 text-navy/70"><>{"For more on the motorway, see "}<Link href="/areas/a1m" className="font-semibold text-red hover:underline">{"A1(M) recovery"}</Link>{" and our guide to being "}<Link href="/blog/broken-down-on-the-a1m" className="font-semibold text-red hover:underline">{"broken down on the A1(M)"}</Link>{"."}</></p></> },
  { title: "New to Catterick Garrison? Getting Your Car Home or to a Garage", content: <><p className="my-4 leading-7 text-navy/70"><>{"If you've recently been posted to the Garrison, or you're here visiting family, your usual garage may be a long way off. When your car breaks down, tell us where you'd like it to go:"}</></p><ul className="my-5 space-y-3 pl-6 list-disc"><li><><strong><>{"a garage near Catterick"}</></strong>{", if you want it looked at locally, or"}</></li><li><><strong><>{"your own garage or home address further away"}</></strong>{", using our "}<Link href="/services/vehicle-transporting" className="font-semibold text-red hover:underline">{"vehicle transporting"}</Link>{" service."}</></li></ul><p className="my-4 leading-7 text-navy/70"><>{"Give us both postcodes and we'll explain the options before anything is booked. If you're inside an area of the Garrison with controlled access, mention it when you call: whether we can come in is up to the site, so we may need to meet you at the gate."}</></p></> },
];

function CatterickGuidance({ sections }: { sections: typeof guidance }) {
  return <>{sections.map((section) => (
    <section key={section.title} className="py-16 sm:py-24">
      <div className="container-site fade-up">
        <h2 className="mb-5 text-3xl font-extrabold text-navy sm:text-4xl">{section.title}</h2>
        {section.content}
      </div>
    </section>
  ))}</>;
}
