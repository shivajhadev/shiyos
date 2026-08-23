import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { journalPosts } from "@/lib/journal-data";
import { Clock, User, Calendar, Sparkles, ArrowLeft, CheckCircle2 } from "lucide-react";
import ArrowIcon from "@/components/ui/ArrowIcon";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return journalPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = journalPosts.find((p) => p.slug === slug);
  if (!post) return { title: "Article Not Found — Shiyos Technologies" };
  return {
    title: `${post.title} — Shiyos Journal`,
    description: post.excerpt,
  };
}

export default async function JournalPostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = journalPosts.find((p) => p.slug === slug);
  if (!post) notFound();

  const related = journalPosts.filter((p) => p.slug !== post.slug).slice(0, 2);

  return (
    <>
      {/* Header / Hero */}
      <section
        style={{
          paddingTop: "140px",
          paddingBottom: "64px",
          position: "relative",
          borderBottom: "1px solid var(--border-card)",
        }}
      >
        <div className="container-custom" style={{ maxWidth: "860px" }}>
          <Link
            href="/journal"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "6px",
              fontSize: "13px",
              color: "var(--text-muted)",
              textDecoration: "none",
              marginBottom: "28px",
              transition: "color 150ms ease",
            }}
          >
            <ArrowLeft size={14} />
            <span>Back to all field notes</span>
          </Link>

          <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "18px" }}>
            <span
              style={{
                fontSize: "11px",
                fontWeight: 700,
                color: "var(--accent)",
                textTransform: "uppercase",
                letterSpacing: "0.08em",
                background: "rgba(245,185,46,0.1)",
                padding: "4px 12px",
                borderRadius: "9999px",
                border: "1px solid rgba(245,185,46,0.25)",
              }}
            >
              {post.category}
            </span>
          </div>

          <h1
            style={{
              fontWeight: 800,
              fontSize: "clamp(32px, 4.5vw, 52px)",
              lineHeight: "1.15",
              letterSpacing: "-0.03em",
              color: "var(--text-primary)",
              marginBottom: "24px",
            }}
          >
            {post.title}
          </h1>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "20px",
              flexWrap: "wrap",
              fontSize: "13px",
              color: "var(--text-faint)",
              paddingTop: "16px",
              borderTop: "1px solid var(--border-card)",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
              <User size={14} style={{ color: "var(--accent)" }} />
              <span style={{ color: "var(--text-primary)", fontWeight: 600 }}>{post.author}</span>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
              <Calendar size={14} />
              <span>{post.date}</span>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
              <Clock size={14} />
              <span>{post.readTime}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Main Article Content */}
      <section style={{ paddingTop: "64px", paddingBottom: "100px" }}>
        <div className="container-custom" style={{ maxWidth: "860px" }}>
          {/* Intro Box */}
          <div
            style={{
              padding: "28px 32px",
              borderRadius: "16px",
              background: "var(--bg-card)",
              border: "1px solid var(--border-card)",
              fontSize: "18px",
              lineHeight: "1.7",
              color: "var(--text-primary)",
              marginBottom: "48px",
              fontStyle: "italic",
            }}
          >
            "{post.content.intro}"
          </div>

          {/* Structured Sections */}
          <div style={{ display: "flex", flexDirection: "column", gap: "40px", marginBottom: "56px" }}>
            {post.content.sections.map((sec, idx) => (
              <div key={idx}>
                <h2
                  style={{
                    fontWeight: 800,
                    fontSize: "24px",
                    color: "var(--text-primary)",
                    letterSpacing: "-0.02em",
                    marginBottom: "16px",
                  }}
                >
                  {sec.heading}
                </h2>

                <div style={{ display: "flex", flexDirection: "column", gap: "14px", marginBottom: "18px" }}>
                  {sec.body.map((p, pIdx) => (
                    <p
                      key={pIdx}
                      style={{
                        fontSize: "16px",
                        lineHeight: "1.75",
                        color: "var(--text-muted)",
                        whiteSpace: "pre-line",
                      }}
                    >
                      {p}
                    </p>
                  ))}
                </div>

                {sec.keyTakeaway && (
                  <div
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      gap: "12px",
                      padding: "16px 20px",
                      borderRadius: "12px",
                      background: "rgba(37, 99, 235, 0.08)",
                      border: "1px solid rgba(37, 99, 235, 0.25)",
                      marginTop: "16px",
                    }}
                  >
                    <CheckCircle2 size={18} style={{ color: "#2563EB", flexShrink: 0, marginTop: "2px" }} />
                    <div style={{ fontSize: "14px", fontWeight: 600, color: "var(--text-primary)", lineHeight: "1.5" }}>
                      <span style={{ color: "var(--brand-text)", fontWeight: 700 }}>Key Takeaway: </span>
                      {sec.keyTakeaway}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Conclusion Box */}
          <div
            style={{
              padding: "36px",
              borderRadius: "20px",
              background: "linear-gradient(135deg, rgba(37, 99, 235, 0.08) 0%, var(--bg-card) 100%)",
              border: "1px solid var(--border-card)",
              marginBottom: "64px",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "12px" }}>
              <Sparkles size={16} style={{ color: "var(--accent)" }} />
              <span style={{ fontSize: "11px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", color: "var(--brand-text)" }}>
                EXECUTIVE SUMMARY
              </span>
            </div>
            <h3 style={{ fontSize: "20px", fontWeight: 800, color: "var(--text-primary)", marginBottom: "12px", letterSpacing: "-0.01em" }}>
              The Practitioner's Bottom Line
            </h3>
            <p style={{ fontSize: "15px", color: "var(--text-muted)", lineHeight: "1.7", marginBottom: "24px" }}>
              {post.content.conclusion}
            </p>
            <Link
              href="/contact"
              className="btn-primary"
              style={{ display: "inline-flex", alignItems: "center", gap: "8px", padding: "12px 24px" }}
            >
              <span>Discuss Your Growth Strategy With Us</span>
              <ArrowIcon size={14} />
            </Link>
          </div>

          {/* Related Articles */}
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
                More from our journal
              </h3>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }} className="related-grid">
                {related.map((rel) => (
                  <Link
                    key={rel.slug}
                    href={`/journal/${rel.slug}`}
                    style={{
                      padding: "24px",
                      borderRadius: "16px",
                      border: "1px solid var(--border-card)",
                      background: "var(--bg-card)",
                      textDecoration: "none",
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between",
                    }}
                  >
                    <div>
                      <span style={{ fontSize: "11px", fontWeight: 700, color: "var(--accent)", textTransform: "uppercase", letterSpacing: "0.08em" }}>
                        {rel.category}
                      </span>
                      <h4 style={{ fontSize: "16px", fontWeight: 700, color: "var(--text-primary)", marginTop: "8px", marginBottom: "8px", lineHeight: "1.35" }}>
                        {rel.title}
                      </h4>
                    </div>
                    <div style={{ fontSize: "12px", color: "var(--accent)", fontWeight: 600, display: "flex", alignItems: "center", gap: "4px", marginTop: "16px" }}>
                      <span>Read note</span>
                      <ArrowIcon size={11} />
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      <style>{`
        @media (max-width: 768px) {
          .related-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </>
  );
}
