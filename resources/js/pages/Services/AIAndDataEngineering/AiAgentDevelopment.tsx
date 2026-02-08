import { Head, Link } from '@inertiajs/react';
import { useEffect } from 'react';
import FrontendLayout from '@/layouts/FrontendLayout';

export default function ServicePage() {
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

        // Odometer fallback (ensures numbers render even if the odometer init script isn't running)
        const odometers = document.querySelectorAll(".odometer.countup-number");
        odometers.forEach((element) => {
            const el = element as HTMLElement;
            const count = el.getAttribute("data-count");
            if (count) {
                el.textContent = count;
            }
        });

        // Swiper init for project slider
        import("swiper/bundle").then(({ default: Swiper }) => {
            document.querySelectorAll(".project-slider-3").forEach((element) => {
                const slider = element as HTMLElement;

                // Prevent duplicate init
                if ((slider as any).__swiper_initialized) {
                    return;
                }

                const paginationEl = slider.querySelector(".swiper-pagination-area") as HTMLElement | null;

                new Swiper(slider, {
                    slidesPerView: 3,
                    spaceBetween: 30,
                    loop: true,
                    autoplay: {
                        delay: 3000,
                        disableOnInteraction: false,
                    },
                    breakpoints: {
                        0: { slidesPerView: 1 },
                        768: { slidesPerView: 2 },
                        1200: { slidesPerView: 3 },
                    },
                    pagination: paginationEl
                        ? {
                            el: paginationEl,
                            clickable: true,
                        }
                        : undefined,
                });

                (slider as any).__swiper_initialized = true;
            });
        }).catch(() => {});
    }, []);

    return (
        <FrontendLayout>
            <Head title="AI Agent Development" />
            <main id="primary" className="site-main">
                <div className="space-for-header"></div>
                {/* start: Breadcrumb Section */}
                <section className="tj-page-header section-gap-x" data-bg-image="/assets/images/bg/9.jpg">
                    <div className="container">
                        <div className="row">
                            <div className="col-lg-12">
                                <div className="tj-page-header-content text-center">
                                    <h1 className="tj-page-title">AI Agent Development</h1>
                                    <div className="tj-page-link">
                                        <span><i className="tji-home"></i></span>
                                        <span>
                                            <Link href="/">Home</Link>
                                        </span>

                                        <span><i className="tji-arrow-right"></i></span>

                                        <span>
                                            <span>Services</span>
                                        </span>
                                        <span><i className="tji-arrow-right"></i></span>
                                        <span>
                                            <span>AI Agent Development</span>
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="page-header-overlay" data-bg-image="/assets/images/shape/pheader-overlay.webp"></div>
                </section>
                {/* end: Breadcrumb Section */}

                {/* start: Blog Section */}
                <section className="tj-blog-section section-gap slidebar-stickiy-container">
                    <div className="container">
                        <div className="row row-gap-5">
                            <div className="col-lg-8">
                                <div className="post-details-wrapper">
                                    <div className="blog-images wow fadeInUp" data-wow-delay=".1s">
                                        <img src="/assets/images/service/seo_2.jpg" alt="Images" />
                                    </div>

                                    <h2 className="title title-anim">AI Agent Development: Intelligent Automation for Scalable Business Growth.</h2>
                                    <div className="blog-text">
                                        <p className="wow fadeInUp" data-wow-delay=".3s">AI-powered business automation is no longer the future â€” it is todayâ€™s competitive advantage. At Dawki Infotech, our AI Agent Development services are designed to transform how businesses operate, communicate, and scale. We build intelligent AI agents that automate complex workflows, interact naturally with customers, and deliver actionable insights in real time.
                                        </p>
                                        <p className="wow fadeInUp" data-wow-delay=".3s">We understand that every business has unique processes, teams, and customer expectations. Thatâ€™s why our AI agents are fully customizable to align with your operations â€” resulting in higher productivity, reduced manual tasks, faster decisions, and improved customer satisfaction.</p>
                                        <p className="wow fadeInUp" data-wow-delay=".3s">Our approach to AI agent development is strategy-first and data-driven. We start by mapping your business challenges and automation opportunities, then engineer AI systems that become an extension of your workforce â€” working 24/7 with unmatched precision and speed.</p>
                                        <ul className="wow fadeInUp" data-wow-delay=".3s">
                                            <li><span><i className="tji-check"></i></span>End-to-End Workflow Automation</li>
                                            <li><span><i className="tji-check"></i></span>Human-Like Conversational Interactions</li>
                                            <li><span><i className="tji-check"></i></span>Faster Lead Conversion & Follow-Up</li>
                                            <li><span><i className="tji-check"></i></span>24Ã—7 Customer Support & Assistance</li>
                                            <li><span><i className="tji-check"></i></span>Real-Time Decision-Making</li>
                                            <li><span><i className="tji-check"></i></span>Personalization at Scale</li>
                                            <li><span><i className="tji-check"></i></span>Actionable Business Insights</li>
                                        </ul>
                                        <div className="images-wrap">
                                            <div className="row">
                                                <div className="col-sm-6">
                                                    <div className="image-box wow fadeInUp" data-wow-delay=".3s">
                                                        <img src="/assets/images/service/seo_01.png" alt="Image" />
                                                    </div>
                                                </div>
                                                <div className="col-sm-6">
                                                    <div className="image-box wow fadeInUp" data-wow-delay=".5s">
                                                        <img src="/assets/images/service/seo_02.png" alt="Image" />
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <h3 className="wow fadeInUp" data-wow-delay=".3s">Our Range of AI Agent Development Services</h3>
                                        <p className="wow fadeInUp" data-wow-delay=".3s">At Dawki Infotech, we specialize in building intelligent, autonomous AI agents designed to streamline operations, enhance decision-making, and boost productivity across your organization. Our AI Agent Development services combine advanced machine learning, natural language processing, automation, and enterprise-grade engineering to create agents that work seamlessly alongside your teamsâ€”executing tasks, analyzing data, interacting with users, and optimizing workflows in real time.</p>
                                        <p className="wow fadeInUp" data-wow-delay=".3s">Whether you need AI agents for customer support, sales, data management, internal operations, or personalized digital experiences, we craft custom-built solutions tailored to your business goals. With a strong focus on scalability, accuracy, and security, we help your organization stay ahead in the era of automation and intelligent systems.</p>

                                        <h3 className="wow fadeInUp" data-wow-delay=".3s">Our AI Agent Development Solutions Include</h3>
                                        <div className="details-content-box">
                                            <div className="service-details-item wow fadeInUp" data-wow-delay=".2s">
                                                <span className="number">01.</span>
                                                <h6 className="title">Custom AI Agent Design & Architecture</h6>
                                                <div className="desc">
                                                    <p>We develop tailored AI agents with unique capabilities aligned to your business needsâ€”whether conversational, analytical, operational, or fully autonomous.</p>
                                                </div>
                                            </div>
                                            <div className="service-details-item wow fadeInUp" data-wow-delay=".4s">
                                                <div className="service-number">
                                                    <span className="number">02.</span>
                                                    <h6 className="title">AI Customer Support Agents</h6>
                                                    <div className="desc">
                                                        <p>Build intelligent support bots capable of understanding queries, providing instant responses, troubleshooting issues, and improving customer satisfaction 24/7.</p>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="service-details-item wow fadeInUp" data-wow-delay=".6s">
                                                <div className="service-number">
                                                    <span className="number">03.</span>
                                                    <h6 className="title">AI Sales & Lead Generation Agents</h6>
                                                    <div className="desc">
                                                        <p>Automate outreach, qualify leads, schedule meetings, analyze buyer behavior, and increase conversions with highly efficient AI-driven sales agents.</p>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="service-details-item wow fadeInUp" data-wow-delay=".6s">
                                                <div className="service-number">
                                                    <span className="number">04.</span>
                                                    <h6 className="title">Data Processing & Insights Agents</h6>
                                                    <div className="desc">
                                                        <p>Deploy agents that collect, analyze, and interpret large datasetsâ€”delivering actionable insights to improve decision-making and strategy.</p>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="service-details-item wow fadeInUp" data-wow-delay=".6s">
                                                <div className="service-number">
                                                    <span className="number">05.</span>
                                                    <h6 className="title">Workflow Automation Agents</h6>
                                                    <div className="desc">
                                                        <p>Automate repetitive tasks such as documentation, reporting, approvals, and system monitoring to drastically reduce manual effort.</p>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="service-details-item wow fadeInUp" data-wow-delay=".6s">
                                                <div className="service-number">
                                                    <span className="number">06.</span>
                                                    <h6 className="title">AI Research & Knowledge Agents</h6>
                                                    <div className="desc">
                                                        <p>Enable agents to search, summarize, analyze, and synthesize information from vast sources to support research, planning, and innovation.</p>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="service-details-item wow fadeInUp" data-wow-delay=".6s">
                                                <div className="service-number">
                                                    <span className="number">07.</span>
                                                    <h6 className="title">Multi-Agent Systems (MAS)</h6>
                                                    <div className="desc">
                                                        <p>Implement collaborative networks of AI agents capable of working together to solve complex problems and optimize processes across departments.</p>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="service-details-item wow fadeInUp" data-wow-delay=".6s">
                                                <div className="service-number">
                                                    <span className="number">08.</span>
                                                    <h6 className="title">Integration With Existing Platforms</h6>
                                                    <div className="desc">
                                                        <p>Our AI agents integrate smoothly with CRMs, ERPs, websites, apps, communication tools, and cloud systems for unified performance.</p>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="service-details-item wow fadeInUp" data-wow-delay=".6s">
                                                <div className="service-number">
                                                    <span className="number">09.</span>
                                                    <h6 className="title">Monitoring, Optimization & Model Training</h6>
                                                    <div className="desc">
                                                        <p>We continuously track agent performance, refine capabilities, retrain models, and implement updates to ensure long-term accuracy and efficiency.</p>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                            </div>
                            <div className="col-lg-4">
                                <div className="tj-main-sidebar slidebar-stickiy">
                                    <div className="tj-sidebar-widget service-categories wow fadeInUp" data-wow-delay=".1s">
                                        <h4 className="widget-title">More services</h4>
                                        <ul>
                                            <li><Link className="active" href="/service-details">AI Agent Development<span className="icon"><i
                                                className="tji-arrow-right"></i></span></Link></li>
                                            <li><Link href="/service-details">Answer Engine Optimization<span className="icon"><i
                                                className="tji-arrow-right"></i></span></Link></li>
                                            <li><Link href="/service-details">Generative Engine Optmization<span className="icon"><i
                                                className="tji-arrow-right"></i></span></Link></li>
                                            <li><Link href="/service-details">Local SEO Services<span className="icon"><i
                                                className="tji-arrow-right"></i></span></Link></li>
                                            <li><Link href="/service-details">E-Commerce SEO<span className="icon"><i
                                                className="tji-arrow-right"></i></span></Link></li>
                                            <li><Link href="/service-details">Website Optimization<span className="icon"><i
                                                className="tji-arrow-right"></i></span></Link></li>
                                        </ul>
                                    </div>
                                    <div className="tj-sidebar-widget widget-feature-item wow fadeInUp" data-wow-delay=".3s">
                                        <div className="feature-box">
                                            <div className="col-lg-12">
                                                <div className="contact-form style-3 wow fadeInUp" style={{ "paddingLeft": "15px" }} data-wow-delay=".4s">

                                                    {/* <div style={{"height":"25px","width":"100%","backgroundColor":"aliceblue"}} >
                                                        <span className="sub-title"><i className="tji-box"></i>Get in Touch</span>
                                                    </div> */}

                                                    <form id="contact-form-3">
                                                        <div className="row" style={{ "marginTop": "20px", "paddingBottom": "20px" }}>
                                                            <div className="col-sm-12">
                                                                <div className="form-input">
                                                                    <label className="cf-label">Full Name *</label>
                                                                    <input type="text" name="cfName3" />
                                                                </div>
                                                            </div>
                                                            <div className="col-sm-12">
                                                                <div className="form-input">
                                                                    <label className="cf-label">Email Address *</label>
                                                                    <input type="email" name="cfEmail3" />
                                                                </div>
                                                            </div>
                                                            <div className="col-sm-12">
                                                                <div className="form-input">
                                                                    <label className="cf-label">Phone number *</label>
                                                                    <input type="tel" name="cfPhone3" />
                                                                </div>
                                                            </div>
                                                            <div className="col-sm-12">
                                                                <div className="form-input">
                                                                    <div className="tj-nice-select-box">
                                                                        <div className="tj-select">
                                                                            <label className="cf-label">Chose a option</label>
                                                                            <select name="cfSubject3">
                                                                                <option value="1">Business Strategy</option>
                                                                                <option value="2">Customer Experience</option>
                                                                                <option value="3">Sustainability and ESG</option>
                                                                                <option value="4">Training and Development</option>
                                                                                <option value="5">IT Support & Maintenance</option>
                                                                                <option value="6">Marketing Strategy</option>
                                                                            </select>
                                                                        </div>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                            <div className="col-sm-12">
                                                                <div className="form-input message-input">
                                                                    <label className="cf-label">Message here... *</label>
                                                                    <textarea name="cfMessage3" id="message"></textarea>
                                                                </div>
                                                            </div>
                                                            <div className="submit-btn">
                                                                <button className="tj-primary-btn" type="submit">
                                                                    <span className="btn-text"><span>Send Message</span></span>
                                                                    <span className="btn-icon"><i className="tji-arrow-right-long"></i></span>
                                                                </button>
                                                            </div>
                                                        </div>
                                                    </form>

                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
                {/* end: Blog Section */}

                {/* start: Fun fact Section */}
                <section className="tj-funfact-section section-gap section-gap-x">
                    <div className="container">
                        <div className="row">
                            <div className="col-lg-12">
                                <div className="heading-wrap-content">
                                    <div className="sec-heading style-4">
                                        <span className="sub-title wow fadeInUp" data-wow-delay=".3s"><i className="tji-box"></i>OUR FUN FACT</span>
                                        <h2 className="sec-title title-anim">Numbers and facts that define performance.</h2>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="row row-gap-4">
                            <div className="col-lg-4 col-md-6">
                                <div className="countup-item style-2 wow fadeInUp" data-wow-delay=".7s">
                                    <span className="count-icon"><i className="tji-growth"></i></span>
                                    <span className="steps">01.</span>
                                    <div className="count-inner">
                                        <span className="count-text">Faster Growth</span>
                                        <div className="inline-content">
                                            <span className="odometer countup-number" data-count="8.5"></span>
                                            <span className="count-plus">X</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="col-lg-4 col-md-6">
                                <div className="countup-item style-2 wow fadeInUp" data-wow-delay=".5s">
                                    <span className="count-icon"><i className="tji-worldwide"></i></span>
                                    <span className="steps">02.</span>
                                    <div className="count-inner">
                                        <span className="count-text">Reach Worldwide</span>
                                        <div className="inline-content">
                                            <span className="odometer countup-number" data-count="20"></span>
                                            <span className="count-plus">M</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="col-lg-4 col-md-6">
                                <div className="countup-item style-2 wow fadeInUp" data-wow-delay=".1s">
                                    <span className="count-icon"><i className="tji-complete"></i></span>
                                    <span className="steps">03.</span>
                                    <div className="count-inner">
                                        <span className="count-text">Projects Completed.</span>
                                        <div className="inline-content">
                                            <span className="odometer countup-number" data-count="93"></span>
                                            <span className="count-plus">%</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="bg-shape-1">
                        <img src="/assets/images/shape/pattern-2.svg" alt="" />
                    </div>
                    <div className="bg-shape-2">
                        <img src="/assets/images/shape/pattern-3.svg" alt="" />
                    </div>
                </section>
                {/* end: Fun fact Section */}
                {/* start: Project Section */}
                <section className="tj-project-section-4 section-gap">
                    <div className="container-fluid">
                        <div className="row">
                            <div className="col-12">
                                <div className="sec-heading style-4 text-center">
                                    <span className="sub-title wow fadeInUp" data-wow-delay=".3s"><i className="tji-box"></i>Proud Projects</span>
                                    <h2 className="sec-title title-anim">Transforming Businesses Through SEO Excellence</h2>
                                </div>
                            </div>
                        </div>
                        <div className="row">
                            <div className="col-12">
                                <div className="project-wrapper wow fadeInUp" data-wow-delay=".5s">
                                    <div className="swiper project-slider-3">
                                        <div className="swiper-wrapper">
                                            <div className="swiper-slide">
                                                <div className="project-item h4-project-item">
                                                    <div className="project-content">
                                                        <span className="categories"><Link href="/portfolio-details">Business</Link></span>
                                                        <div className="project-text">
                                                            <h4 className="title"><Link href="/portfolio-details">E-Commerce Store â€” Organic Revenue</Link></h4>
                                                            <Link className="tji-icon-btn" href="/portfolio-details">
                                                                <i className="tji-arrow-right-long"></i>
                                                            </Link>
                                                        </div>
                                                    </div>
                                                    <div className="project-img">
                                                        <img src="/assets/images/project/e_commerce.png" alt="Image" />
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="swiper-slide">
                                                <div className="project-item h4-project-item">
                                                    <div className="project-content">
                                                        <span className="categories"><Link href="/portfolio-details">Business</Link></span>
                                                        <div className="project-text">
                                                            <h4 className="title"><Link href="/portfolio-details">Cleaning Services â€” Local Ranking</Link>
                                                            </h4>
                                                            <Link className="tji-icon-btn" href="/portfolio-details">
                                                                <i className="tji-arrow-right-long"></i>
                                                            </Link>
                                                        </div>
                                                    </div>
                                                    <div className="project-img">
                                                        <img src="/assets/images/project/cleaning_service.png" alt="Image" />
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="swiper-slide">
                                                <div className="project-item h4-project-item">
                                                    <div className="project-content">
                                                        <span className="categories"><Link href="/portfolio-details">Business</Link></span>
                                                        <div className="project-text">
                                                            <h4 className="title"><Link href="/portfolio-details">CRM Software â€” SaaS SEO Lead Accelerator</Link></h4>
                                                            <Link className="tji-icon-btn" href="/portfolio-details">
                                                                <i className="tji-arrow-right-long"></i>
                                                            </Link>
                                                        </div>
                                                    </div>
                                                    <div className="project-img">
                                                        <img src="/assets/images/project/crm_saas.png" alt="Image" />
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="swiper-slide">
                                                <div className="project-item h4-project-item">
                                                    <div className="project-content">
                                                        <span className="categories"><Link href="/portfolio-details">Business</Link></span>
                                                        <div className="project-text">
                                                            <h4 className="title"><Link href="/portfolio-details">Tour & Travel Brand â€” Global SEO Expansion</Link></h4>
                                                            <Link className="tji-icon-btn" href="/portfolio-details">
                                                                <i className="tji-arrow-right-long"></i>
                                                            </Link>
                                                        </div>
                                                    </div>
                                                    <div className="project-img">
                                                        <img src="/assets/images/project/global seo.png" alt="Image" />
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="swiper-pagination-area"></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
                {/* end: Project Section */}

                {/* start: Testimonial Section */}
                <section className="h6-testimonial section-gap section-gap-x slidebar-stickiy-container">
                    <div className="container">
                        <div className="row">
                            <div className="col-lg-6">
                                <div className="h6-testimonial-banner">
                                    <img src="/assets/images/testimonial/client_feedback.jpg" alt="Client feedback" />
                                    <a className="h6-testimonial-banner-video video-popup" href="https://youtu.be/gXFATcwrO-U"
                                        data-autoplay="true" data-vbtype="video">
                                        <i className="tji-play"></i>
                                    </a>
                                </div>

                                <div className="content-wrap slidebar-stickiy">
                                    <div className="sec-heading style-2 style-6">
                                        <span className="sub-title wow fadeInUp" data-wow-delay=".3s"><i className="tji-box"></i>CLIENT
                                            FEEDBACK</span>
                                        <h2 className="sec-title title-anim">Our Clients Share Their Success Stories</h2>
                                    </div>
                                    <p className="desc">Our approach to customer experience is comprehensive and data-driven. We begin by
                                        assessing your current.</p>
                                    <div className="d-none d-lg-inline-flex wow fadeInUp" data-wow-delay=".6s">
                                        <Link className="tj-primary-btn" href="/contact">
                                            <span className="btn-text"><span>Explore More</span></span>
                                            <span className="btn-icon"><i className="tji-arrow-right-long"></i></span>
                                        </Link>
                                    </div>
                                </div>

                            </div>
                            <div className="col-lg-6">
                                <div className="testimonial-wrapper h6-testimonial-wrapper wow fadeInUp" data-wow-delay=".5s">
                                    <div className="swiper swiper-container h6-testimonial-slider">
                                        <div className="swiper-wrapper">
                                            <div className="swiper-slide">
                                                <div className="testimonial-item">
                                                    <div className="h6-testimonial-author-wrapper">
                                                        <div className="testimonial-author">
                                                            <div className="author-inner">
                                                                <div className="author-img">
                                                                    <img src="/assets/images/testimonial/6.png" alt="" />
                                                                </div>
                                                                <div className="author-header">
                                                                    <h4 className="title">Sophia Martinez</h4>
                                                                    <span className="designation">Director of Operations, BrightPath Consulting</span>
                                                                </div>
                                                            </div>
                                                        </div>
                                                        <div className="star-ratings">
                                                            <div className="fill-ratings" style={{ "width": "100%" }}>
                                                                <span>â˜…â˜…â˜…â˜…â˜…</span>
                                                            </div>
                                                            <div className="empty-ratings">
                                                                <span>â˜…â˜…â˜…â˜…â˜…</span>
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <div className="desc">
                                                        <p>â€œThe team at Dawki Infotech was committed and delivered quality work on time. Their
                                                            ability to adapt to changes was impressive. That said, we would appreciate more proactive
                                                            updates during critical milestones to ensure complete alignment. With better
                                                            communication, they can become an exceptional service provider.â€</p>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="swiper-slide">
                                                <div className="testimonial-item">
                                                    <div className="h6-testimonial-author-wrapper">
                                                        <div className="testimonial-author">
                                                            <div className="author-inner">
                                                                <div className="author-img">
                                                                    <img src="/assets/images/testimonial/7.png" alt="" />
                                                                </div>
                                                                <div className="author-header">
                                                                    <h4 className="title">Michael Anderson</h4>
                                                                    <span className="designation">CEO, Anderson Global Solutions</span>
                                                                </div>
                                                            </div>
                                                        </div>
                                                        <div className="star-ratings">
                                                            <div className="fill-ratings" style={{ "width": "100%" }}>
                                                                <span>â˜…â˜…â˜…â˜…â˜…</span>
                                                            </div>
                                                            <div className="empty-ratings">
                                                                <span>â˜…â˜…â˜…â˜…â˜…</span>
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <div className="desc">
                                                        <p>â€œThe team was responsive and professional throughout. However, we felt that initial
                                                            requirement gathering could have been more detailed to avoid minor revisions later.
                                                            Improving this process would make collaboration even smoother.â€</p>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="swiper-slide">
                                                <div className="testimonial-item">
                                                    <div className="h6-testimonial-author-wrapper">
                                                        <div className="testimonial-author">
                                                            <div className="author-inner">
                                                                <div className="author-img">
                                                                    <img src="/assets/images/testimonial/8.png" alt="" />
                                                                </div>
                                                                <div className="author-header">
                                                                    <h4 className="title">David Thompson</h4>
                                                                    <span className="designation">CTO, InnovateX Technologies</span>
                                                                </div>
                                                            </div>
                                                        </div>
                                                        <div className="star-ratings">
                                                            <div className="fill-ratings" style={{ "width": "100%" }}>
                                                                <span>â˜…â˜…â˜…â˜…â˜…</span>
                                                            </div>
                                                            <div className="empty-ratings">
                                                                <span>â˜…â˜…â˜…â˜…â˜…</span>
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <div className="desc">
                                                        <p>â€œDawki Infotech handled our complex project well and demonstrated strong problem-solving
                                                            skills. The final product met expectations, but the documentation could have been more
                                                            comprehensive for easier handover. Enhancing this aspect would add significant value.
                                                            Overall, a reliable and skilled team worth working with.â€</p>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="swiper-slide">
                                                <div className="testimonial-item">
                                                    <div className="h6-testimonial-author-wrapper">
                                                        <div className="testimonial-author">
                                                            <div className="author-inner">
                                                                <div className="author-img">
                                                                    <img src="/assets/images/testimonial/9.png" alt="" />
                                                                </div>
                                                                <div className="author-header">
                                                                    <h4 className="title">Guy Hawkins</h4>
                                                                    <span className="designation">Managing Partner, Wilson & Co. Enterprises</span>
                                                                </div>
                                                            </div>
                                                        </div>
                                                        <div className="star-ratings">
                                                            <div className="fill-ratings" style={{ "width": "100%" }}>
                                                                <span>â˜…â˜…â˜…â˜…â˜…</span>
                                                            </div>
                                                            <div className="empty-ratings">
                                                                <span>â˜…â˜…â˜…â˜…â˜…</span>
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <div className="desc">
                                                        <p>â€œWe were pleased with Dawki Infotechâ€™s professionalism and timely delivery. Their
                                                            technical expertise is commendable. One area for improvement is providing clearer
                                                            timelines when unexpected challenges arise. Transparency in such cases would strengthen
                                                            trust even further. A solid partner for IT solutions.â€</p>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                        </div>
                    </div>

                    <div className="bg-shape-1">
                        <img src="/assets/images/shape/pattern-2.svg" alt="" />
                    </div>
                    <div className="bg-shape-2">
                        <img src="/assets/images/shape/pattern-3.svg" alt="" />
                    </div>
                </section>
                {/* end: Testimonial Section */}


                {/* start: Pricing Section */}
                <section className="h10-pricing section-gap">
                    <div className="container">
                        <div className="row">
                            <div className="col-12">
                                <div className="sec-heading style-3 sec-heading-centered">
                                    <span className="sub-title wow fadeInUp" data-wow-delay=".3s"><i className="tji-box"></i>Our PRICING
                                        PLAN</span>
                                    <h2 className="sec-title text-anim">Our Pricing Plan.</h2>
                                </div>
                            </div>
                        </div>
                        <div className="row row-gap-4">
                            <div className="col-xl-4 col-md-6">
                                <div className="pricing-box h10-pricing-box wow fadeInUp" data-wow-delay=".5s">
                                    <div className="pricing-header">
                                        <h4 className="package-name">Basic Plan</h4>
                                        <div className="package-desc">
                                            <p>Essential Search Engine Optimization Services</p>
                                        </div>
                                        {/* <div className="package-price">
                                            <span className="package-currency">$</span>
                                            <span className="price-number">99</span>
                                            <span className="package-period">/per month</span>
                                        </div> */}
                                    </div>
                                    <div className="pricing-body">
                                        <div className="list-items h10-pricing-list">
                                            <div className="title-wrapper">
                                                <h5 className="title">Features</h5>
                                                <p className="desc">Includes:</p>
                                            </div>
                                            <ul>
                                                <li><i className="tji-list"></i>Access to core services</li>
                                                <li><i className="tji-list"></i>Limited customer support (email)</li>
                                                <li><i className="tji-list"></i>1 project per month</li>
                                                <li><i className="tji-list"></i>Basic reporting and analytics</li>
                                                <li><i className="tji-list"></i>Standard templates and tools</li>
                                                <li><i className="tji-list"></i>Basic performance tracking</li>
                                            </ul>
                                        </div>
                                        <div className="pricing-btn">
                                            <Link className="text-btn" href="/contact">
                                                <span className="btn-text"><span>Chose Plan</span></span>
                                                <span className="btn-icon"><i className="tji-arrow-right-long"></i></span>
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="col-xl-4 col-md-6">
                                <div className="pricing-box h10-pricing-box active wow fadeInUp" data-wow-delay=".7s">
                                    <div className="pricing-header">
                                        <div className="pricing-badge">
                                            <i className="tji-star-2"></i> <span>Popular</span>
                                        </div>
                                        <h4 className="package-name">Standard Plan</h4>
                                        <div className="package-desc">
                                            <p>Complete Business Solutions</p>
                                        </div>
                                        {/* <div className="package-price">
                                            <span className="package-currency">$</span>
                                            <span className="price-number">249</span>
                                            <span className="package-period">/per month</span>
                                        </div> */}
                                    </div>
                                    <div className="pricing-body">
                                        <div className="list-items">
                                            <div className="title-wrapper">
                                                <h5 className="title">Features</h5>
                                                <p className="desc">Includes all Basic plan and Plus:</p>
                                            </div>
                                            <ul>
                                                <li><i className="tji-list"></i>All features in Basic Plan</li>
                                                <li><i className="tji-list"></i>Priority customer support</li>
                                                <li><i className="tji-list"></i>Up to 3 projects per month</li>
                                                <li><i className="tji-list"></i>Monthly performance reviews</li>
                                                <li><i className="tji-list"></i>Collaboration tools for team</li>
                                                <li><i className="tji-list"></i>Custom templates</li>
                                            </ul>
                                        </div>
                                        <div className="pricing-btn">
                                            <Link className="text-btn" href="/contact">
                                                <span className="btn-text"><span>Chose Plan</span></span>
                                                <span className="btn-icon"><i className="tji-arrow-right-long"></i></span>
                                            </Link>
                                        </div>
                                    </div>


                                </div>
                            </div>
                            <div className="col-xl-4 col-md-6">
                                <div className="pricing-box h10-pricing-box wow fadeInUp" data-wow-delay=".9s">
                                    <div className="pricing-header">
                                        <h4 className="package-name">Premium Plan</h4>
                                        <div className="package-desc">
                                            <p>Advanced Business Services</p>
                                        </div>
                                        {/* <div className="package-price">
                                            <span className="package-currency">$</span>
                                            <span className="price-number">499</span>
                                            <span className="package-period">/per month</span>
                                        </div> */}

                                    </div>
                                    <div className="pricing-body">
                                        <div className="list-items">
                                            <div className="title-wrapper">
                                                <h5 className="title">Features</h5>
                                                <p className="desc">Includes all Standard plan and Plus:</p>
                                            </div>
                                            <ul>
                                                <li><i className="tji-list"></i>All features in Standard Plan</li>
                                                <li><i className="tji-list"></i>Dedicated account manager</li>
                                                <li><i className="tji-list"></i>Tailored strategy sessions</li>
                                                <li><i className="tji-list"></i>Quarterly performance audits</li>
                                                <li><i className="tji-list"></i>Priority support</li>
                                                <li><i className="tji-list"></i>24/7 emergency service</li>
                                            </ul>
                                        </div>
                                        <div className="pricing-btn">
                                            <Link className="text-btn" href="/contact">
                                                <span className="btn-text"><span>Chose Plan</span></span>
                                                <span className="btn-icon"><i className="tji-arrow-right-long"></i></span>
                                            </Link>
                                        </div>
                                    </div>

                                </div>
                            </div>
                        </div>
                    </div>

                </section>
                {/* end: Pricing Section */}


                {/* start: Contact Section */}
                <section className="tj-contact-section h4-contact-section section-gap section-gap-x">
                    <div className="container">
                        <div className="row">
                            <div className="col-lg-6">
                                <div className="contact-form style-3 wow fadeInUp" data-wow-delay=".4s">
                                    <div className="sec-heading style-4">
                                        <span className="sub-title"><i className="tji-box"></i>Get in Touch</span>
                                        <h2 className="sec-title title-anim">Drop us a Line Here.</h2>
                                    </div>
                                    <form id="contact-form-3">
                                        <div className="row wow fadeInUp" data-wow-delay=".5s">
                                            <div className="col-sm-6">
                                                <div className="form-input">
                                                    <label className="cf-label">Full Name *</label>
                                                    <input type="text" name="cfName3" />
                                                </div>
                                            </div>
                                            <div className="col-sm-6">
                                                <div className="form-input">
                                                    <label className="cf-label">Email Address *</label>
                                                    <input type="email" name="cfEmail3" />
                                                </div>
                                            </div>
                                            <div className="col-sm-6">
                                                <div className="form-input">
                                                    <label className="cf-label">Phone number *</label>
                                                    <input type="tel" name="cfPhone3" />
                                                </div>
                                            </div>
                                            <div className="col-sm-6">
                                                <div className="form-input">
                                                    <div className="tj-nice-select-box">
                                                        <div className="tj-select">
                                                            <label className="cf-label">Chose a option</label>
                                                            <select name="cfSubject3">
                                                                <option value="1">Business Strategy</option>
                                                                <option value="2">Customer Experience</option>
                                                                <option value="3">Sustainability and ESG</option>
                                                                <option value="4">Training and Development</option>
                                                                <option value="5">IT Support & Maintenance</option>
                                                                <option value="6">Marketing Strategy</option>
                                                            </select>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="col-sm-12">
                                                <div className="form-input message-input">
                                                    <label className="cf-label">Message here... *</label>
                                                    <textarea name="cfMessage3" id="message"></textarea>
                                                </div>
                                            </div>
                                            <div className="submit-btn">
                                                <button className="tj-primary-btn" type="submit">
                                                    <span className="btn-text"><span>Send Message</span></span>
                                                    <span className="btn-icon"><i className="tji-arrow-right-long"></i></span>
                                                </button>
                                            </div>
                                        </div>
                                    </form>
                                </div>
                            </div>
                            <div className="col-lg-6">
                                <div className="testimonial-wrapper-3 wow fadeInUp" data-wow-delay=".5s">

                                    <div className="swiper testimonial-slider-2 h4-testimonial">
                                        <div className="about-content-area  h6-about-content  style-1 wow fadeInLeft" data-wow-delay=".2s">
                                            <div className="sec-heading style-2 style-6">
                                                <h2 className="sec-title title-anim">Driving Innovation for Smarter, Stronger, and Sustainable Growth
                                                </h2>
                                                <p className="desc  wow fadeInUp" data-wow-delay=".8s">We combine data-driven insights with cutting-edge strategies to help businesses optimize performance, enhance customer experiences, and achieve measurable success.</p>
                                            </div>
                                            <div className="h6-about-funfact-wrapper">
                                                <div className="h6-about-funfact">
                                                    <div className="countup-item">
                                                        <div className="inline-content">
                                                            <span className="odometer countup-number" data-count="500"></span>
                                                            <span className="count-plus">+</span>
                                                        </div>
                                                        <span className="count-text">Successful Projects Delivered Globally.</span>
                                                    </div>
                                                    <div className="countup-item">
                                                        <div className="inline-content">
                                                            <span className="odometer countup-number" data-count="3"></span>
                                                            <span className="count-plus">X</span>
                                                        </div>
                                                        <span className="count-text">Faster Business Growth with Our Solutions.</span>
                                                    </div>

                                                </div>
                                                <div className="h6-about-funfact-shape">
                                                    <img src="/assets/images/shape/about-counter-shape-blur.svg" alt="" />
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            {/* kjhkj */}
                        </div>
                    </div>
                    <div className="bg-shape-1">
                        <img src="/assets/images/shape/pattern-2.svg" alt="" />
                    </div>
                    <div className="bg-shape-2">
                        <img src="/assets/images/shape/pattern-3.svg" alt="" />
                    </div>
                </section>
                {/* end: Contact Section */}


                <section className="tj-blog-section section-gap slidebar-stickiy-container">
                    <div className="container">
                        <div className="row">
                            <div className="col-lg-12">
                                <h3 className="wow fadeInUp" data-wow-delay=".3s">Frequently asked questions</h3>
                                <div className="accordion tj-faq style-2" id="faqOne">
                                    <div className="accordion-item active wow fadeInUp" data-wow-delay=".3s">
                                        <button className=" faq-title" type="button" data-bs-toggle="collapse" data-bs-target="#faq-1"
                                            aria-expanded="true">What is an AI agent, and how does it benefit businesses?</button>
                                        <div id="faq-1" className="collapse show" data-bs-parent="#faqOne">
                                            <div className="accordion-body faq-text">
                                                <p>An AI agent is an intelligent system that can understand data, make decisions, take actions, and learn over time. Businesses use AI agents to automate tasks, improve efficiency, lower costs, and enhance customer experiences.
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="accordion-item wow fadeInUp" data-wow-delay=".3s">
                                        <button className="faq-title collapsed" type="button" data-bs-toggle="collapse"
                                            data-bs-target="#faq-2" aria-expanded="false">What types of AI agents does Dawki Infotech develop?</button>
                                        <div id="faq-2" className="collapse" data-bs-parent="#faqOne">
                                            <div className="accordion-body faq-text">
                                                <p>We build conversational agents, customer support bots, sales agents, analytics agents, workflow automation agents, research agents, and customized multi-agent systems for diverse industries.</p>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="accordion-item wow fadeInUp" data-wow-delay=".3s">
                                        <button className="faq-title collapsed" type="button" data-bs-toggle="collapse"
                                            data-bs-target="#faq-3" aria-expanded="false">Can AI agents be integrated with our existing tools and software?</button>
                                        <div id="faq-3" className="collapse" data-bs-parent="#faqOne">
                                            <div className="accordion-body faq-text">
                                                <p>Yes. We design agents that integrate seamlessly with your CRM, ERP, websites, apps, communication platforms, third-party tools, and internal systems.
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="accordion-item wow fadeInUp" data-wow-delay=".3s">
                                        <button className="faq-title collapsed" type="button" data-bs-toggle="collapse"
                                            data-bs-target="#faq-4" aria-expanded="false">Are AI agents suitable for small and medium-sized businesses?</button>
                                        <div id="faq-4" className="collapse" data-bs-parent="#faqOne">
                                            <div className="accordion-body faq-text">
                                                <p>Absolutely. AI agents can automate manual processes, reduce labor costs, and improve customer serviceâ€”making them highly beneficial for SMEs.
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="accordion-item wow fadeInUp" data-wow-delay=".3s">
                                        <button className="faq-title collapsed" type="button" data-bs-toggle="collapse"
                                            data-bs-target="#faq-5" aria-expanded="false">How long does it take to develop a custom AI agent?</button>
                                        <div id="faq-5" className="collapse" data-bs-parent="#faqOne">
                                            <div className="accordion-body faq-text">
                                                <p>Depending on complexity, development timelines generally range from 4â€“10 weeks. Larger multi-agent systems may require additional time.
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="accordion-item wow fadeInUp" data-wow-delay=".3s">
                                        <button className="faq-title collapsed" type="button" data-bs-toggle="collapse"
                                            data-bs-target="#faq-6" aria-expanded="false">Do your AI agents support multiple languages?</button>
                                        <div id="faq-6" className="collapse" data-bs-parent="#faqOne">
                                            <div className="accordion-body faq-text">
                                                <p>Yes. We can build multilingual agents capable of understanding and responding in various languages to support global customer bases.
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="accordion-item wow fadeInUp" data-wow-delay=".3s">
                                        <button className="faq-title collapsed" type="button" data-bs-toggle="collapse"
                                            data-bs-target="#faq-7" aria-expanded="false">Is the data handled by AI agents secure?</button>
                                        <div id="faq-7" className="collapse" data-bs-parent="#faqOne">
                                            <div className="accordion-body faq-text">
                                                <p>We follow strict security protocols, data governance standards, and industry best practices to ensure all data processed by AI agents remains protected and compliant.
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="accordion-item wow fadeInUp" data-wow-delay=".3s">
                                        <button className="faq-title collapsed" type="button" data-bs-toggle="collapse"
                                            data-bs-target="#faq-8" aria-expanded="false">Can AI agents learn and improve over time?</button>
                                        <div id="faq-8" className="collapse" data-bs-parent="#faqOne">
                                            <div className="accordion-body faq-text">
                                                <p>Yes. Our agents are built with machine learning capabilities, allowing them to adapt, improve accuracy, and optimize performance with ongoing training and real-time feedback.
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>


                {/* start: Cta Section */}
                <section className="tj-cta-section">
                    <div className="container">
                        <div className="row">
                            <div className="col-12">
                                <div className="cta-area">
                                    <div className="cta-content">
                                        <h2 className="title title-anim">Let’s Build Future Together.</h2>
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
            </main>
        </FrontendLayout >
    );
}