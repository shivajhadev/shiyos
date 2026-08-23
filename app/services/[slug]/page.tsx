import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { allServices, slugAliases, resolveServiceSlug } from "@/lib/services-data";
import LeadForm from "@/components/home/LeadForm";
import { Check, Sparkles, Clock, ShieldCheck, Zap, HelpCircle, Layers, Award } from "lucide-react";
import ArrowIcon from "@/components/ui/ArrowIcon";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const primary = allServices.map((svc) => ({ slug: svc.slug }));
  const aliases = Object.keys(slugAliases).map((slug) => ({ slug }));
  return [...primary, ...aliases];
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const canonicalSlug = resolveServiceSlug(slug);
  const service = allServices.find((s) => s.slug === canonicalSlug || s.slug === slug);
  if (!service) return { title: "Service Not Found — Shiyos Technologies" };
  return {
    title: `${service.name} — Shiyos Technologies`,
    description: service.description,
  };
}

export default async function ServiceDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const canonicalSlug = resolveServiceSlug(slug);
  const service = allServices.find((s) => s.slug === canonicalSlug || s.slug === slug);
  if (!service) notFound();

  const related = allServices
    .filter((s) => s.categorySlug === service.categorySlug && s.slug !== service.slug)
    .slice(0, 3);

  const deliverables = getServiceDeliverables(canonicalSlug);
  const processSteps = getProcessSteps(canonicalSlug);
  const faqs = getServiceFaqs(canonicalSlug);

  return (
    <>
      {/* Breadcrumb + Hero */}
      <section
        style={{
          paddingTop: "140px",
          paddingBottom: "72px",
          position: "relative",
          borderBottom: "1px solid var(--border-card)",
        }}
      >
        <div className="container-custom">
          {/* Breadcrumb */}
          <nav
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              marginBottom: "32px",
              fontSize: "13px",
              color: "var(--text-faint)",
              flexWrap: "wrap",
            }}
          >
            <Link href="/" style={{ color: "var(--text-faint)", textDecoration: "none" }}>Home</Link>
            <span>/</span>
            <Link href="/services" style={{ color: "var(--text-faint)", textDecoration: "none" }}>Services</Link>
            <span>/</span>
            <Link href={`/services#${service.categorySlug}`} style={{ color: "var(--text-faint)", textDecoration: "none" }}>
              {service.category}
            </Link>
            <span>/</span>
            <span style={{ color: "var(--text-primary)", fontWeight: 600 }}>{service.name}</span>
          </nav>

          <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "20px" }}>
            <span
              style={{
                fontSize: "11px",
                fontWeight: 700,
                color: "var(--brand-text)",
                textTransform: "uppercase",
                letterSpacing: "0.10em",
                background: "rgba(37, 99, 235, 0.08)",
                padding: "4px 12px",
                borderRadius: "9999px",
                border: "1px solid rgba(37, 99, 235, 0.25)",
              }}
            >
              {service.tagline}
            </span>
          </div>

          <h1
            style={{
              fontWeight: 800,
              fontSize: "clamp(38px, 5vw, 60px)",
              lineHeight: "1.1",
              letterSpacing: "-0.03em",
              color: "var(--text-primary)",
              marginBottom: "24px",
              maxWidth: "780px",
            }}
          >
            {service.name}
          </h1>

          <p
            style={{
              fontSize: "19px",
              color: "var(--text-muted)",
              maxWidth: "680px",
              lineHeight: "1.65",
            }}
          >
            {service.description}
          </p>
        </div>
      </section>

      {/* Main content + sticky form */}
      <section style={{ paddingTop: "80px", paddingBottom: "120px" }}>
        <div className="container-custom">
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 420px",
              gap: "80px",
              alignItems: "start",
            }}
            className="service-detail-grid"
          >
            {/* Left: content */}
            <div>
              {/* Deliverables Section */}
              <div style={{ marginBottom: "56px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "16px" }}>
                  <Zap size={18} style={{ color: "var(--accent)" }} />
                  <span className="section-label" style={{ marginBottom: 0 }}>CORE SCOPE & DELIVERABLES</span>
                </div>
                <h2
                  style={{
                    fontWeight: 800,
                    fontSize: "28px",
                    color: "var(--text-primary)",
                    marginBottom: "24px",
                    letterSpacing: "-0.02em",
                  }}
                >
                  What is included in this engagement
                </h2>

                <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                  {deliverables.map((detail, i) => (
                    <div
                      key={i}
                      style={{
                        display: "flex",
                        gap: "14px",
                        alignItems: "flex-start",
                        padding: "18px 22px",
                        borderRadius: "14px",
                        border: "1px solid var(--border-card)",
                        background: "var(--bg-card)",
                      }}
                    >
                      <div
                        style={{
                          width: "22px",
                          height: "22px",
                          borderRadius: "50%",
                          background: "rgba(37, 99, 235, 0.12)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          flexShrink: 0,
                          marginTop: "2px",
                        }}
                      >
                        <Check size={13} style={{ color: "#2563EB" }} />
                      </div>
                      <span style={{ fontSize: "14px", color: "var(--text-primary)", lineHeight: "1.6" }}>
                        {detail}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* 4-Step Execution Framework */}
              <div style={{ marginBottom: "56px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "16px" }}>
                  <Layers size={18} style={{ color: "var(--accent)" }} />
                  <span className="section-label" style={{ marginBottom: 0 }}>EXECUTION ROADMAP</span>
                </div>
                <h2
                  style={{
                    fontWeight: 800,
                    fontSize: "26px",
                    color: "var(--text-primary)",
                    marginBottom: "24px",
                    letterSpacing: "-0.02em",
                  }}
                >
                  How we deploy & execute
                </h2>

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }} className="process-grid">
                  {processSteps.map((step, idx) => (
                    <div
                      key={idx}
                      style={{
                        padding: "24px",
                        borderRadius: "14px",
                        border: "1px solid var(--border-card)",
                        background: "var(--bg-card)",
                      }}
                    >
                      <div style={{ fontSize: "12px", fontWeight: 800, color: "var(--brand-text)", marginBottom: "8px" }}>
                        PHASE {String(idx + 1).padStart(2, "0")}
                      </div>
                      <div style={{ fontSize: "16px", fontWeight: 700, color: "var(--text-primary)", marginBottom: "8px" }}>
                        {step.title}
                      </div>
                      <div style={{ fontSize: "13px", color: "var(--text-muted)", lineHeight: "1.6" }}>
                        {step.description}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Shiyos Standard Card */}
              <div
                style={{
                  padding: "36px",
                  borderRadius: "20px",
                  border: "1px solid var(--border-card)",
                  background: "linear-gradient(145deg, #151515, #0f0f0f)",
                  marginBottom: "56px",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    fontSize: "11px",
                    fontWeight: 700,
                    color: "var(--accent)",
                    textTransform: "uppercase",
                    letterSpacing: "0.10em",
                    marginBottom: "12px",
                  }}
                >
                  <Award size={14} />
                  <span>THE SHIYOS STANDARD</span>
                </div>
                <h3
                  style={{
                    fontWeight: 800,
                    fontSize: "20px",
                    color: "var(--text-primary)",
                    letterSpacing: "-0.02em",
                    marginBottom: "12px",
                  }}
                >
                  Direct Founder Accountability
                </h3>
                <p style={{ fontSize: "14px", color: "var(--text-muted)", lineHeight: "1.7", marginBottom: "18px" }}>
                  Every {service.name.toLowerCase()} project is spearheaded directly by the founders. We do not pass your account to inexperienced junior executives or offshore subcontractors.
                </p>
                <div style={{ display: "flex", gap: "24px", flexWrap: "wrap", fontSize: "13px", color: "var(--text-primary)" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                    <Clock size={14} style={{ color: "var(--accent)" }} /> 4-Hour Response Time
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                    <ShieldCheck size={14} style={{ color: "var(--accent)" }} /> Strict NDA & IP Protection
                  </div>
                </div>
              </div>

              {/* FAQs Section */}
              {faqs.length > 0 && (
                <div style={{ marginBottom: "56px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "16px" }}>
                    <HelpCircle size={18} style={{ color: "var(--accent)" }} />
                    <span className="section-label" style={{ marginBottom: 0 }}>FREQUENTLY ASKED</span>
                  </div>
                  <h2
                    style={{
                      fontWeight: 800,
                      fontSize: "26px",
                      color: "var(--text-primary)",
                      marginBottom: "24px",
                      letterSpacing: "-0.02em",
                    }}
                  >
                    Common questions about {service.name}
                  </h2>

                  <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
                    {faqs.map((faq, i) => (
                      <div
                        key={i}
                        style={{
                          padding: "20px 24px",
                          borderRadius: "14px",
                          border: "1px solid var(--border-card)",
                          background: "var(--bg-card)",
                        }}
                      >
                        <div style={{ fontSize: "15px", fontWeight: 700, color: "var(--text-primary)", marginBottom: "8px" }}>
                          {faq.q}
                        </div>
                        <div style={{ fontSize: "13px", color: "var(--text-muted)", lineHeight: "1.65" }}>
                          {faq.a}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Related services */}
              {related.length > 0 && (
                <div>
                  <h3
                    style={{
                      fontWeight: 800,
                      fontSize: "22px",
                      color: "var(--text-primary)",
                      letterSpacing: "-0.02em",
                      marginBottom: "20px",
                    }}
                  >
                    Related services in this discipline
                  </h3>
                  <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                    {related.map((rel) => (
                      <Link
                        key={rel.slug}
                        href={`/services/${rel.slug}`}
                        style={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                          padding: "16px 20px",
                          borderRadius: "12px",
                          border: "1px solid var(--border-card)",
                          background: "var(--bg-card)",
                          textDecoration: "none",
                          color: "var(--text-primary)",
                          transition: "border-color 150ms, transform 150ms",
                        }}
                      >
                        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                          <Sparkles size={14} style={{ color: "var(--accent)" }} />
                          <span style={{ fontWeight: 700, fontSize: "14px" }}>
                            {rel.name}
                          </span>
                        </div>
                        <ArrowIcon size={14} style={{ color: "var(--accent)" }} />
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Right: sticky lead form */}
            <div style={{ position: "sticky", top: "100px" }}>
              <div
                style={{
                  padding: "36px",
                  borderRadius: "20px",
                  border: "1px solid var(--border-card)",
                  background: "var(--bg-card)",
                  boxShadow: "0 20px 50px rgba(0,0,0,0.5)",
                }}
              >
                <div
                  style={{
                    fontSize: "11px",
                    fontWeight: 700,
                    color: "var(--accent)",
                    textTransform: "uppercase",
                    letterSpacing: "0.10em",
                    marginBottom: "8px",
                  }}
                >
                  START THIS SERVICE
                </div>
                <h3
                  style={{
                    fontWeight: 800,
                    fontSize: "22px",
                    color: "var(--text-primary)",
                    letterSpacing: "-0.02em",
                    marginBottom: "8px",
                  }}
                >
                  Get an audit for {service.name}
                </h3>
                <p style={{ fontSize: "13px", color: "var(--text-muted)", lineHeight: "1.6", marginBottom: "24px" }}>
                  Drop your contact info — the founder will reply within 4 hours.
                </p>
                <LeadForm
                  sourcePage={`service-${service.slug}`}
                  compact={true}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <style>{`
        @media (max-width: 900px) {
          .service-detail-grid { grid-template-columns: 1fr !important; gap: 48px !important; }
          .process-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </>
  );
}

function getProcessSteps(slug: string): { title: string; description: string }[] {
  return [
    {
      title: "Discovery & Deep Audit",
      description: "We review your existing metrics, codebase, creative assets, or ad accounts to pinpoint revenue leaks and friction points.",
    },
    {
      title: "Strategy & Architecture",
      description: "We construct custom technical roadmaps, tracking schemas, creative angles, and automation workflows tailored specifically for you.",
    },
    {
      title: "Rapid Deployment Sprint",
      description: "Our in-house team executes the technical builds, creative production, integrations, or media campaigns within fast turnaround sprints.",
    },
    {
      title: "Optimization & Scale",
      description: "Continuous iteration based on live performance data, A/B testing results, and weekly founder-led strategic reviews.",
    },
  ];
}

function getServiceFaqs(slug: string): { q: string; a: string }[] {
  return [
    {
      q: "How quickly can we get started?",
      a: "Once we complete the initial strategy call and alignment, our team kicks off the technical audit and deployment sprint within 24 to 48 hours.",
    },
    {
      q: "Who will actually work on my account?",
      a: "The founders personally lead your strategy and review every deliverable alongside our senior full-time developers, designers, and media buyers in our studio.",
    },
    {
      q: "Do you require long-term contracts?",
      a: "We work on flexible monthly retainers or defined project milestones. We earn your business every month through transparent results.",
    },
    {
      q: "How do you handle reporting and communication?",
      a: "You get a dedicated private Slack or WhatsApp channel with real-time updates, plus unified live dashboards and weekly strategic video reviews.",
    },
  ];
}

function getServiceDeliverables(slug: string): string[] {
  const detailsMap: Record<string, string[]> = {
    // E-commerce Growth & Automation
    "ecommerce-automation": [
      "End-to-end inventory sync and dynamic automated repricing across Amazon, Flipkart, and D2C stores",
      "Order routing, multi-channel webhook dispatch, and automated fulfillment processing",
      "Custom workflow automation built on Zapier, Make, or bespoke NodeJS/Python backend pipelines",
      "Real-time unified dashboard tracking multi-channel sales velocity and gross margin metrics",
      "Bi-weekly optimization sprints to refine automation logic and eliminate operational bottlenecks",
    ],
    "ecommerce-ads": [
      "Amazon Sponsored Products, Sponsored Brands, and Sponsored Display campaign architecture",
      "Flipkart PLA and display advertising managed for maximum ROAS and strict ACoS targets",
      "Quick Commerce (Blinkit, Zepto, Swiggy Instamart) brand boost campaigns and banner optimization",
      "In-depth competitor keyword harvesting using Helium 10, Jungle Scout, and Amazon Brand Analytics",
      "Weekly performance reviews tied directly to net profit margin, not vanity click metrics",
    ],
    "ecommerce-buybox": [
      "24/7 algorithmic BuyBox monitoring and automated response strategies for competitive pricing",
      "Seller performance metric optimization to maintain high BuyBox win percentage",
      "FBA / FBF inventory health audits to ensure lightning-fast delivery promises",
      "Hijacker identification and proactive catalog brand protection",
      "Historical BuyBox share analysis and pricing elasticity testing",
    ],
    "ecommerce-brand-onboarding": [
      "End-to-end seller account setup & Brand Registry on Amazon, Flipkart, and marketplaces",
      "High-converting A+ Content (EBC) and custom Brand Store design",
      "Optimized product cataloging, taxonomy mapping, and search-indexed backend attributes",
      "Launch velocity PPC strategy to generate early reviews and organic algorithm boost",
      "Documentation and compliance handling for smooth brand approval",
    ],
    "sales-growth-strategy": [
      "Holistic cross-channel revenue audit across D2C, marketplaces, and quick commerce",
      "Promotional calendar planning and festive mega-sale event preparation",
      "Unit economics and contribution margin modeling per SKU to identify profit drivers",
      "Customer lifetime value (LTV) and repeat purchase funnel engineering",
      "Channel expansion roadmap to capture untapped market share",
    ],
    "on-demand-extension": [
      "Dedicated senior e-commerce specialists integrated directly into your workflow",
      "Flexible augmentation for product launches, festive sales, or ongoing support",
      "Direct access to our senior designers, media buyers, developers, and copywriters",
      "Single point of communication with the founders — no juggling separate freelancers",
      "Clear time logs and outcome-focused delivery sprints",
    ],

    // AI Automation & Intelligence
    "ai-automation": [
      "Discovery and end-to-end mapping of repetitive manual workflows across your team",
      "Custom AI agents and pipelines using OpenAI, Claude, and Gemini with function calling",
      "Automated content generation, product metadata generation, and customer communication workflows",
      "Deep integration with your current software stack (CRM, ERP, Shopify, warehouse systems)",
      "Continuous prompt engineering, output guardrails, and accuracy monitoring",
    ],
    "ai-ugc-video-ads": [
      "Hyper-realistic AI creator generation and avatar scripting tailored to your target audience",
      "High-converting direct-response creative frameworks: 5+ scroll-stopping hooks & multiple CTA variations",
      "Studio-grade AI voiceovers, voice cloning, and multilingual localization across 20+ languages",
      "Rapid creative volume: test 20–50 video variations weekly at 90% lower cost than traditional shoots",
      "Platform-optimized delivery formatted for Meta Reels, TikTok, and YouTube Shorts with native subtitles",
      "Weekly performance reviews and creative iteration based on actual ROAS and CTR metrics",
    ],
    "ai-assisted-seo": [
      "Full technical SEO overhaul: Core Web Vitals, crawl indexability, schema markup, and site architecture",
      "AI-driven search intent mapping based on real commercial search queries",
      "On-page optimization across meta titles, headings, internal links, and structured content",
      "AI-assisted content briefs and execution reviewed by senior search specialists",
      "Monthly keyword ranking tracker and organic revenue attribution report",
    ],
    "ai-video-making": [
      "High-volume AI product video generation for e-commerce catalogs and social ads",
      "Automated dynamic video templates with animated text overlays and sound effects",
      "Prompt-to-video scripting and storyboard synthesis tailored to your brand guidelines",
      "Rapid turnaround for TikTok, Reels, Shorts, and marketplace listing video slots",
      "Multi-aspect ratio rendering (9:16, 16:9, 1:1) ready for all marketing channels",
    ],

    // Performance Marketing & Ads
    "performance-marketing": [
      "Full-funnel Meta (Facebook + Instagram) and Google Ads campaign architecture",
      "Continuous creative testing: hooks, UGC variations, static banners, and video formats",
      "Conversion API, pixel, and server-side tracking audited and hardened before scaling budget",
      "Audience segmentation, retargeting funnels, and LTV-focused bidding strategies",
      "Weekly ROAS and revenue reporting with zero fluff",
    ],
    "amazon-ads-video": [
      "High-impact Sponsored Brand Video ads scriptwriting and production",
      "Amazon DSP (Demand-Side Platform) video creative development and targeting",
      "A/B testing of initial 3-second hook variations to maximize video completion rate",
      "Direct integration with Amazon product detail pages for instant add-to-cart conversion",
      "Comprehensive attribution reporting on Brand Lift, NTB (New-to-Brand) orders, and ROAS",
    ],

    // SEO & Digital Marketing
    "seo": [
      "Complete technical SEO audit: crawl budget, redirect chains, mobile performance, and schema",
      "High-intent commercial keyword strategy targeting high-conversion customer queries",
      "Authoritative link-building outreach and digital PR campaign execution",
      "Content optimization for existing underperforming blog posts and landing pages",
      "Monthly search visibility, ranking growth, and organic traffic attribution reports",
    ],
    "digital-marketing": [
      "Integrated multi-channel digital growth strategy spanning paid, search, email, and social",
      "Customer journey mapping and cross-channel retargeting funnel synchronization",
      "Omnichannel attribution modeling to understand total customer acquisition cost (CAC)",
      "Email marketing & SMS automation setup for customer retention and win-back flows",
      "Executive monthly growth dashboard with actionable revenue insights",
    ],

    // Creative & Content Production
    "premium-video-editing": [
      "High-energy vertical video editing for Reels, Shorts, and TikTok with viral pacing",
      "Custom motion graphics, sound design, sound effects, and kinetic typography subtitles",
      "Hook optimization in the first 2 seconds to retain 70%+ view duration",
      "Color grading, audio normalization, and multi-format exports for all social platforms",
      "Dedicated weekly content sprints to maintain consistent publishing cadence",
    ],
    "ugc-ads": [
      "Authentic, direct-response UGC ad creatives scripted for high conversion",
      "Creator casting and briefing based on your exact target demographic",
      "Multiple hook variations (problem-solution, unboxing, testimonial, reaction)",
      "High-converting end cards, special offer overlays, and clear call-to-actions",
      "Raw footage delivery along with finalized ad-ready creative files",
    ],
    "graphic-design": [
      "Comprehensive brand visual identity: logos, typography systems, and color palettes",
      "High-converting social media static creatives, banners, and carousels",
      "Marketing collateral: pitch decks, brochures, case study PDFs, and email templates",
      "Pixel-perfect vector assets and scalable design system files (Figma)",
      "Rapid turnaround for all daily marketing and advertising design requirements",
    ],
    "3d-image-making": [
      "Photorealistic 3D product CAD modeling and ultra-high-definition texture rendering",
      "Lifestyle 3D environment scenes without needing expensive physical photo shoots",
      "Exploded 3D view diagrams showcasing product materials and internal components",
      "360-degree interactive product spin renders for e-commerce product pages",
      "Ultra-high-resolution print-ready and web-optimized asset delivery",
    ],
    "packaging-design": [
      "Custom D2C and retail box, pouch, label, and carton structural die-line design",
      "Luxury finishes planning: spot UV, foil stamping, embossing, and matte textures",
      "Regulatory compliance text, barcodes, QR codes, and nutritional panel layout",
      "3D unboxing mockup visualizations before sending designs to print",
      "Print-ready CMYK press files with direct printer coordination",
    ],
    "listing-image-design": [
      "Amazon, Flipkart & Shopify primary hero image optimization on pure white background",
      "Feature callout infographics highlighting key product benefits and USPs",
      "Dimension comparison charts and size scale lifestyle graphics",
      "Customer review highlight images and trust badge social proof graphics",
      "High-resolution files built to pass all marketplace image compliance audits",
    ],

    // Social & Influencer Marketing
    "influencer-marketing": [
      "Creator scouting and vetting across YouTube, Instagram, and TikTok tailored to your demographic",
      "Creative brief development, pricing negotiations, and contract management",
      "Rigorous content review and script alignment before any post goes live",
      "Performance attribution: UTM tracking, affiliate codes, and post-campaign conversion analysis",
      "End-to-end campaign post-mortem with creator-by-creator ROI breakdown",
    ],
    "social-media-management": [
      "Comprehensive monthly content calendar strategy across LinkedIn, Instagram, and YouTube",
      "Daily posting, community engagement, comments management, and direct message handling",
      "Viral carousel design, short-form video concepting, and engaging copywriting",
      "Monthly follower growth, reach expansion, and engagement rate analytics",
      "Proactive trend-jacking and audio curation to capture viral momentum",
    ],
    "personal-branding": [
      "Founder and executive positioning on LinkedIn, YouTube, and industry publications",
      "Ghostwriting high-engagement thought leadership posts, threads, and long-form articles",
      "Signature visual identity for personal content (banner, headshot polish, carousels)",
      "Networking strategy to connect with investors, podcast hosts, and strategic partners",
      "Weekly analytics review on profile views, inbound leads, and follower authority",
    ],

    // Web, App & Software
    "website-design-development": [
      "High-speed, conversion-engineered website development using Next.js, React, or modern stacks",
      "Mobile-first user experience designed to maximize checkout and lead form conversions",
      "Clean semantic code structure with Core Web Vitals score exceeding 95+",
      "Custom UI micro-animations with Framer Motion that feel fluid and premium",
      "Comprehensive post-launch technical support, analytics setup, and ongoing iteration",
    ],
    "android-app-development": [
      "Native and cross-platform Android mobile app engineering (React Native / Flutter / Kotlin)",
      "Sleek Material UI design with smooth 60fps animations and offline-first data sync",
      "Secure payment gateway integrations, push notifications, and analytics instrumentation",
      "Google Play Store publishing, compliance verification, and rating optimization",
      "Scalable backend API architecture built for millions of concurrent requests",
    ],
    "ecommerce-app-development": [
      "Bespoke mobile shopping application tailored for high-volume D2C and marketplace brands",
      "1-click checkout, biometric login, dynamic coupon codes, and wishlist functionality",
      "Automated abandoned cart push notification triggers for immediate recovery",
      "Seamless real-time synchronization with Shopify, WooCommerce, or custom ERP inventory",
      "Dedicated admin panel for app banners, flash sales, and customer management",
    ],
    "shopify-website": [
      "Bespoke Shopify theme development built from scratch or Liquid customization",
      "Conversion Rate Optimization (CRO): frictionless checkout, sticky add-to-cart, upsells",
      "App stack optimization to maximize site speed without sacrificing essential features",
      "Custom product page builders, bundles, subscription funnels, and loyalty integration",
      "Full migration from legacy platforms to Shopify Plus with zero SEO ranking loss",
    ],
    "chrome-edge-extension": [
      "Custom Chrome and Edge browser extensions with modern Manifest V3 architecture",
      "One-click real-time product data scraper for Amazon, Flipkart, and e-commerce platforms",
      "Instant BuyBox status, price history, competitor rank, and review sentiment analysis",
      "Secure local storage, cloud data sync, and CSV/Excel export capabilities",
      "Automated updates, Chrome Web Store submission, and power-user tooltips",
    ],
    "it-services": [
      "Cloud infrastructure setup & optimization across AWS, Google Cloud, and DigitalOcean",
      "Automated CI/CD deployment pipelines, Docker containerization, and server monitoring",
      "Enterprise cybersecurity audit, SSL configuration, and data backup redundancy",
      "Database tuning, caching layer implementation (Redis/Cloudflare), and load balancing",
      "24/7 technical uptime monitoring and emergency incident support",
    ],
    "software-support": [
      "Dedicated ongoing software maintenance, bug fixing, and codebase optimization",
      "Performance refactoring, dependency updates, and technical debt elimination",
      "New feature development sprints and third-party API integration enhancements",
      "Regular security vulnerability patching and performance regression testing",
      "Guaranteed Service Level Agreement (SLA) with direct founder escalations",
    ],
  };

  return (
    detailsMap[slug] || [
      "Comprehensive initial audit and strategy session with the founders",
      "Tailored execution plan aligned with your quarterly revenue targets",
      "In-house delivery by experienced practitioners — zero subcontracting",
      "Transparent reporting with metrics that matter to your bottom line",
      "Continuous iteration based on live market feedback",
    ]
  );
}
