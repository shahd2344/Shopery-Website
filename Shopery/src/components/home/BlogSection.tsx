import { blogPosts } from "@/data/mockData";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const BlogSection = () => {
  return (
    <section className="blog-section">
      <div className="section-inner">
        <div className="section-header">
          <h2 className="section-title">Latest News</h2>
          <Link to="/blog" className="section-link">
            View All <ArrowRight size={16} />
          </Link>
        </div>
        <div className="blog-grid">
          {blogPosts.map((post) => (
            <div className="blog-card" key={post.id}>
              <img src={post.image} alt={post.title} />
              <div className="blog-card-body">
                <div className="blog-meta">
                  <span>📅 {post.date}</span>
                  <span>👤 {post.author}</span>
                  <span>📁 {post.category}</span>
                </div>
                <Link to={`/blog/${post.id}`} className="blog-card-title">
                  {post.title}
                </Link>
                <Link to={`/blog/${post.id}`} className="blog-read-more">
                  Read More <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BlogSection;
