import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import SEO from "../components/SEO.jsx";
import { blogPosts, legalGuides } from "../data/site.js";
import { blogSchema, breadcrumbSchema } from "../data/seo.js";

export default function Blog() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const categories = ["All", ...new Set(blogPosts.map((post) => post.category))];

  const visiblePosts = useMemo(
    () =>
      blogPosts.filter((post) => {
        const matchesCategory = category === "All" || post.category === category;
        const text = `${post.title} ${post.excerpt} ${post.category}`.toLowerCase();
        return matchesCategory && text.includes(search.toLowerCase());
      }),
    [category, search]
  );

  return (
    <section className="page-section">
      <SEO
        title="Legal Resources | Advocate Chennai"
        description="Informational legal resource articles on legal notices, civil cases, property verification, and family dispute guidance in Chennai."
        schema={[
          blogSchema(),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Legal Resources", path: "/resources" }
          ])
        ]}
      />
      <div className="page-heading">
        <p className="eyebrow">Knowledge Center</p>
        <h1>Legal resources and awareness articles</h1>
      </div>
      <div className="blog-tools">
        <input
          aria-label="Search legal resources"
          placeholder="Search articles"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
        <div className="category-tabs" aria-label="Blog categories">
          {categories.map((item) => (
            <button
              key={item}
              className={category === item ? "active" : ""}
              type="button"
              onClick={() => setCategory(item)}
            >
              {item}
            </button>
          ))}
        </div>
      </div>
      <div className="guide-strip">
        {legalGuides.map((guide) => (
          <span key={guide}>{guide}</span>
        ))}
      </div>
      <div className="card-grid two">
        {visiblePosts.map((post) => (
          <article className="article-card" key={post.title}>
            <p className="article-label">{post.category}</p>
            <h2>{post.title}</h2>
            <p>{post.excerpt}</p>
            <p className="article-meta">{post.author} · {post.readingTime}</p>
            <Link className="card-link" to={`/resources/${post.slug}`}>
              Read article
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}
