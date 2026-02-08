import { Head, Link } from '@inertiajs/react';
import FrontendLayout from '@/layouts/FrontendLayout';
import { useEffect } from 'react';

export default function FAQ() {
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

    return (
        <FrontendLayout>
            <Head title="FAQ - Frequently Asked Questions" />

            {/* Breadcrumb Section */}
            <section className="tj-page-header section-gap-x" data-bg-image="/assets/images/bg/pheader-bg.webp">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-12">
                            <div className="tj-page-header-content text-center">
                                <h1 className="tj-page-title">FAQ</h1>
                                <div className="tj-page-link">
                                    <span><i className="tji-home"></i></span>
                                    <span>
                                        <Link href="/">Home</Link>
                                    </span>
                                    <span><i className="tji-arrow-right"></i></span>
                                    <span>Faq</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="page-header-overlay" data-bg-image="/assets/images/shape/pheader-overlay.webp"></div>
            </section>

            {/* start: Faq Section */}
            <section className="tj-faq-section section-gap">
                <div className="container">
                    <div className="row justify-content-between">
                        <div className="col-lg-6">
                            <div className="faq-img-area wow fadeInLeft" data-wow-delay=".1s">
                                <div className="faq-img">
                                    <img src="/assets/images/faq/faq.webp" alt="FAQ" />
                                    <h2 className="title title-anim">Need Help? Start Here...</h2>
                                </div>
                                <div className="box-area">
                                    <div className="call-box wow fadeInUp" data-wow-delay=".3s">
                                        <h4 className="title">Get Started Free Call?</h4>
                                        <span className="call-icon">
                                            <i className="tji-phone"></i>
                                        </span>
                                        <a className="number" href="tel:8076096255">
                                            <span>+91 807 609 6255</span>
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-6">
                            <div className="accordion tj-faq style-2" id="faqTwo">
                                <div className="accordion-item active wow fadeInUp" data-wow-delay=".3s">
                                    <button
                                        className="faq-title"
                                        type="button"
                                        data-bs-toggle="collapse"
                                        data-bs-target="#faqTwo-1"
                                        aria-expanded="true"
                                    >
                                        What services does Dawki Infotech offer to clients?
                                    </button>
                                    <div id="faqTwo-1" className="collapse show" data-bs-parent="#faqTwo">
                                        <div className="accordion-body faq-text">
                                            <p>
                                                Dawki Infotech offers a comprehensive range of services including Custom Software Development, 
                                                Web Application Development, Mobile App Development, Cloud Services, AI Strategy Consulting, 
                                                Digital Marketing Services, and more. We deliver end-to-end tech solutions that simplify 
                                                digital transformation for fast-growing enterprises.
                                            </p>
                                        </div>
                                    </div>
                                </div>
                                <div className="accordion-item wow fadeInUp" data-wow-delay=".3s">
                                    <button
                                        className="faq-title collapsed"
                                        type="button"
                                        data-bs-toggle="collapse"
                                        data-bs-target="#faqTwo-2"
                                        aria-expanded="false"
                                    >
                                        How do I get started with Dawki Infotech?
                                    </button>
                                    <div id="faqTwo-2" className="collapse" data-bs-parent="#faqTwo">
                                        <div className="accordion-body faq-text">
                                            <p>
                                                Getting started is easy! Simply reach out to us through our contact form or give us a call at 
                                                +91 807 609 6255, and we'll schedule a consultation to discuss your project and how we can best 
                                                assist you. Our team keeps you informed throughout the process, ensuring quality control and 
                                                timely delivery.
                                            </p>
                                        </div>
                                    </div>
                                </div>
                                <div className="accordion-item wow fadeInUp" data-wow-delay=".3s">
                                    <button
                                        className="faq-title collapsed"
                                        type="button"
                                        data-bs-toggle="collapse"
                                        data-bs-target="#faqTwo-3"
                                        aria-expanded="false"
                                    >
                                        How do you ensure the success of a project?
                                    </button>
                                    <div id="faqTwo-3" className="collapse" data-bs-parent="#faqTwo">
                                        <div className="accordion-body faq-text">
                                            <p>
                                                We ensure project success through our proven methodology that includes detailed planning, 
                                                regular communication, agile development practices, quality assurance testing, and continuous 
                                                client feedback. Our experienced team follows industry best practices and maintains transparency 
                                                throughout the development lifecycle.
                                            </p>
                                        </div>
                                    </div>
                                </div>
                                <div className="accordion-item wow fadeInUp" data-wow-delay=".3s">
                                    <button
                                        className="faq-title collapsed"
                                        type="button"
                                        data-bs-toggle="collapse"
                                        data-bs-target="#faqTwo-4"
                                        aria-expanded="false"
                                    >
                                        How long will it take to complete my project?
                                    </button>
                                    <div id="faqTwo-4" className="collapse" data-bs-parent="#faqTwo">
                                        <div className="accordion-body faq-text">
                                            <p>
                                                Project timelines vary depending on the scope, complexity, and requirements. During our initial 
                                                consultation, we'll provide you with a detailed timeline based on your specific needs. We work 
                                                efficiently to deliver high-quality solutions within agreed deadlines while maintaining flexibility 
                                                to accommodate changes.
                                            </p>
                                        </div>
                                    </div>
                                </div>
                                <div className="accordion-item wow fadeInUp" data-wow-delay=".3s">
                                    <button
                                        className="faq-title collapsed"
                                        type="button"
                                        data-bs-toggle="collapse"
                                        data-bs-target="#faqTwo-5"
                                        aria-expanded="false"
                                    >
                                        Can I track the progress of my project?
                                    </button>
                                    <div id="faqTwo-5" className="collapse" data-bs-parent="#faqTwo">
                                        <div className="accordion-body faq-text">
                                            <p>
                                                Absolutely! We provide regular updates and progress reports throughout the project lifecycle. 
                                                You'll have access to project management tools, scheduled meetings, and direct communication 
                                                with your dedicated project manager to track milestones and deliverables in real-time.
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            {/* end: Faq Section */}

            {/* start: Faq Section */}
            <section className="tj-faq-section section-gap section-separator">
                <div className="container">
                    <div className="row">
                        <div className="col-12">
                            <div className="sec-heading text-center">
                                <span className="sub-title wow fadeInUp" data-wow-delay=".1s">
                                    <i className="tji-box"></i>Common Questions
                                </span>
                                <h2 className="sec-title title-anim">
                                    Need <span>Help?</span> Start Here...
                                </h2>
                            </div>
                        </div>
                        <div className="row justify-content-center">
                            <div className="col-lg-8">
                                <div className="accordion tj-faq" id="faqOne">
                                    <div className="accordion-item active wow fadeInUp" data-wow-delay=".3s">
                                        <button
                                            className="faq-title"
                                            type="button"
                                            data-bs-toggle="collapse"
                                            data-bs-target="#faq-1"
                                            aria-expanded="true"
                                        >
                                            What industries do you serve?
                                        </button>
                                        <div id="faq-1" className="collapse show" data-bs-parent="#faqOne">
                                            <div className="accordion-body faq-text">
                                                <p>
                                                    We serve a wide range of industries including Healthcare, eLearning, Real Estate, 
                                                    Financial Services, Hospitality (Hotels & Restaurants), and Performance Management. 
                                                    Our solutions are tailored to meet the specific needs and challenges of each industry.
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="accordion-item wow fadeInUp" data-wow-delay=".3s">
                                        <button
                                            className="faq-title collapsed"
                                            type="button"
                                            data-bs-toggle="collapse"
                                            data-bs-target="#faq-2"
                                            aria-expanded="false"
                                        >
                                            Do you provide ongoing support and maintenance?
                                        </button>
                                        <div id="faq-2" className="collapse" data-bs-parent="#faqOne">
                                            <div className="accordion-body faq-text">
                                                <p>
                                                    Yes, we offer comprehensive support and maintenance services to ensure your applications 
                                                    run smoothly. Our support packages include bug fixes, security updates, performance 
                                                    optimization, feature enhancements, and 24/7 technical assistance.
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="accordion-item wow fadeInUp" data-wow-delay=".3s">
                                        <button
                                            className="faq-title collapsed"
                                            type="button"
                                            data-bs-toggle="collapse"
                                            data-bs-target="#faq-3"
                                            aria-expanded="false"
                                        >
                                            What technologies and frameworks do you use?
                                        </button>
                                        <div id="faq-3" className="collapse" data-bs-parent="#faqOne">
                                            <div className="accordion-body faq-text">
                                                <p>
                                                    We work with modern technologies and frameworks including React, Laravel, Node.js, 
                                                    Python, AWS, Azure, Docker, Kubernetes, and more. We choose the best technology stack 
                                                    based on your project requirements to ensure scalability, performance, and maintainability.
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="accordion-item wow fadeInUp" data-wow-delay=".3s">
                                        <button
                                            className="faq-title collapsed"
                                            type="button"
                                            data-bs-toggle="collapse"
                                            data-bs-target="#faq-4"
                                            aria-expanded="false"
                                        >
                                            Can you work with our existing team?
                                        </button>
                                        <div id="faq-4" className="collapse" data-bs-parent="#faqOne">
                                            <div className="accordion-body faq-text">
                                                <p>
                                                    Absolutely! We offer team extension and staff augmentation services. Our developers 
                                                    can seamlessly integrate with your existing team, working alongside them to accelerate 
                                                    development and bring additional expertise to your projects.
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="accordion-item wow fadeInUp" data-wow-delay=".3s">
                                        <button
                                            className="faq-title collapsed"
                                            type="button"
                                            data-bs-toggle="collapse"
                                            data-bs-target="#faq-5"
                                            aria-expanded="false"
                                        >
                                            What is your pricing model?
                                        </button>
                                        <div id="faq-5" className="collapse" data-bs-parent="#faqOne">
                                            <div className="accordion-body faq-text">
                                                <p>
                                                    We offer flexible pricing models including fixed-price projects, time and materials, 
                                                    and dedicated team models. Pricing depends on project scope, complexity, and requirements. 
                                                    Contact us for a detailed quote tailored to your specific needs.
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            {/* end: Faq Section */}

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
