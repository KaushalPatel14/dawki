import { Head, Link } from '@inertiajs/react';
import React from 'react';
import FrontendLayout from '@/layouts/FrontendLayout';

const About: React.FC = () => {
    const [activeIndex, setActiveIndex] = React.useState<number>(0);
    React.useEffect(() => {
        // Handle data-bg-image
        const bgSelector = document.querySelectorAll("[data-bg-image]");
        bgSelector.forEach((element) => {
            const el = element as HTMLElement;
            const bgImage = el.getAttribute("data-bg-image");
            if (bgImage) {
                el.style.backgroundImage = `url(${bgImage})`;
            }
        });

        const progressContainers = document.querySelectorAll(".tj-progress");

        if (progressContainers?.length) {
            progressContainers.forEach(progressContainer => {
                const targetedProgressBar =
                    progressContainer.querySelector(".tj-progress-bar") as HTMLElement;
                const completedPercent =
                    parseInt(targetedProgressBar?.getAttribute("data-percent") || "0", 10);

                // Trigger animation when the element comes into view
                const observer = new IntersectionObserver(
                    entries => {
                        entries.forEach(entry => {
                            if (entry.isIntersecting) {
                                // Animate the progress bar
                                if (targetedProgressBar) {
                                    targetedProgressBar.style.transition = "width 2s ease-out";
                                    targetedProgressBar.style.width = `${completedPercent}%`;
                                }

                                // Animate the percentage text
                                const percentageText = progressContainer.querySelector(
                                    ".tj-progress-percent"
                                );
                                if (percentageText) {
                                    let currentPercent = 0;
                                    const percentageTextEl = percentageText as HTMLElement;

                                    // Only animate if not already animated/showing
                                    if (percentageText.textContent === "0%" || percentageText.textContent !== `${completedPercent}%`) {
                                        const interval = setInterval(() => {
                                            currentPercent++;
                                            percentageTextEl.textContent = `${currentPercent}%`;

                                            if (currentPercent >= completedPercent) {
                                                clearInterval(interval); // Stop the animation
                                            }
                                        }, 15); // Adjust the interval for animation speed
                                    }
                                }
                            }
                        });
                    },
                    {
                        root: null, // Observing the viewport
                        threshold: [0.3, 0.9], // Progress triggers based on visibility
                    }
                );
                observer.observe(progressContainer);
            });
        }

        // Initialize Swiper for Client Slider (Marquee)
        const Swiper = (window as any).Swiper;
        if (Swiper && document.querySelector('.client-slider-1')) {
            const swiperInstance = new Swiper('.client-slider-1', {
                slidesPerView: 5,
                spaceBetween: 30,
                loop: true,
                speed: 6000,
                autoplay: {
                    delay: 0,
                    disableOnInteraction: false,
                },
                breakpoints: {
                    0: {
                        slidesPerView: 2,
                    },
                    576: {
                        slidesPerView: 3,
                    },
                    768: {
                        slidesPerView: 4,
                    },
                    992: {
                        slidesPerView: 5,
                    },
                    1200: {
                        slidesPerView: 6,
                    },
                },
            });

            // Force linear easing for continuous effect
            const wrapper = document.querySelector('.client-slider-1 .swiper-wrapper') as HTMLElement;
            if (wrapper) {
                wrapper.style.transitionTimingFunction = 'linear';
            }
        }

    }, []);

    return (
        <FrontendLayout>
            <Head title="About Us | Dawki Infotech" />
            <main id="primary" className="site-main">

                <div className="space-for-header"></div>
                {/* start: Breadcrumb Section */}
                <section className="tj-page-header section-gap-x" data-bg-image="assets/images/bg/3.jpg">
                    <div className="container">
                        <div className="row">
                            <div className="col-lg-12">
                                <div className="tj-page-header-content text-center">
                                    <h1 className="tj-page-title">About Us</h1>
                                    <div className="tj-page-link">
                                        <span><i className="tji-home"></i></span>
                                        <span>
                                            <a href="index.html">Home</a>
                                        </span>
                                        <span><i className="tji-arrow-right"></i></span>
                                        <span>
                                            <span>About Us</span>
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="page-header-overlay" data-bg-image="assets/images/shape/pheader-overlay.webp"></div>
                </section>
                {/* end: Breadcrumb Section */}

                {/* start: Choose Section */}
                <section id="choose" className="tj-choose-section section-gap">
                    <div className="container">
                        <div className="row">
                            <div className="col-12">
                                <div className="sec-heading-wrap">
                                    <span className="sub-title wow fadeInUp" data-wow-delay=".3s"><i className="tji-box"></i>Choose the
                                        Best</span>
                                    <div className="heading-wrap-content">
                                        <div className="sec-heading">
                                            <h2 className="sec-title"><strong className="gradient-text-blue">Empowering Business</strong> <strong>with
                                                Expertise.</strong></h2>
                                        </div>
                                        <div className="btn-wrap wow fadeInUp" data-wow-delay=".6s">
                                            <a className="tj-primary-btn" href="contact.html">
                                                <span className="btn-text"><span>Request a Call</span></span>
                                                <span className="btn-icon"><i className="tji-arrow-right-long"></i></span>
                                            </a>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="row row-gap-4 rightSwipeWrap">
                            <div className="col-lg-4">
                                <div className="choose-box right-swipe">
                                    <div className="choose-content">
                                        <div className="choose-icon">
                                            <i className="tji-innovative"></i>
                                        </div>
                                        <h4 className="title gradient-text">Innovative Solutions</h4>
                                        <p className="desc">We stay ahead of the curve, leveraging cutting-edge technologies and strategies to
                                            keep you competitive in a marketplace.</p>
                                    </div>
                                </div>
                            </div>
                            <div className="col-lg-4">
                                <div className="choose-box right-swipe">
                                    <div className="choose-content">
                                        <div className="choose-icon">
                                            <i className="tji-award"></i>
                                        </div>
                                        <h4 className="title gradient-text">Award-Winning</h4>
                                        <p className="desc">Recognized by industry leaders, our award-winning team has a proven record of
                                            delivering
                                            excellence across projects.</p>
                                    </div>
                                </div>
                            </div>
                            <div className="col-lg-4">
                                <div className="choose-box right-swipe">
                                    <div className="choose-content">
                                        <div className="choose-icon">
                                            <i className="tji-support"></i>
                                        </div>
                                        <h4 className="title gradient-text">Expert Team</h4>
                                        <p className="desc">Our team is always available to address your concerns, providing quick and effective
                                            solution to keep your business.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
                {/* end: Choose Section */}

                {/* start: About Section */}
                <section className="tj-about-section-2 section-gap section-gap-x">
                    <div className="container">
                        <div className="row">
                            <div className="col-xl-6 col-lg-6 order-lg-1 order-2">
                                <div className="about-img-area style-2 wow fadeInLeft" data-wow-delay=".3s">
                                    <div className="about-img overflow-hidden">
                                        <img data-speed=".8" src="assets/images/about/about-5.webp" alt="" />
                                    </div>
                                    <div className="box-area style-2">
                                        <div className="progress-box wow fadeInUp" data-wow-delay=".3s">
                                            <h4 className="title">Business Progress</h4>
                                            <ul className="tj-progress-list">
                                                <li>
                                                    <h6 className="tj-progress-title">Revenue</h6>
                                                    <div className="tj-progress">
                                                        <span className="tj-progress-percent">82%</span>
                                                        <div className="tj-progress-bar" data-percent="82">
                                                        </div>
                                                    </div>
                                                </li>
                                                <li>
                                                    <h6 className="tj-progress-title">Satisfaction</h6>
                                                    <div className="tj-progress">
                                                        <span className="tj-progress-percent">90%</span>
                                                        <div className="tj-progress-bar" data-percent="90">
                                                        </div>
                                                    </div>
                                                </li>
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="col-xl-6 col-lg-6 order-lg-2 order-1">
                                <div className="about-content-area">
                                    <div className="sec-heading">
                                        <span className="sub-title wow fadeInUp" data-wow-delay=".3s"><i className="tji-box"></i>Get to Know
                                            Us</span>
                                        <h2 className="sec-title title-anim">Driving Innovation and Excellence for Sustainable Corporate Success
                                            <span>Worldwide.</span>
                                        </h2>
                                    </div>
                                </div>
                                <div className="about-bottom-area">
                                    <div className="mission-vision-box wow fadeInLeft" data-wow-delay=".5s">
                                        <h4 className="title">Our Mission</h4>
                                        <p className="desc">Our mission is empower businesses through innovate best solution, exceptional
                                            service.
                                        </p>
                                        <ul className="list-items">
                                            <li><i className="tji-list"></i>Innovation & Excellence</li>
                                            <li><i className="tji-list"></i>Exceptional Customer</li>
                                            <li><i className="tji-list"></i>Business Growth</li>
                                        </ul>
                                    </div>
                                    <div className="mission-vision-box wow fadeInRight" data-wow-delay=".5s">
                                        <h4 className="title">Our Vision</h4>
                                        <p className="desc">Our vision is to become a global leader in providing transformative business
                                            solutions.
                                        </p>
                                        <ul className="list-items">
                                            <li><i className="tji-list"></i>Global Leadership</li>
                                            <li><i className="tji-list"></i>Transformative Impact</li>
                                            <li><i className="tji-list"></i>Sustainable Success</li>
                                        </ul>
                                    </div>
                                </div>
                                <div className="about-btn-area wow fadeInUp" data-wow-delay=".6s">
                                    <a className="tj-primary-btn" href="about.html">
                                        <span className="btn-text"><span>Learn More About Us</span></span>
                                        <span className="btn-icon"><i className="tji-arrow-right-long"></i></span>
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="bg-shape-1">
                        <img src="assets/images/shape/pattern-2.svg" alt="" />
                    </div>
                    <div className="bg-shape-2">
                        <img src="assets/images/shape/pattern-3.svg" alt="" />
                    </div>
                </section>
                {/* end: About Section */}

                {/* start: Client Section */}
                <section className="tj-client-section client-section-gap-2 wow fadeInUp" data-wow-delay=".4s">
                    <div className="container-fluid client-container">
                        <div className="row">
                            <div className="col-12">
                                <div className="client-content">
                                    <h5 className="sec-title">From Emerging Startups to Industry Leaders,

                                        <span className="client-numbers">We Drive</span>
                                        <span className="client-text">Digital Innovation</span>
                                    </h5>
                                </div>
                                <div className="swiper client-slider client-slider-1">
                                    <div className="swiper-wrapper">
                                        <div className="swiper-slide client-item">
                                            <div className="client-logo" style={{ backgroundColor: "rgb(254, 254, 255)" }}>
                                                <img src="assets/images/clients_logo/3.jpg" alt="" />
                                            </div>
                                        </div>
                                        <div className="swiper-slide client-item">
                                            <div className="client-logo" style={{ backgroundColor: "rgb(254, 254, 255)" }}>
                                                <img src="assets/images/clients_logo/6.jpg" alt="" />
                                            </div>
                                        </div>
                                        <div className="swiper-slide client-item">
                                            <div className="client-logo" style={{ backgroundColor: "rgb(254, 254, 255)" }}>
                                                <img src="assets/images/clients_logo/7.jpg" alt="" />
                                            </div>
                                        </div>
                                        <div className="swiper-slide client-item">
                                            <div className="client-logo" style={{ backgroundColor: "rgb(254, 254, 255)" }}>
                                                <img src="assets/images/clients_logo/10.jpg" alt="" />
                                            </div>
                                        </div>
                                        <div className="swiper-slide client-item">
                                            <div className="client-logo" style={{ backgroundColor: "rgb(254, 254, 255)" }}>
                                                <img src="assets/images/clients_logo/11.jpg" alt="" />
                                            </div>
                                        </div>
                                        <div className="swiper-slide client-item">
                                            <div className="client-logo" style={{ backgroundColor: "rgb(254, 254, 255)" }}>
                                                <img src="assets/images/clients_logo/12.jpg" alt="" />
                                            </div>
                                        </div>
                                        <div className="swiper-slide client-item">
                                            <div className="client-logo" style={{ backgroundColor: "rgb(254, 254, 255)" }}>
                                                <img src="assets/images/clients_logo/13.jpg" alt="" />
                                            </div>
                                        </div>
                                        <div className="swiper-slide client-item">
                                            <div className="client-logo" style={{ backgroundColor: "rgb(254, 254, 255)" }}>
                                                <img src="assets/images/clients_logo/15.jpg" alt="" />
                                            </div>
                                        </div>
                                        <div className="swiper-slide client-item">
                                            <div className="client-logo" style={{ backgroundColor: "rgb(254, 254, 255)" }}>
                                                <img src="assets/images/clients_logo/17.jpg" alt="" />
                                            </div>
                                        </div>
                                        <div className="swiper-slide client-item">
                                            <div className="client-logo" style={{ backgroundColor: "rgb(254, 254, 255)" }}>
                                                <img src="assets/images/clients_logo/19.jpg" alt="" />
                                            </div>
                                        </div>
                                        <div className="swiper-slide client-item">
                                            <div className="client-logo" style={{ backgroundColor: "rgb(254, 254, 255)" }}>
                                                <img src="assets/images/clients_logo/20.jpg" alt="" />
                                            </div>
                                        </div>
                                        <div className="swiper-slide client-item">
                                            <div className="client-logo" style={{ backgroundColor: "rgb(254, 254, 255)" }}>
                                                <img src="assets/images/clients_logo/21.jpg" alt="" />
                                            </div>
                                        </div>
                                        <div className="swiper-slide client-item">
                                            <div className="client-logo" style={{ backgroundColor: "rgb(254, 254, 255)" }}>
                                                <img src="assets/images/clients_logo/22.jpg" alt="" />
                                            </div>
                                        </div>
                                        <div className="swiper-slide client-item">
                                            <div className="client-logo" style={{ backgroundColor: "rgb(254, 254, 255)" }}>
                                                <img src="assets/images/clients_logo/25.jpg" alt="" />
                                            </div>
                                        </div>
                                        <div className="swiper-slide client-item">
                                            <div className="client-logo" style={{ backgroundColor: "rgb(254, 254, 255)" }}>
                                                <img src="assets/images/clients_logo/27.jpg" alt="" />
                                            </div>
                                        </div>
                                        <div className="swiper-slide client-item">
                                            <div className="client-logo" style={{ backgroundColor: "rgb(254, 254, 255)" }}>
                                                <img src="assets/images/clients_logo/28.jpg" alt="" />
                                            </div>
                                        </div>
                                        <div className="swiper-slide client-item">
                                            <div className="client-logo" style={{ backgroundColor: "rgb(254, 254, 255)" }}>
                                                <img src="assets/images/clients_logo/30.jpg" alt="" />
                                            </div>
                                        </div>
                                        <div className="swiper-slide client-item">
                                            <div className="client-logo" style={{ backgroundColor: "rgb(254, 254, 255)" }}>
                                                <img src="assets/images/clients_logo/31.jpg" alt="" />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
                {/* end: Client Section */}


                {/* start: Team Section */}
                <section className="tj-team-section-3 section-gap section-gap-x">
                    <div className="container">
                        <div className="row">
                            <div className="col-12">
                                <div>
                                    <h2 className="sec-title align-center">Acknowledged Worldwide for <br /><strong className="gradient-text-blue">Exceptional Performance</strong></h2>
                                    <br />
                                    <h5>
                                        We take pride in being consistently featured and officially certified by some of the most respected and recognized authorities across the globe, reflecting our unwavering commitment to quality, trust, and excellence in everything we do.
                                    </h5>
                                    <br />
                                </div>
                            </div>
                        </div>
                        <div className="row leftSwipeWrap">

                            <div className="col-lg-4 col-sm-6">
                                <div className="team-item left-swipe">
                                    <div className="team-img">
                                        <div className="team-img-inner">
                                            <img src="assets/images/award/g1.png" alt="" />
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="col-lg-4 col-sm-6">
                                <div className="team-item left-swipe">
                                    <div className="team-img">
                                        <div className="team-img-inner">
                                            <img src="assets/images/award/g2.png" alt="" />
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="col-lg-4 col-sm-6">
                                <div className="team-item left-swipe">
                                    <div className="team-img">
                                        <div className="team-img-inner">
                                            <img src="assets/images/award/g3.png" alt="" />
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="col-lg-3 col-sm-6">
                                <div className="team-item left-swipe">
                                    <div className="team-img">
                                        <div className="team-img-inner">
                                            {/* <img src="assets/images/team/team-4.webp" alt="" /> */}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="bg-shape-1">
                        <img src="assets/images/shape/pattern-2.svg" alt="" />
                    </div>
                    <div className="bg-shape-2">
                        <img src="assets/images/shape/pattern-3.svg" alt="" />
                    </div>
                </section>
                {/* end: Team Section */}

                {/* start: Faq Section */}
                <section className="tj-faq-section section-gap">
                    <div className="container">
                        <div className="row justify-content-between">
                            <div className="col-lg-4">
                                <div className="content-wrap">
                                    <div className="sec-heading">
                                        <span className="sub-title wow fadeInUp" data-wow-delay=".3s"><i className="tji-box"></i>Common
                                            Questions</span>
                                        <h2 className="sec-title">Need <span className="gradient-text-blue">Help?</span> Start Here...</h2>
                                    </div>
                                    <p className="desc wow fadeInUp" data-wow-delay=".6s">We’re here to guide you at every <br />
                                        step—leveraging modern technologies, <br />
                                        expert insights, and proven strategies <br />
                                        to deliver real business results. </p>
                                    <div className="wow fadeInUp" data-wow-delay=".8s">
                                        <a className="tj-primary-btn" href="contact.html">
                                            <span className="btn-text"><span>Request a Call</span></span>
                                            <span className="btn-icon"><i className="tji-arrow-right-long"></i></span>
                                        </a>
                                    </div>
                                </div>
                            </div>
                            <div className="col-lg-8">
                                <div className="accordion tj-faq" id="faqOne">
                                    {[
                                        {
                                            id: "faq-1",
                                            question: "What is Dawki Infotech?",
                                            answer: "Dawki Infotech Pvt. Ltd. is a technology-driven IT solutions company specializing in custom software development, web and mobile app development, UI/UX design, cloud solutions, and digital transformation services for businesses of all sizes."
                                        },
                                        {
                                            id: "faq-2",
                                            question: "How do I get started with Corporate Business?",
                                            answer: "Getting started is easy! Simply reach out to us through our contact form or give us a call, and we’ll schedule a consultation to discuss your project and how we can best assist you. Our team keeps you informed throughout the process, ensuring quality control and timely delivery."
                                        },
                                        {
                                            id: "faq-3",
                                            question: "What industries does Dawki Infotech serve?",
                                            answer: "We work across multiple industries including healthcare, education, e-commerce, wellness, fintech, hospitality, logistics, manufacturing, and emerging startups."
                                        },
                                        {
                                            id: "faq-4",
                                            question: "What makes Dawki Infotech different from other IT companies?",
                                            answer: "Our approach blends cutting-edge technology, user-focused design, transparent communication, and long-term partnership. We ensure every project is handled with clarity, accountability, and measurable value."
                                        },
                                        {
                                            id: "faq-6",
                                            question: "Does Dawki Infotech work with startups as well as enterprises?",
                                            answer: "Yes. We support startups with MVP development, product strategy, and scaling plans—while also delivering robust enterprise-grade solutions for large organizations."
                                        },
                                        {
                                            id: "faq-7",
                                            question: "How does Dawki Infotech ensure project quality?",
                                            answer: "We follow strict development standards, agile methodologies, multi-stage testing, code reviews, and maintain continuous client communication to ensure top-quality delivery."
                                        },
                                        {
                                            id: "faq-8",
                                            question: "Does Dawki Infotech offer post-project support?",
                                            answer: "Yes. We provide dedicated maintenance, updates, technical support, and scalable enhancements to ensure long-term success."
                                        }
                                    ].map((item, index) => (
                                        <div key={item.id} className={`accordion-item wow fadeInUp ${activeIndex === index ? 'active' : ''}`} data-wow-delay={`.${index + 3}s`}>
                                            <button
                                                className={`faq-title ${activeIndex !== index ? 'collapsed' : ''}`}
                                                type="button"
                                                onClick={() => setActiveIndex(activeIndex === index ? -1 : index)}
                                                aria-expanded={activeIndex === index}
                                            >
                                                {item.question}
                                            </button>
                                            <div
                                                id={item.id}
                                                className={`collapse ${activeIndex === index ? 'show' : ''}`}
                                                style={{ display: activeIndex === index ? 'block' : 'none' }}
                                            >
                                                <div className="accordion-body faq-text">
                                                    <p>{item.answer}</p>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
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
                                        <h2 className="title title-anim">Let’s Build Future Together.</h2>
                                        <div className="cta-btn wow fadeInUp" data-wow-delay=".6s">
                                            <a className="tj-primary-btn btn-dark" href="contact.html">
                                                <span className="btn-text"><span>Get Started Now</span></span>
                                                <span className="btn-icon"><i className="tji-arrow-right-long"></i></span>
                                            </a>
                                        </div>
                                    </div>
                                    <div className="cta-img">
                                        <img src="assets/images/cta/footer_cta.jpg" alt="" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
                {/* end: Cta Section */}
            </main>
        </FrontendLayout>
    );
};

export default About;
