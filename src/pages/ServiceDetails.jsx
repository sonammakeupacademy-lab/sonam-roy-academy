import React, { useMemo, useState, useEffect } from "react";
import CloudinaryImage from "../components/common/CloudinaryImage";
import { useParams } from "react-router-dom";
import { Head } from "vite-react-ssg";

import CourseQuickLinks from "../seo/CourseQuickLinks";

import { bridalServices, bridalFaqs } from "../constants/BridalServicesData";

import {
  engagementServices,
  engagementFaqs,
} from "../constants/EngagementServicesData";

import {
  haldiMehandiServices,
  haldiMehandiFaqs,
} from "../constants/HaldiMehandiServicesData";

import { partyServices, partyFaqs } from "../constants/PartyServicesData";

import {
  receptionServices,
  receptionFaqs,
} from "../constants/ReceptionServicesData";

import {
  photoshootServices,
  photoshootFaqs,
} from "../constants/PhotoshootServicesData";

import {
  standardPreBridalServices,
  standardPreBridalFaqs,
} from "../constants/standardPreBridalServices";

import {
  premiumPreBridalServices,
  premiumPreBridalFaqs,
} from "../constants/premiumPreBridalServices";

import {
  ultraPremiumPreBridalServices,
  ultraPremiumPreBridalFaqs,
} from "../constants/ultraPremiumPreBridalServices";

const SITE_URL = "https://www.sonamroyacademy.com";
const BUSINESS_NAME = "Sonam Roy Makeup Academy";

const FALLBACK_IMAGE =
  "https://res.cloudinary.com/dascytq6n/image/upload/v1779368607/logoo_mwvcaf.webp";

/*
  NOTE: Naya service add karo to:
  1. yahan SERVICES_CONFIG mein add karo
  2. src/routes.jsx ke serviceSlugs array mein slug add karo
  (metaDescription optional hai. Na do to shortDescription use hota hai.)
*/
const SERVICES_CONFIG = {
  "bridal-makeup-in-gaya": {
    servicesData: bridalServices,
    faqs: bridalFaqs,
    pageTitle: "Best Bridal Makeup in Gaya",
    shortDescription:
      "Luxury bridal makeup services in Gaya with HD, Ultra HD & Airbrush bridal makeup for weddings, receptions & special occasions.",
  },

  "engagement-makeup-in-gaya": {
    servicesData: engagementServices,
    faqs: engagementFaqs,
    pageTitle: "Best Engagement Makeup in Gaya",
    shortDescription:
      "Professional engagement makeup services in Gaya with flawless HD finish, glam looks & long-lasting beauty.",
  },

  "haldi-mehandi-makeup-in-gaya": {
    servicesData: haldiMehandiServices,
    faqs: haldiMehandiFaqs,
    pageTitle: "Haldi & Mehandi Makeup in Gaya",
    shortDescription:
      "Elegant haldi and mehandi makeup services with glowing skin finish, floral styling & waterproof makeup.",
  },

  "party-makeup-in-gaya": {
    servicesData: partyServices,
    faqs: partyFaqs,
    pageTitle: "Party Makeup in Gaya",
    shortDescription:
      "Professional party makeup services for weddings, cocktail parties, sangeet & special events.",
  },

  "reception-makeup-in-gaya": {
    servicesData: receptionServices,
    faqs: receptionFaqs,
    pageTitle: "Reception Makeup in Gaya",
    shortDescription:
      "Luxury reception makeup services with flawless HD finish, elegant glam look & long-lasting beauty.",
  },

  "photoshoot-makeup-in-gaya": {
    servicesData: photoshootServices,
    faqs: photoshootFaqs,
    pageTitle: "Photoshoot Makeup in Gaya",
    shortDescription:
      "Professional photoshoot and pre-wedding makeup services with camera-ready HD finish & flawless glam look.",
  },

  "standard-pre-bridal-in-gaya": {
    servicesData: standardPreBridalServices,
    faqs: standardPreBridalFaqs,
    pageTitle: "Standard Pre Bridal Package in Gaya",
    shortDescription:
      "Affordable pre bridal package in Gaya with O3+ Bridal Glow Facial, waxing, hair spa and complete bridal grooming.",
  },

  "premium-pre-bridal-in-gaya": {
    servicesData: premiumPreBridalServices,
    faqs: premiumPreBridalFaqs,
    pageTitle: "Premium Pre Bridal Package in Gaya",
    shortDescription:
      "Premium pre bridal package with Diamond Facial, waxing, manicure, pedicure and complete beauty care.",
  },

  "ultra-premium-pre-bridal-in-gaya": {
    servicesData: ultraPremiumPreBridalServices,
    faqs: ultraPremiumPreBridalFaqs,
    pageTitle: "Ultra Premium Pre Bridal Package in Gaya",
    // Page par dikhne wala text (emoji ke saath)
    shortDescription:
      "Luxury ultra premium pre bridal package with Diamond Facial, body polishing, luxury manicure pedicure and hair spa with 🎁 Complimentary Bridal Skin Consultation & Personalized Skin Care Guidance.",
    // Google ke liye chhota text (emoji nahi, 160 chars ke andar)
    metaDescription:
      "Luxury ultra premium pre bridal package in Gaya with diamond facial, full body polishing, manicure, pedicure and hair spa at Sonam Roy Makeup Academy.",
  },
};

