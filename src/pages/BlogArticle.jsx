import { Link, useParams } from "react-router-dom";
import SEO from "../components/SEO.jsx";
import { blogPosts } from "../data/site.js";
import { articleSchema, breadcrumbSchema } from "../data/seo.js";

export default function BlogArticle() {
  const { slug } = useParams();
  const post = blogPosts.find((item) => item.slug === slug);

  if (!post) {
    return (
      <section className="page-section">
        <h1>Article not found</h1>
        <Link className="button primary" to="/resources">View legal resources</Link>
      </section>
    );
  }

  return (
    <article className="page-section article-detail">
      <SEO
        title={`${post.title} | Legal Resources Chennai`}
        description={post.excerpt}
        schema={[
          articleSchema(post),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Legal Resources", path: "/resources" },
            { name: post.title, path: `/resources/${post.slug}` }
          ])
        ]}
      />
      <div className="page-heading">
        <p className="eyebrow">{post.category}</p>
        <h1>{post.title}</h1>
        <p>{post.author} · {post.readingTime}</p>
      </div>
      <div className="content-panel">
        <p>{post.body}</p>
        <p>
          This article is for general awareness only. For case-specific guidance,
          documents and facts should be reviewed individually.
        </p>
        <Link className="button primary" to="/contact">Contact</Link>
      </div>
    </article>
  );
}
