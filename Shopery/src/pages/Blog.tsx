import { Link, useParams } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { blogPosts } from "@/data/mockData";
import { ChevronRight, Calendar, User, ArrowRight } from "lucide-react";
import "@/styles/Blog.css";

const Blog = () => {
  const { id } = useParams();

  // Blog detail view
  if (id) {
    const post = blogPosts.find((p) => p.id === Number(id));
    if (!post) {
      return (
        <div>
          <Header />
          <main className="blog-page">
            <p style={{ textAlign: "center", padding: "60px 0" }}>Post not found.</p>
          </main>
          <Footer />
        </div>
      );
    }
    return (
      <div>
        <Header />
        <main className="blog-page">
          <div className="blog-breadcrumb">
            <Link to="/">Home</Link>
            <ChevronRight size={14} />
            <Link to="/blog">Blog</Link>
            <ChevronRight size={14} />
            <span className="active">Article</span>
          </div>
          <div className="blog-detail">
            <img className="blog-detail-img" src={post.image} alt={post.title} />
            <h1>{post.title}</h1>
            <div className="blog-detail-meta">
              <span><Calendar size={14} /> {post.date}</span>
              <span><User size={14} /> {post.author}</span>
              <span>{post.category}</span>
            </div>
            <div className="blog-detail-content">
              <p>{post.excerpt}</p>
              <p>
                Organic food is not just a trend—it's a commitment to healthier living and a sustainable planet. At Shopery, we believe that what you put into your body matters. That's why we source our products from certified organic farms that practice sustainable agriculture.
              </p>
              <p>
                Our farmers avoid harmful pesticides and chemical fertilizers, relying instead on natural methods to grow nutritious, flavorful produce. The result? Food that tastes better, is better for you, and is better for the environment.
              </p>
              <p>
                Whether you're looking for fresh fruits and vegetables, dairy products, or pantry staples, choosing organic means choosing quality. Join us in making a difference—one meal at a time.
              </p>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  // Blog list view
  return (
    <div>
      <Header />
      <main className="blog-page">
        <div className="blog-breadcrumb">
          <Link to="/">Home</Link>
          <ChevronRight size={14} />
          <span className="active">Blog</span>
        </div>
        <h1>Latest News & Articles</h1>
        <div className="blog-grid">
          {blogPosts.map((post) => (
            <div className="blog-card" key={post.id}>
              <img src={post.image} alt={post.title} />
              <div className="blog-card-body">
                <div className="blog-card-meta">
                  <span><Calendar size={12} /> {post.date}</span>
                  <span><User size={12} /> {post.author}</span>
                </div>
                <h3>{post.title}</h3>
                <p>{post.excerpt}</p>
                <Link to={`/blog/${post.id}`} className="blog-read-more">
                  Read More <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Blog;
