import type { Metadata } from "next";
import Link from "next/link";
import ArrowIcon from "@/components/ui/ArrowIcon";
import { journalPosts } from "@/lib/journal-data";

export const metadata: Metadata = {
  title: "Journal — Growth Insights from Shiyos Technologies",
  description:
    "Practical e-commerce, AI, SEO, and digital marketing insights from the Shiyos Technologies team.",
};

export default function JournalPage() {
  return (
    <>
      <section
        style={{
          paddingTop: "150px",
          paddingBottom: "80px",
          position: "relative",
          borderBottom: "1px solid var(--border-card)",
        }}
      >
        <div className="container-custom">
          <span className="section-label" style={{ marginBottom: "20px", display: "inline-block" }}>
            FIELD NOTES &amp; INSIGHTS
          </span>
          <h1
            style={{
              fontWeight: 800,
              fontSize: "clamp(38px, 5.2vw, 64px)",
              lineHeight: "1.05",
              letterSpacing: "-0.03em",
              color: "var(--text-primary)",
              marginBottom: "24px",
              maxWidth: "750px",
            }}
          >
            Growth insights from the{" "}
            <span className="gradient-text">trenches.</span>
          </h1>
          <p
            style={{
              fontSize: "18px",
              color: "var(--text-muted)",
              maxWidth: "560px",
              lineHeight: "1.65",
            }}
          >
            Practical e-commerce, AI automation, SEO, and paid performance insights written by practitioners.
          </p>
        </div>
      </section>

      <section style={{ paddingTop: "64px", paddingBottom: "120px" }}>
        <div className="container-custom">
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))",
              gap: "24px",
            }}
          >
            {journalPosts.map((post) => (
              <Link
                key={post.slug}
                href={`/journal/${post.slug}`}
                style={{ textDecoration: "none", color: "inherit", display: "flex" }}
              >
                <article
                  className="card"
                  style={{
                    padding: "36px",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    borderRadius: "20px",
                    backgroundColor: "var(--bg-card)",
                    border: "1px solid var(--border-card)",
                    minHeight: "320px",
                    width: "100%",
                    transition: "border-color 150ms ease, transform 150ms ease",
                  }}
                >
                  <div>
                    <div style={{ marginBottom: "16px" }}>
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

                    <h2
                      style={{
                        fontWeight: 800,
                        fontSize: "20px",
                        color: "var(--text-primary)",
                        lineHeight: "1.3",
                        marginBottom: "14px",
                        letterSpacing: "-0.01em",
                      }}
                    >
                      {post.title}
                    </h2>

                    <p
                      style={{
                        fontSize: "14px",
                        color: "var(--text-muted)",
                        lineHeight: "1.65",
                      }}
                    >
                      {post.excerpt}
                    </p>
                  </div>

                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      marginTop: "28px",
                      paddingTop: "16px",
                      borderTop: "1px solid var(--border-card)",
                    }}
                  >
                    <div style={{ fontSize: "12px", color: "var(--text-faint)" }}>
                      {post.date} · {post.readTime}
                    </div>
                    <span style={{ fontSize: "13px", fontWeight: 700, color: "var(--accent)", display: "inline-flex", alignItems: "center", gap: "4px" }}>
                      <span>Read article</span>
                      <ArrowIcon size={12} />
                    </span>
                  </div>
                </article>
              </Link>
            ))}
          </div>

          <div style={{ textAlign: "center", marginTop: "64px" }}>
            <Link href="/contact" className="btn-primary" style={{ display: "inline-flex", alignItems: "center", gap: "8px" }}>
              <span>Get Personalised Audit</span>
              <ArrowIcon size={14} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
