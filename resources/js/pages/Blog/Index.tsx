import { Head, Link } from '@inertiajs/react';
import FrontendLayout from '@/layouts/FrontendLayout';
import { useEffect } from 'react';

interface Post {
    id: number;
    title: string;
    slug: string;
    excerpt: string;
    featured_image: string | null;
    published_at: string | null;
    category: {
        id: number;
        name: string;
        slug: string;
    } | null;
    user: {
        name: string;
    };
    read_time: number | null;
}

interface Category {
    id: number;
    name: string;
    slug: string;
    posts_count: number;
}

interface Props {
    posts: {
        data: Post[];
        links: any;
        meta: any;
    };
    categories: Category[];
    recentPosts: Post[];
    filters: {
        category?: string;
        tag?: string;
        search?: string;
    };
}

export default function BlogIndex({ posts, categories, recentPosts, filters }: Props) {
    useEffect(() => {
        // Handle data-bg-image
        const bgSelector = document.querySelectorAll("[data-bg-image]");
        bgSelector.forEach((element) => {
            const el = element as HTMLElement;
            const bgImage = el.getAttribute("data-bg-image");
            if (bgImage) {
                el.style.backgroundImage = `url(${bgImage})`;
            }
        });
    }, []);

    const formatDate = (dateString: string | null) => {
        if (!dateString) return '';
        const date = new Date(dateString);
        return {
            day: date.getDate(),
            month: date.toLocaleDateString('en-US', { month: 'short' }),
            full: date.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }),
        };
    };

    return (
        <FrontendLayout>
            <Head title="Blog" />

            {/* Breadcrumb Section */}
            <section className="tj-page-header section-gap-x" data-bg-image="/assets/images/bg/blog_bg.jpg">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-12">
                            <div className="tj-page-header-content text-center">
                                <h1 className="tj-page-title">Blog</h1>
                                <div className="tj-page-link">
                                    <span><i className="tji-home"></i></span>
                                    <span>
                                        <Link href="/">Home</Link>
                                    </span>
                                    <span><i className="tji-arrow-right"></i></span>
                                    <span>Blog</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="page-header-overlay" data-bg-image="/assets/images/shape/pheader-overlay.webp"></div>
            </section>

            {/* Blog Section */}
            <section className="tj-blog-section section-gap">
                <div className="container">
                    <div className="row row-gap-4">
                        {posts.data.length === 0 ? (
                            <div className="col-12">
                                <div className="text-center py-12">
                                    <p className="text-gray-600">No blog posts found.</p>
                                </div>
                            </div>
                        ) : (
                            posts.data.map((post, index) => {
                                const date = formatDate(post.published_at);
                                return (
                                    <div key={post.id} className="col-xl-4 col-md-6">
                                        <div className="blog-item wow fadeInUp" data-wow-delay={`${(index % 3) * 0.1}s`}>
                                            <div className="blog-thumb">
                                                <Link href={`/blog/${post.slug}`}>
                                                    <img
                                                        src={post.featured_image || '/assets/images/blog/blog-1.webp'}
                                                        alt={post.title}
                                                    />
                                                </Link>
                                                {date && (
                                                    <div className="blog-date">
                                                        <span className="date">{date.day}</span>
                                                        <span className="month">{date.month}</span>
                                                    </div>
                                                )}
                                            </div>
                                            <div className="blog-content">
                                                <div className="blog-meta">
                                                    {post.category && (
                                                        <span className="categories">
                                                            <Link href={`/blog?category=${post.category.slug}`}>
                                                                {post.category.name}
                                                            </Link>
                                                        </span>
                                                    )}
                                                    <span>
                                                        By <Link href={`/blog/${post.slug}`}>{post.user.name}</Link>
                                                    </span>
                                                </div>
                                                <h4 className="title">
                                                    <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                                                </h4>
                                                {post.excerpt && (
                                                    <p className="blog-excerpt" style={{ marginBottom: '15px', color: '#666' }}>
                                                        {post.excerpt}
                                                    </p>
                                                )}
                                                <Link className="text-btn" href={`/blog/${post.slug}`}>
                                                    <span className="btn-text">
                                                        <span>Read More</span>
                                                    </span>
                                                    <span className="btn-icon">
                                                        <i className="tji-arrow-right-long"></i>
                                                    </span>
                                                </Link>
                                            </div>
                                        </div>
                                    </div>
                                );
                            })
                        )}
                    </div>

                    {/* Pagination */}
                    {posts.links && posts.links.length > 3 && (
                        <div className="row mt-5">
                            <div className="col-12">
                                <div className="tj-pagination text-center">
                                    <ul>
                                        {posts.links.map((link: any, index: number) => (
                                            <li key={index}>
                                                {link.url ? (
                                                    <Link
                                                        href={link.url}
                                                        className={link.active ? 'active' : ''}
                                                        dangerouslySetInnerHTML={{ __html: link.label }}
                                                    />
                                                ) : (
                                                    <span
                                                        className={link.active ? 'active' : ''}
                                                        dangerouslySetInnerHTML={{ __html: link.label }}
                                                    />
                                                )}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </section>

            {/* start: Cta Section */}
            <section className="tj-cta-section">
                <div className="container">
                    <div className="row">
                        <div className="col-12">
                            <div className="cta-area">
                                <div className="cta-content">
                                    <h2 className="title title-anim">Let's Build Future Together.</h2>
                                    <div className="cta-btn wow fadeInUp" data-wow-delay=".6s">
                                        <Link className="tj-primary-btn btn-dark" href="/contact">
                                            <span className="btn-text"><span>Get Started Now</span></span>
                                            <span className="btn-icon"><i className="tji-arrow-right-long"></i></span>
                                        </Link>
                                    </div>
                                </div>
                                <div className="cta-img"><img src="/assets/images/cta/footer_cta.jpg" alt="" /></div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            {/* end: Cta Section */}
        </FrontendLayout>
    );
}