// Emoji hatao aur extra spaces saaf karo (meta description ke liye)
const toMeta = (text = "") =>
  text
    .replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/gu, "")
    .replace(/\s+/g, " ")
    .trim();

const PRICE_FORM_URL =
  "https://script.google.com/macros/s/AKfycbxPw_iJzym90I_wsqjXoT6fn4HPtbdsvi0ExcniadhyoYyRiPTOBLcoyeBgRRtMkmyq/exec";

const META_DESCRIPTIONS = {
  "engagement-makeup-in-gaya":
    "Professional engagement makeup in Gaya with flawless HD finish, soft glam looks and long-lasting beauty by Sonam Roy Makeup Academy.",
  "haldi-mehandi-makeup-in-gaya":
    "Haldi and mehandi makeup in Gaya with a glowing skin finish, floral styling and waterproof makeup by Sonam Roy Makeup Academy.",
  "party-makeup-in-gaya":
    "Professional party makeup in Gaya for weddings, cocktail parties, sangeet and special events with HD finish by Sonam Roy Makeup Academy.",
  "reception-makeup-in-gaya":
    "Luxury reception makeup in Gaya with flawless HD finish, elegant glam looks and long-lasting wear by Sonam Roy Makeup Academy.",
  "photoshoot-makeup-in-gaya":
    "Camera-ready photoshoot and pre-wedding makeup in Gaya with HD finish and flawless glam looks by Sonam Roy Makeup Academy.",
  "standard-pre-bridal-in-gaya":
    "Affordable pre bridal package in Gaya with O3+ facial, waxing, hair spa and complete bridal grooming at Sonam Roy Makeup Academy.",
  "premium-pre-bridal-in-gaya":
    "Premium pre bridal package in Gaya with diamond facial, waxing, manicure, pedicure and complete beauty care at Sonam Roy Makeup Academy.",
  "ultra-premium-pre-bridal-in-gaya":
    "Luxury ultra premium pre bridal package in Gaya with diamond facial, full body polishing, manicure, pedicure and hair spa at Sonam Roy Makeup Academy.",
};

