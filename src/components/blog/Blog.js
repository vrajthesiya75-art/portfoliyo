import React  from "react";
import "./Blog.css";

const blogPosts = [
  {
    id: 1,
    image: '../../../images/blog_1.png',
    title: 'Business from the brink of ruin by optimizing our website....',
    date: '08 Nov 2024',
    link: '/venus-nextjs/blog/Blog_1/',
  },
  {
    id: 2,
    image: '../../../images/blog_2.jpg',
    title: 'The work is top-notch and I consistently outrank all my...',
    date: '08 Nov 2024',
    link: '/venus-nextjs/blog/Blog_2/',
  },
  {
    id: 3,
    image: '../../../images/blog_3.png',
    title: 'Grow my business through organic search and marketing...',
    date: '08 Nov 2024',
    link: '/venus-nextjs/blog/Blog_3/',
  },
  {
    id: 4,
    image: '../../../images/blog_4.jpg',
    title: 'Tailored to your audience to enhance brand awareness...',
    date: '08 Nov 2024',
    link: '/venus-nextjs/blog/Blog_4/',
  },
  {
    id: 5,
    image: '../../../images/blog_5.jpg',
    title: 'Uncover valuable insights for strategic business decisions...',
    date: '08 Nov 2024',
    link: '/venus-nextjs/blog/Blog_5/',
  },
  {
    id: 6,
    image: '../../../images/blog_6.jpg',
    title: 'Drive growth and achieve your business objectives effectively...',
    date: '08 Nov 2024',
    link: '/venus-nextjs/blog/Blog_6/',
  },
  {
    id: 7,
    image: '../../../images/blog_7.jpg',
    title: 'Free access to our global partner network and marketplace...',
    date: '08 Nov 2024',
    link: '/venus-nextjs/blog/Blog_7/',
  },
  {
    id: 8,
    image: '../../../images/blog_8.jpg',
    title: 'Define each stage of work to see whats important for you...',
    date: '08 Nov 2024',
    link: '/venus-nextjs/blog/Blog_8/',
  },
  {
    id: 9,
    image: '../../../images/blog_9.jpg',
    title: 'We have a plan that aligns perfectly with your goal...',
    date: '08 Nov 2024',
    link: '/venus-nextjs/blog/Blog_9/',
  },
];

export default function Blog(){
    return(
        <>
        <section class="blog-header-section">
            <h2>Blog</h2>
             <p>Discover a wealth of insightful materials meticulously crafted to provide you with a comprehensive understanding of the latest trends.</p>
            <div class="blog-breadcrumb">
              <a href="/venus-nextjs/">Home</a>
              <span>Blog</span>
            </div>
        </section>
      <section id="blog">
  <div className="container">
    <div className="grid">
      {blogPosts.map((post) => (
        <div key={post.id} className="blog-card">
          <div className="image-wrapper">
            <a href={post.link}>
              <img src={post.image} alt="blog cover" />
            </a>
          </div>
          <div className="badge">Pricing</div>
          <div className="content">
            <h3>
              <a href={post.link}>{post.title}</a>
            </h3>
            <p className="date">{post.date}</p>
          </div>
        </div>
      ))}
    </div>
  </div>
</section>

<link rel="stylesheet" href="blog-grid.css"></link>


        </>
    )
}