function ServiceDetails() {
  const { slug } = useParams();

  /* =========================
     PRICE UNLOCK STATE
  ========================= */

  const [priceUnlocked, setPriceUnlocked] = useState(false);
  const [showPriceForm, setShowPriceForm] = useState(false);

  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");

  const [loading, setLoading] = useState(false);

  // Check if price already unlocked (browser only, isliye useEffect mein)
  useEffect(() => {
    try {
      if (localStorage.getItem("priceAccess") === "true") {
        setPriceUnlocked(true);
      }
    } catch {
      // localStorage block ho to bhi page chalna chahiye
    }
  }, []);

  // Escape dabane par popup band ho
  useEffect(() => {
    if (!showPriceForm) return undefined;

    const onKeyDown = (e) => {
      if (e.key === "Escape") setShowPriceForm(false);
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [showPriceForm]);

  const servicePage = useMemo(() => SERVICES_CONFIG[slug], [slug]);

  /* =========================
     NOT FOUND
  ========================= */

  if (!servicePage) {
    return (
      <section className="flex min-h-screen items-center justify-center bg-[#fffdf9] px-5">
        <Head>
          <title>Service not found | {BUSINESS_NAME}</title>
          <meta name="robots" content="noindex,nofollow" />
        </Head>

        <div className="text-center">
          <h1 className="text-4xl font-bold text-[#111827]">
            Service Not Found
          </h1>

          <p className="mt-4 text-[#5b5b5b]">
            The requested service page does not exist.
          </p>
        </div>
      </section>
    );
  }

  const { servicesData, faqs, pageTitle, shortDescription } = servicePage;

  const firstImage = servicesData?.[0]?.image || FALLBACK_IMAGE;

  const fullTitle = `${pageTitle} | ${BUSINESS_NAME}`;
  const metaDescription = toMeta(
  META_DESCRIPTIONS[slug] || servicePage.metaDescription || shortDescription
);
  const canonicalUrl = `${SITE_URL}/services/${slug}`;

  /* =========================
     PRICE FORM SUBMIT
  ========================= */

  const handlePriceSubmit = async (e) => {
    e.preventDefault();

    // 10 digit mobile validation
    if (!/^\d{10}$/.test(mobile)) {
      alert("Please enter a valid 10-digit mobile number.");
      return;
    }

    setLoading(true);

    const formData = {
      name,
      mobile,
      inquiryType: "Price Unlock",
      page: slug,
    };

    try {
      await fetch(PRICE_FORM_URL, {
        method: "POST",
        body: JSON.stringify(formData),
      });

      try {
        localStorage.setItem("priceAccess", "true");
      } catch {
        // ignore
      }

      setPriceUnlocked(true);
      setShowPriceForm(false);

      setName("");
      setMobile("");

      alert("Price Unlocked Successfully");
    } catch (error) {
      alert("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  /* =========================
     SCHEMA
  ========================= */

  // Provider poora inline hai. Homepage ka @id yahan reuse nahi kiya,
  // kyunki wo entity is page par defined nahi hai.
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",

    name: pageTitle,

    serviceType: pageTitle,

    description: metaDescription,

    url: canonicalUrl,

    image: servicesData.map((item) => item.image).filter(Boolean),

    areaServed: {
      "@type": "City",
      name: "Gaya",
    },

    provider: {
      "@type": "BeautySalon",

      name: BUSINESS_NAME,

      url: `${SITE_URL}/`,

      image: firstImage,

      telephone: "+919199992695",

      address: {
        "@type": "PostalAddress",
        streetAddress:
          "Chowk, 2nd Floor, Balaji Market, KP Road, Near Pramod Laddu Bhandar",
        addressLocality: "Gaya",
        addressRegion: "Bihar",
        postalCode: "823001",
        addressCountry: "IN",
      },

      sameAs: [
        "https://www.instagram.com/muasonam_roy",
        "https://www.facebook.com/muasonamroy",
        "https://www.youtube.com/@SonamRoyMakeupAcademy",
      ],
    },
  };

  const faqSchema = faqs?.length
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",

        mainEntity: faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,

          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      }
    : null;

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",

    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: `${SITE_URL}/`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: pageTitle,
        item: canonicalUrl,
      },
    ],
  };

  return (
    <>
      {/* SEO */}

      <Head>
        <title>{fullTitle}</title>

        <meta name="description" content={metaDescription} />

        <meta name="robots" content="index, follow" />

        {/* Canonical */}

        <link rel="canonical" href={canonicalUrl} />

        {/* Open Graph */}

        <meta property="og:type" content="website" />
        <meta property="og:site_name" content={BUSINESS_NAME} />
        <meta property="og:locale" content="en_IN" />
        <meta property="og:title" content={fullTitle} />
        <meta property="og:description" content={metaDescription} />
        <meta property="og:url" content={canonicalUrl} />
        <meta property="og:image" content={firstImage} />
        <meta property="og:image:alt" content={pageTitle} />

        {/* Twitter */}

        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={fullTitle} />
        <meta name="twitter:description" content={metaDescription} />
        <meta name="twitter:image" content={firstImage} />
        <meta name="twitter:creator" content="@muasonam_roy" />

        {/* Schema */}

        <script type="application/ld+json">
          {JSON.stringify(serviceSchema)}
        </script>

        <script type="application/ld+json">
          {JSON.stringify(breadcrumbSchema)}
        </script>

        {faqSchema && (
          <script type="application/ld+json">
            {JSON.stringify(faqSchema)}
          </script>
        )}
      </Head>

      {/* App.jsx mein pehle se <main> hai, isliye yahan <div> (nested <main> invalid hota hai) */}
      <div className="overflow-hidden bg-gradient-to-b from-[#fffdf9] via-white to-[#fffaf3]">
        {/* HERO */}

        <section className="px-4 pt-5 pb-6 text-center md:px-5 md:pt-12 md:pb-16">
          <div className="mx-auto max-w-4xl">
            <h1 className="text-2xl font-bold leading-tight text-[#b48a45] sm:text-4xl lg:text-5xl">
              {pageTitle}
            </h1>

            <p className="mx-auto mt-3 max-w-2xl text-[13px] leading-6 text-[#5b5b5b] sm:text-base">
              {shortDescription}
            </p>
          </div>
        </section>

        {/* SERVICES */}

        <section className="mx-auto max-w-7xl px-5 pb-20">
          <div className="space-y-8 md:space-y-16">
            {servicesData.map((service, index) => (
              <article
                key={service.title}
                className={`grid items-stretch gap-6 md:gap-10 lg:grid-cols-2 ${
                  index % 2 !== 0 ? "lg:[&>*:first-child]:order-2" : ""
                }`}
              >
                {/* IMAGE */}

                <div className="h-full overflow-hidden rounded-xl border border-[#b48a45]/20 bg-white shadow-lg">
                  <div className="h-[320px] sm:h-[420px] lg:h-full bg-[#f8f0e6]">
                    <CloudinaryImage
                      src={service.image}
                      alt={service.imageAlt}
                      width={700}
                      height={900}
                      maxWidth={700}
                      sizes="(max-width:768px) 100vw, 50vw"
                      loading={index === 0 ? "eager" : "lazy"}
                      fetchPriority={index === 0 ? "high" : "low"}
                      decoding={index === 0 ? "sync" : "async"}
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                </div>

                {/* CONTENT */}

                <div>
                  <div>
                    {priceUnlocked ? (
                      <span className="inline-flex rounded-full border border-[#b48a45]/20 bg-[#f8f0e6] px-4 py-1.5 text-sm font-semibold text-[#8b6f47]">
                        {service.price}
                      </span>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setShowPriceForm(true)}
                        className="inline-flex items-center gap-2 rounded-full border border-[#b48a45] bg-[#f8f0e6] px-4 py-1.5 text-sm font-semibold text-[#8b6f47]"
                      >
                        <span aria-hidden="true">👁</span> View Price
                      </button>
                    )}
                  </div>

                  <h2 className="mt-2 text-xl font-bold leading-tight text-[#b48a45] sm:text-3xl">
                    {service.title}
                  </h2>

                  <p className="mt-2 text-[13px] leading-6 text-[#5b5b5b] sm:text-base">
                    {service.description}
                  </p>

                  {/* DETAILS */}

                  <div className="mt-5 grid gap-2">
                    {(service.details || []).map((item) => (
                      <div
                        key={item}
                        className="flex items-start gap-2 rounded-lg border border-[#b48a45]/10 bg-white p-2.5 shadow-sm"
                      >
                        <span className="mt-1 text-[#b48a45]" aria-hidden="true">
                          ➤
                        </span>

                        <p className="text-[13px] leading-5 text-[#5b5b5b]">
                          {item}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* QUICK LINKS */}

        <CourseQuickLinks currentSlug={slug} />

        {/* WHY CHOOSE US */}

        <section className="px-4 py-12 md:px-5">
          <div className="mx-auto max-w-5xl rounded-2xl border border-[#b48a45]/15 bg-white p-6 shadow-sm">
            <h2 className="text-2xl font-bold text-[#111827]">
              Why Choose Sonam Roy Makeup Academy?
            </h2>

            <p className="mt-4 leading-7 text-gray-600">
              Sonam Roy Makeup Academy is one of the trusted destinations for
              bridal makeup, engagement makeup, party makeup, reception
              makeup, haldi makeup and premium pre-bridal packages in Gaya. We
              use premium international makeup products, maintain complete
              hygiene, and create customized looks according to your skin
              tone, outfit and occasion.
            </p>

            <ul className="mt-6 space-y-3 text-gray-700">
              {[
                "HD & Airbrush Makeup",
                "Waterproof Long Lasting Makeup",
                "Premium International Products",
                "Experienced Bridal Makeup Artist",
                "Customized Makeup Look",
                "Professional Beauty Consultation",
              ].map((point) => (
                <li key={point}>
                  <span aria-hidden="true">✔ </span>
                  {point}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* FAQ */}

        {faqs?.length > 0 && (
          <section className="px-4 py-12 md:px-5 md:py-20">
            <div className="mx-auto max-w-5xl">
              <div className="text-center">
                <span className="text-sm font-semibold uppercase tracking-[0.2em] text-[#b48a45]">
                  FAQs
                </span>

                <h2 className="mt-2 text-2xl font-bold text-[#111827] sm:text-4xl">
                  Frequently Asked Questions
                </h2>
              </div>

              <div className="mt-8 space-y-3">
                {faqs.map((faq) => (
                  <div
                    key={faq.question}
                    className="rounded-xl border border-[#b48a45]/15 bg-white p-3 shadow-sm"
                  >
                    <h3 className="text-lg font-semibold text-[#111827]">
                      {faq.question}
                    </h3>

                    <p className="mt-2 text-sm leading-7 text-[#5b5b5b]">
                      {faq.answer}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* CTA */}

        <section className="px-4 pb-12 md:px-5 md:pb-24">
          <div className="mx-auto max-w-6xl rounded-xl bg-[#111827] px-5 py-8 text-center shadow-[0_25px_80px_rgba(0,0,0,0.12)] sm:px-8 sm:py-10">
            <h2 className="text-xl font-bold text-white sm:text-3xl">
              Book Your Professional Makeup Service Today
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-sm leading-6 text-white/80">
              Get flawless bridal, engagement, party, reception, haldi,
              mehandi, and photoshoot makeup services from Sonam Roy Makeup
              Academy in Gaya.
            </p>

            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <a
                href="tel:+919199992695"
                className="inline-flex items-center justify-center rounded-full bg-[#b48a45] px-6 py-3 text-sm font-semibold uppercase tracking-[0.14em] text-white transition duration-300 hover:-translate-y-1 hover:bg-[#9f7737]"
              >
                Call Now
              </a>

              <a
                href="https://wa.me/919199992695"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-full border border-white bg-white px-8 py-4 text-sm font-semibold uppercase tracking-[0.14em] text-[#111827] transition duration-300 hover:-translate-y-1"
              >
                WhatsApp Now
              </a>
            </div>
          </div>
        </section>

        {/* PRICE UNLOCK POPUP */}

        {showPriceForm && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-5"
            role="dialog"
            aria-modal="true"
            aria-labelledby="price-form-title"
          >
            <div className="w-full max-w-md rounded-3xl bg-white p-8">
              <h2
                id="price-form-title"
                className="text-2xl font-bold text-[#b48a45]"
              >
                Unlock Package Price
              </h2>

              <p className="mt-2 text-gray-600">
                Fill your details to view all package prices.
              </p>

              <form onSubmit={handlePriceSubmit} className="mt-6 space-y-4">
                <input
                  type="text"
                  placeholder="Your Name"
                  aria-label="Your Name"
                  autoComplete="name"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full rounded-xl border p-3"
                />

                <input
                  type="tel"
                  placeholder="Mobile Number"
                  aria-label="Mobile Number"
                  autoComplete="tel"
                  inputMode="numeric"
                  required
                  pattern="\d{10}"
                  maxLength={10}
                  value={mobile}
                  onChange={(e) =>
                    setMobile(e.target.value.replace(/\D/g, "").slice(0, 10))
                  }
                  className="w-full rounded-xl border p-3"
                />

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full rounded-xl bg-[#b48a45] p-3 font-semibold text-white disabled:opacity-70"
                >
                  {loading ? "Submitting..." : "Unlock Price"}
                </button>

                <button
                  type="button"
                  onClick={() => setShowPriceForm(false)}
                  className="w-full text-gray-500"
                >
                  Close
                </button>
              </form>
            </div>
          </div>
        )}
      </div>
    </>
  );
}

export default React.memo(ServiceDetails);