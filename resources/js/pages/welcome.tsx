import { type FC, useEffect } from 'react';
import FrontendLayout from '@/layouts/FrontendLayout';
import { Head, Link } from '@inertiajs/react';

export const Welcome: FC = () => {
    useEffect(() => {
        const $ = (window as any).jQuery;
        const Swiper = (window as any).Swiper;
        const WOW = (window as any).WOW;
        const gsap = (window as any).gsap;
        const ScrollTrigger = (window as any).ScrollTrigger;
        const SplitText = (window as any).SplitText;

        if (!$ || !Swiper || !WOW || !gsap || !ScrollTrigger) return;

        // Initialize WOW.js
        new WOW().init();

        // Initialize Nice Select
        if (typeof $.fn.niceSelect === 'function') {
            $('select').niceSelect();
        }

        // Swiper Sliders
        new Swiper('.client-slider-2', {
            slidesPerView: 'auto',
            spaceBetween: 0,
            freemode: true,
            centeredSlides: true,
            loop: true,
            speed: 5000,
            allowTouchMove: false,
            autoplay: {
                delay: 1,
                disableOnInteraction: true,
            },
        });

        new Swiper('.blog-slider', {
            slidesPerView: 2,
            spaceBetween: 30,
            loop: true,
            speed: 1500,
            autoplay: {
                delay: 2000,
            },
            navigation: { nextEl: '.slider-next', prevEl: '.slider-prev' },
            pagination: { el: '.swiper-pagination-area', clickable: true },
            breakpoints: {
                0: {
                    slidesPerView: 1,
                    spaceBetween: 15,
                },
                576: {
                    slidesPerView: 1,
                    spaceBetween: 15,
                },
                768: {
                    slidesPerView: 1,
                    spaceBetween: 20,
                },
                992: {
                    slidesPerView: 2,
                    spaceBetween: 20,
                },
                1200: {
                    slidesPerView: 2,
                },
            },
        });

        new Swiper('.h5-testimonial-slider', {
            slidesPerView: 1.2,
            spaceBetween: 20,
            centeredSlides: true,
            loop: true,
            speed: 1500,
            pagination: { el: '.swiper-pagination-area', clickable: true },
            autoplay: {
                delay: 7000,
                disableOnInteraction: true,
            },
            breakpoints: {
                992: {
                    centeredSlides: false,
                    slidesPerView: 2,
                    spaceBetween: 30,
                },
            },
        });

        new Swiper('.h7-team-marquee', {
            slidesPerView: "auto",
            spaceBetween: 10,
            freemode: true,
            centeredSlides: true,
            loop: true,
            speed: 7000,
            allowTouchMove: false,
            autoplay: {
                delay: 1,
                disableOnInteraction: true,
            },
        });

        // GSAP Animations
        setTimeout(() => {
            gsap.registerPlugin(ScrollTrigger, SplitText);

            // Sticky Sidebar
            if ($('.slidebar-stickiy').length > 0) {
                ScrollTrigger.create({
                    trigger: '.slidebar-stickiy-container',
                    start: 'top top+=100',
                    end: 'bottom bottom-=100',
                    pin: '.slidebar-stickiy',
                    pinSpacing: false,
                });
            }

            // Fade in Right on Scroll
            $('.tj-fadein-right-on-scroll').each(function (this: HTMLElement) {
                gsap.from(this, {
                    x: 100,
                    opacity: 0,
                    duration: 1,
                    scrollTrigger: {
                        trigger: this,
                        start: 'top 80%',
                    },
                });
            });

            // Text animations
            $('.text-anim').each(function (this: HTMLElement) {
                const innerSplit = new SplitText(this, { type: 'lines' });
                new SplitText(this, { type: 'lines', linesClass: 'line-outer' });
                gsap.from(innerSplit.lines, {
                    y: 100,
                    autoAlpha: 0,
                    stagger: 0.1,
                    duration: 1.5,
                    ease: 'power4.out',
                    scrollTrigger: {
                        trigger: this,
                        start: 'top 80%',
                    },
                });
            });

            // Horizontal Scroll Slider (Projects)
            if ($('.tj-scroll-slider').length > 0) {
                const scrollSlider = document.querySelector('.tj-scroll-slider');
                if (scrollSlider) {
                    const items = gsap.utils.toArray('.tj-scroll-slider-item');
                    gsap.to(items, {
                        xPercent: -100 * (items.length - 1),
                        ease: 'none',
                        scrollTrigger: {
                            trigger: scrollSlider,
                            pin: true,
                            scrub: 1,
                            snap: 1 / (items.length - 1),
                            end: () => '+=' + (scrollSlider as HTMLElement).offsetWidth,
                        },
                    });
                }
            }

            // Odometer
            $('.odometer').each(function (this: HTMLElement) {
                const count = $(this).attr('data-count');
                ScrollTrigger.create({
                    trigger: this,
                    onEnter: () => {
                        (this as any).innerHTML = count;
                    },
                });
            });

            // Service Reveal BG (data-bg-image)
            $("[data-bg-image]").each(function (this: HTMLElement) {
                const bg = $(this).attr("data-bg-image");
                if (bg) {
                    $(this).css("background-image", "url(/" + bg + ")");
                }
            });

            ScrollTrigger.refresh();
        }, 500);

        // Venobox
        if (typeof (window as any).VenoBox === 'function') {
            new (window as any).VenoBox({
                selector: '.venobox',
                numeration: true,
                infinigall: true,
                share: true,
                spinner: 'rotating-plane',
            });
        }
    }, []);

    return (
        <FrontendLayout>
            <Head title="Dawki Infotech | Software Development, Marketing & Automation Experts" />
            <main id="primary" className="site-main">
                <div className="space-for-header"></div>

                {/* start: Banner Section */}
                <section className="tj-banner-section section-gap-x">
                    <div className="banner-area">
                        <div className="banner-left-box">
                            <div className="banner-content">
                                <span className="sub-title wow fadeInDown" data-wow-delay=".2s">
                                    <i className="tji-excellence"></i> Recognized for Excellence
                                </span>
                                <h1 className="banner-title title-anim">
                                    Empowering Growth with Transformation and <span>Trust.</span>
                                </h1>
                                <div className="banner-desc-area wow fadeInUp" data-wow-delay=".7s">
                                    <Link className="banner-link" href="/about">
                                        <span><i className="tji-arrow-right-big"></i></span>
                                    </Link>
                                    <div className="banner-desc">
                                        Committed to delivering transformative solutions that foster growth, innovation, and lasting partnerships.
                                    </div>
                                </div>
                            </div>
                            <div className="banner-shape">
                                <img src="/assets/images/shape/pattern-bg.webp" alt="" />
                            </div>
                        </div>
                        <div className="banner-right-box">
                            <div className="banner-img">
                                <img data-speed="0.8" src="/assets/images/hero/office-hero_01.webp" alt="" />
                            </div>
                            <div className="box-area">
                                <div className="customers-box">
                                    <div className="customers">
                                        <ul>
                                            <li className="wow fadeInLeft" data-wow-delay=".5s"><img src="/assets/images/testimonial/1.png" alt="" /></li>
                                            <li className="wow fadeInLeft" data-wow-delay=".6s"><img src="/assets/images/testimonial/2.png" alt="" /></li>
                                            <li className="wow fadeInLeft" data-wow-delay=".7s"><img src="/assets/images/testimonial/4.png" alt="" /></li>
                                            <li className="wow fadeInLeft" data-wow-delay=".7s"><img src="/assets/images/testimonial/5.png" alt="" /></li>
                                            <li className="wow fadeInLeft" data-wow-delay=".8s"><span><i className="tji-plus"></i></span></li>
                                        </ul>
                                    </div>
                                    <div className="customers-number wow fadeInUp" data-wow-delay=".5s">500+</div>
                                    <h6 className="customers-text wow fadeInUp" data-wow-delay=".5s">Happy customers across the globe.</h6>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="banner-scroll wow fadeInDown" data-wow-delay="2s">
                        <a href="#choose" className="scroll-down">
                            <span><i className="tji-arrow-down-long"></i></span> Scroll Down
                        </a>
                    </div>
                </section>
                {/* end: Banner Section */}

                {/* start: Client Section */}
                <div className="tj-client-section-2 section-gap-x wow fadeInUp" data-wow-delay=".4s">
                    <div className="container-fluid client-container">
                        <div className="row">
                            <div className="col-12">
                                <div className="swiper client-slider client-slider-2">
                                    <div className="swiper-wrapper">
                                        {[3, 6, 7, 10, 11, 12, 13, 15, 17, 19, 20, 21, 22, 25, 27, 28, 30, 31].map((n) => (
                                            <div className="swiper-slide client-item" key={n}>
                                                <div className="client-logo" style={{ backgroundColor: 'rgb(254, 254, 255)' }}>
                                                    <img src={`/assets/images/clients_logo/${n}.jpg`} alt="" />
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                {/* end: Client Section */}

                {/* start: Choose Section */}
                <section id="choose" className="tj-choose-section section-gap">
                    <div className="container">
                        <div className="row">
                            <div className="col-12">
                                <div className="sec-heading style-3 text-center">
                                    <span className="sub-title wow fadeInUp" data-wow-delay=".3s"><i className="tji-box"></i>Choose the Best</span>
                                    <h2 className="sec-title">
                                        <strong className="gradient-text-blue">Empowering Business</strong> <strong>with Expertise.</strong>
                                    </h2>
                                </div>
                            </div>
                        </div>
                        <div className="row row-gap-4 rightSwipeWrap">
                            {[
                                { title: 'Innovative Solutions', icon: 'tji-innovative', desc: 'We stay ahead of the leveraging cutting-edge technologies and strategies to keep.' },
                                { title: 'Award-Winning', icon: 'tji-award', desc: 'Recognized by industry leaders, our award-winning team has a proven record.' },
                                { title: 'Expert Team', icon: 'tji-team', desc: 'Our team is always available to address your concerns, providing quick and solution.' },
                                { title: 'Dedicated Support', icon: 'tji-support', desc: 'Our team is always available to address your concerns, providing quick and effective.' },
                            ].map((item, idx) => (
                                <div className="col-xl-3 col-md-6" key={idx}>
                                    <div className="choose-box style-2 right-swipe">
                                        <div className="choose-content">
                                            <div className="choose-icon"><i className={item.icon}></i></div>
                                            <h4 className="title gradient-text">{item.title}</h4>
                                            <p className="desc">{item.desc}</p>
                                            <Link className="text-btn" href="/about">
                                                <span className="btn-text"><span>Read More</span></span>
                                                <span className="btn-icon"><i className="tji-arrow-right-long"></i></span>
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            ))}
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
                                        <img data-speed=".8" src="/assets/images/about/about-5.webp" alt="" />
                                    </div>
                                    <div className="box-area">
                                        <div className="progress-box wow fadeInUp" data-wow-delay=".3s">
                                            <h4 className="title">Business Progress</h4>
                                            <ul className="tj-progress-list">
                                                <li>
                                                    <h6 className="tj-progress-title">Revenue</h6>
                                                    <div className="tj-progress">
                                                        <span className="tj-progress-percent">82%</span>
                                                        <div className="tj-progress-bar" data-percent="82" style={{ width: '82%' }}></div>
                                                    </div>
                                                </li>
                                                <li>
                                                    <h6 className="tj-progress-title">Satisfaction</h6>
                                                    <div className="tj-progress">
                                                        <span className="tj-progress-percent">90%</span>
                                                        <div className="tj-progress-bar" data-percent="90" style={{ width: '90%' }}></div>
                                                    </div>
                                                </li>
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="col-xl-6 col-lg-6 order-lg-2 order-1">
                                <div className="about-content-area">
                                    <div className="sec-heading style-3">
                                        <span className="sub-title wow fadeInUp" data-wow-delay=".3s"><i className="tji-box"></i>Get to Know Us</span>
                                        <h2 className="sec-title">
                                            <strong className="gradient-text-blue">Innovation and Excellence</strong> <strong>for Sustainable Corporate Success Worldwide.</strong>
                                        </h2>
                                    </div>
                                </div>
                                <div className="about-bottom-area">
                                    <div className="mission-vision-box wow fadeInLeft" data-wow-delay=".5s">
                                        <h4 className="title gradient-text">Our Mission</h4>
                                        <p className="desc">our mission is empower businesses through innovate best solution, exceptional service.</p>
                                        <ul className="list-items">
                                            <li><i className="tji-list"></i>Innovation & Excellence</li>
                                            <li><i className="tji-list"></i>Exceptional Customer</li>
                                            <li><i className="tji-list"></i>Business Growth</li>
                                        </ul>
                                    </div>
                                    <div className="mission-vision-box wow fadeInRight" data-wow-delay=".5s">
                                        <h4 className="title gradient-text">Our Vision</h4>
                                        <p className="desc">Our vision is to become a global leader in providing transformative business solutions.</p>
                                        <ul className="list-items">
                                            <li><i className="tji-list"></i>Global Leadership</li>
                                            <li><i className="tji-list"></i>Transformative Impact</li>
                                            <li><i className="tji-list"></i>Sustainable Success</li>
                                        </ul>
                                    </div>
                                </div>
                                <div className="about-btn-area wow fadeInUp" data-wow-delay=".5s">
                                    <Link className="tj-primary-btn" href="/about">
                                        <span className="btn-text"><span>Learn More About Us</span></span>
                                        <span className="btn-icon"><i className="tji-arrow-right-long"></i></span>
                                    </Link>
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
                {/* end: About Section */}

                {/* start: Service Section (Sticky) */}
                <section className="tj-service-section service-2 section-gap section-gap-x slidebar-stickiy-container">
                    <div className="container">
                        <div className="row">
                            <div className="col-lg-4">
                                <div className="content-wrap slidebar-stickiy">
                                    <div className="sec-heading style-2">
                                        <span className="sub-title wow fadeInUp" data-wow-delay=".3s">Our Solutions</span>
                                        <h2 className="sec-title text-white text-anim">Website Development Solutions Tailored for Your <span>Business.</span></h2>
                                    </div>
                                    <div className="wow fadeInUp" data-wow-delay=".6s">
                                        <Link className="tj-primary-btn" href="/service">
                                            <span className="btn-text"><span>More Services</span></span>
                                            <span className="btn-icon"><i className="tji-arrow-right-long"></i></span>
                                        </Link>
                                    </div>
                                </div>
                            </div>
                            <div className="col-lg-8">
                                <div className="service-wrapper-2">
                                    <div className="service-item-wrapper tj-fadein-right-on-scroll">
                                        <div className="service-item style-2">
                                            <div className="title-area">
                                                <div className="service-icon"><i className="tji-service-1"></i></div>
                                                <h4 className="title"><Link href="/service-details">Custom Web Development</Link></h4>
                                            </div>
                                            <div className="service-content">
                                                <p className="desc">We craft custom websites designed to help businesses achieve their goals and deliver a memorable experience to their customers.</p>
                                                <ul className="list-items">
                                                    <li><i className="tji-list"></i>Goal-Oriented Design</li>
                                                    <li><i className="tji-list"></i>Tailored User Experience</li>
                                                    <li><i className="tji-list"></i>Built for Growth</li>
                                                </ul>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="service-item-wrapper tj-fadein-right-on-scroll">
                                        <div className="service-item style-2">
                                            <div className="title-area">
                                                <div className="service-icon"><i className="tji-service-2"></i></div>
                                                <h4 className="title"><Link href="/service-details">E-commerce Development</Link></h4>
                                            </div>
                                            <div className="service-content">
                                                <p className="desc">We build custom e-commerce websites that are fast, scalable, and designed to turn visitors into loyal customers.</p>
                                                <ul className="list-items">
                                                    <li><i className="tji-list"></i>Tailored Online Stores</li>
                                                    <li><i className="tji-list"></i>Seamless Shopping Experience</li>
                                                    <li><i className="tji-list"></i>Growth-Driven Features</li>
                                                </ul>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="service-item-wrapper tj-fadein-right-on-scroll">
                                        <div className="service-item style-2">
                                            <div className="title-area">
                                                <div className="service-icon"><i className="tji-service-3"></i></div>
                                                <h4 className="title"><Link href="/service-details">Cloud-Based Web Development</Link></h4>
                                            </div>
                                            <div className="service-content">
                                                <p className="desc">We build secure, scalable, and high-performance cloud-powered websites that grow with your business.</p>
                                                <ul className="list-items">
                                                    <li><i className="tji-list"></i>Scalable Architecture</li>
                                                    <li><i className="tji-list"></i>Enhanced Security & Reliability</li>
                                                    <li><i className="tji-list"></i>Faster Deployment & Updates</li>
                                                </ul>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="service-item-wrapper tj-fadein-right-on-scroll">
                                        <div className="service-item style-2">
                                            <div className="title-area">
                                                <div className="service-icon"><i className="tji-service-4"></i></div>
                                                <h4 className="title"><Link href="/service-details">UI/UX Development</Link></h4>
                                            </div>
                                            <div className="service-content">
                                                <p className="desc">We design intuitive, user-friendly interfaces that enhance engagement and create seamless digital experiences.</p>
                                                <ul className="list-items">
                                                    <li><i className="tji-list"></i>User-Centered Design</li>
                                                    <li><i className="tji-list"></i>Consistent Brand Experience</li>
                                                    <li><i className="tji-list"></i>Optimized for Conversion</li>
                                                </ul>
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
                    <div className="bg-shape-3">
                        <img src="/assets/images/shape/shape-blur.svg" alt="" />
                    </div>
                </section>
                {/* end: Service Section */}

                {/* start: Service Section 3 */}
                <section className="tj-service-section service-3 section-gap">
                    <div className="container">
                        <div className="row">
                            <div className="col-lg-12">
                                <div className="sec-heading style-3 text-center">
                                    <span className="sub-title wow fadeInUp" data-wow-delay=".3s"><i className="tji-box"></i>Our Solutions</span>
                                    <h2 className="sec-title title-anim">Tailor Business Solutions for Corporates.</h2>
                                </div>
                            </div>
                        </div>
                        <div className="row">
                            <div className="col-12">
                                <div className="service-wrapper">
                                    {[
                                        { title: 'AI Development Services', icon: 'coding.png', bg: 'assets/images/service/ai_development.webp', desc: 'Build intelligent solutions using AI to automate tasks, enhance decision-making, and drive innovation.' },
                                        { title: 'Mobile App Development', icon: 'mobile-cloud.png', bg: 'assets/images/service/mobile_development.webp', desc: 'Create user-friendly mobile apps for iOS and Android that deliver seamless performance and engagement.' },
                                        { title: 'Software Development', icon: 'web-coding.png', bg: 'assets/images/service/software_development.webp', desc: 'Custom software solutions tailored to your business needs for efficiency, scalability, and growth.' },
                                        { title: 'IT Consulting', icon: 'programmer.png', bg: 'assets/images/service/IT_consulting.webp', desc: 'Expert guidance to optimize your IT infrastructure, reduce costs, and align tech with business goals.' },
                                        { title: 'DevOps', icon: 'growth.png', bg: 'assets/images/service/dev_ops.webp', desc: 'Accelerate development and deployment with automated workflows, continuous integration, and reliable infrastructure.' },
                                        { title: 'Cloud Managed Services', icon: 'cloud-computing.png', bg: 'assets/images/service/cloud_services.webp', desc: 'Secure, scalable cloud management for seamless operations, reduced downtime, and optimized performance.' },
                                    ].map((item, idx) => (
                                        <div className="service-item style-3 wow fadeInUp" data-wow-delay=".3s" key={idx}>
                                            <div className="service-content-wrap">
                                                <div className="service-title">
                                                    <div className="service-icon"><img src={`/assets/images/service/${item.icon}`} alt="" /></div>
                                                    <h4 className="title"><Link href="/service-details">{item.title}</Link></h4>
                                                </div>
                                                <div className="service-content"><p className="desc">{item.desc}</p></div>
                                            </div>
                                            <div className="service-reveal-bg" data-bg-image={item.bg}></div>
                                        </div>
                                    ))}
                                </div>
                                <div className="service-btn-area text-center wow fadeInUp" data-wow-delay=".3s">
                                    <Link className="tj-primary-btn" href="/service">
                                        <span className="btn-text"><span>More Services</span></span>
                                        <span className="btn-icon"><i className="tji-arrow-right-long"></i></span>
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
                {/* end: Service Section 3 */}

                {/* start: Working process Section */}
                <div className="tj-working-process section-gap section-gap-x">
                    <div className="container">
                        <div className="row">
                            <div className="col-12">
                                <div className="sec-heading-wrap">
                                    <span className="sub-title wow fadeInUp" data-wow-delay=".3s">Our Process</span>
                                    <div className="heading-wrap-content">
                                        <div className="sec-heading style-2">
                                            <h2 className="sec-title text-anim">Seamless Process, Great <span>Results.</span></h2>
                                        </div>
                                        <p className="desc wow fadeInUp" data-wow-delay=".5s">Developing personalized customer journeys to increase satisfaction and loyalty.</p>
                                        <div className="btn-wrap wow fadeInUp" data-wow-delay=".6s">
                                            <Link className="tj-primary-btn" href="/contact">
                                                <span className="btn-text"><span>Request a Call</span></span>
                                                <span className="btn-icon"><i className="tji-arrow-right-long"></i></span>
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="row">
                            <div className="col-12">
                                <div className="working-process-area">
                                    {[
                                        { step: '01', title: 'Discovery & Planning', desc: 'The first step in our process is understanding your unique business needs, objectives, and our cutomes challenges.' },
                                        { step: '02', title: 'Execution & Delivery', desc: 'Once the plan is in place, our team moves forward with execution, turning strategies into actiony to deliver.' },
                                        { step: '03', title: 'Review & Support', desc: 'After project completion, we conduct a thorough review to ensure everything aligns with your goals and requirements.' },
                                    ].map((item, idx) => (
                                        <div className="process-item wow fadeInLeft" data-wow-delay={`${0.5 + idx * 0.2}s`} key={idx}>
                                            <div className="process-step"><span>{item.step}</span></div>
                                            <div className="process-content">
                                                <h4 className="title">{item.title}</h4>
                                                <p className="desc">{item.desc}</p>
                                            </div>
                                        </div>
                                    ))}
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
                </div>
                {/* end: Working process Section */}

                {/* start: Project Section (Horizontal Scroll) */}
                <section className="h5-project">
                    <div className="tj-scroll-slider section-gap">
                        <div className="container">
                            <div className="row">
                                <div className="col-12">
                                    <div className="sec-heading-wrap style-3">
                                        <span className="sub-title wow fadeInUp" data-wow-delay=".3s"><i className="tji-box"></i>Proud Projects</span>
                                        <div className="heading-wrap-content">
                                            <div className="sec-heading style-3">
                                                <h2 className="sec-title text-anim">Success Stories</h2>
                                            </div>
                                            <div className="btn-area wow fadeInUp" data-wow-delay=".8s">
                                                <Link className="tj-primary-btn" href="/contact">
                                                    <span className="btn-text"><span>Explore More</span></span>
                                                    <span className="btn-icon"><i className="tji-arrow-right-long"></i></span>
                                                </Link>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="row">
                                <div className="col-12">
                                    <div className="project-wrapper h5-project-wrapper">
                                        {[
                                            { title: 'ORL International Hospital', cat: 'Hospital', img: 'orl_hospital.jpg', desc: 'ORL International Hospital partnered with us to strengthen its digital footprint through a comprehensive multi-channel strategy. Our approach enhanced online visibility, improved patient engagement, and drove consistent lead generation—positioning the hospital as a trusted name in advanced healthcare services.' },
                                            { title: 'H&U Real Estate', cat: 'Real Estate', img: 'real_estate.jpg', desc: 'H&U Real Estate partnered with us to transform its online presence. Through a tailored SEO strategy and website optimization, we boosted visibility, improved search rankings, and attracted more qualified leads—helping them stand out in a competitive market.' },
                                            { title: 'Emma Beauty Salon', cat: 'Salon', img: 'saloon_app.jpg', desc: 'Emma Beauty Salon collaborated with us to enhance its digital presence through a customized Digital Marketing strategy and an intuitive appointment booking mobile app. This transformation improved online visibility, streamlined customer scheduling, and attracted more clients to their services.' },
                                            { title: 'CruzeAsia', cat: 'Travel', img: 'cruze_asia.jpg', desc: 'We developed and executed a robust SEO strategy while managing Cruze Asia’s website to significantly boost its online visibility and improve search engine rankings.' },
                                            { title: 'Malang Lounge & Bar', cat: 'Restaurant', img: 'malang.jpg', desc: 'Malang Lounge & Bar partnered with us to elevate its digital presence through a modern, visually engaging website and strategic online marketing. Our approach improved brand visibility, streamlined reservations, and created an immersive experience for customers seeking a vibrant dining and entertainment destination.' },
                                        ].map((item, idx) => (
                                            <div className="h5-project-item-wrapper tj-scroll-slider-item" key={idx}>
                                                <div className="project-item h4-project-item h5-project-item">
                                                    <div className="project-img"><img src={`/assets/images/project/${item.img}`} alt="" /></div>
                                                    <div className="project-content">
                                                        <span className="categories"><Link href="/portfolio-details">{item.cat}</Link></span>
                                                        <div className="project-text"><h3 className="title"><Link href="/portfolio-details">{item.title}</Link></h3></div>
                                                        <p className="desc">{item.desc}</p>
                                                        <Link className="tj-primary-btn" href="/portfolio-details">
                                                            <span className="btn-text"><span>Learn More</span></span>
                                                            <span className="btn-icon"><i className="tji-arrow-right-long"></i></span>
                                                        </Link>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
                {/* end: Project Section */}

                {/* start: Team Section (Marquee) */}
                <section className="h7-team section-gap section-gap-x">
                    <div className="container-fluid">
                        <div className="row">
                            <div className="col-12">
                                <div className="sec-heading style-2 sec-heading-centered">
                                    <h2 className="sec-title text-anim">From MVPs to Enterprise Solutions — We Cover It All</h2>
                                </div>
                            </div>
                        </div>
                        <div className="row">
                            <div className="col-12">
                                <div className="h7-team-wrapper">
                                    <div className="h7-team-marquee swiper">
                                        <div className="swiper-wrapper">
                                            {[
                                                { title: 'Android', cat: 'Mobile App', img: '1_android.png' },
                                                { title: 'Flutter', cat: 'Mobile App', img: '2_flutter.png' },
                                                { title: 'Cordova', cat: 'Mobile App', img: '3_cordova.png' },
                                                { title: 'Meta', cat: 'AI Models & APIs', img: '4_meta.png' },
                                                { title: 'Kubernetes', cat: 'DevOps', img: '5_kubenetis.png' },
                                                { title: 'Docker', cat: 'DevOps', img: '6_docker.png' },
                                                { title: 'HTML', cat: 'Frontend Technologies', img: '7_css.png' },
                                                { title: 'JavaScript', cat: 'Frontend Technologies', img: '8_javascript.png' },
                                            ].map((item, idx) => (
                                                <div className="swiper-slide" key={idx}>
                                                    <div className="team-item">
                                                        <div className="team-content">
                                                            <h5 className="title"><Link href="/team-details">{item.title}</Link></h5>
                                                            <span className="designation">{item.cat}</span>
                                                        </div>
                                                        <div className="team-img"><img src={`/assets/images/team/${item.img}`} alt="" /></div>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                    <div dir="rtl" className="h7-team-marquee swiper">
                                        <div className="swiper-wrapper">
                                            {[
                                                { title: 'Angular', cat: 'Frontend Technologies', img: '9_angular.png' },
                                                { title: 'React', cat: 'Frontend Technologies', img: '10_react.png' },
                                                { title: 'Next Js', cat: 'Frontend Technologies', img: '11_nextjs.png' },
                                                { title: 'Vue', cat: 'Frontend Technologies', img: '12_vue.png' },
                                                { title: 'Java', cat: 'Backend Technologies', img: '13_java.png' },
                                                { title: 'Dot net', cat: 'Backend Technologies', img: '14_dontnet.png' },
                                                { title: 'Python', cat: 'Backend Technologies', img: '15_python.png' },
                                                { title: 'PHP', cat: 'Backend Technologies', img: '16_php.png' },
                                                { title: 'Node', cat: 'Backend Technologies', img: '17_node.png' },
                                                { title: 'Go', cat: 'Backend Technologies', img: '18_go.png' },
                                                { title: 'SQL Server', cat: 'Databases / Data Storages', img: '19_sqlserver.png' },
                                                { title: 'My SQL', cat: 'Databases / Data Storages', img: '20_mysql.png' },
                                                { title: 'PostgreSQL', cat: 'Databases / Data Storages', img: '21_postgreSQL.png' },
                                                { title: 'Oracle', cat: 'Databases / Data Storages', img: '22_oracle.png' },
                                                { title: 'MongoDB', cat: 'Databases / Data Storages', img: '23_mongoDB.png' },
                                                { title: 'Azure SQL', cat: 'Databases / Data Storages', img: '24_AzureSQL.png' },
                                            ].map((item, idx) => (
                                                <div className="swiper-slide" key={idx}>
                                                    <div className="team-item">
                                                        <div className="team-content">
                                                            <h5 className="title"><Link href="/team-details">{item.title}</Link></h5>
                                                            <span className="designation">{item.cat}</span>
                                                        </div>
                                                        <div className="team-img"><img src={`/assets/images/team/${item.img}`} alt="" /></div>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="bg-shape-3">
                        <img src="/assets/images/shape/h7-testimonial-shape-blur.svg" alt="" />
                    </div>
                </section>
                {/* end: Team Section */}

                {/* start: Testimonial Section */}
                <section className="h5-testimonial section-gap section-gap-x">
                    <div className="container">
                        <div className="row justify-content-between">
                            <div className="col-12">
                                <div className="sec-heading style-3 sec-heading-centered">
                                    <span className="sub-title wow fadeInUp" data-wow-delay=".3s"><i className="tji-box"></i>CLIENT
                                        FEEDBACKS</span>
                                    <h2 className="sec-title text-anim">Success Stories Fuel
                                        our Innovation.</h2>

                                </div>
                            </div>
                        </div>
                        <div className="row">
                            <div className="col-12">
                                <div className="testimonial-wrapper h5-testimonial-wrapper wow fadeInUp" data-wow-delay=".5s">
                                    <div className="swiper swiper-container h5-testimonial-slider">
                                        <div className="swiper-wrapper">
                                            {[
                                                { name: 'Sophia Martinez', des: 'Director of Operations, BrightPath Consulting', img: '6.png', text: 'The team at Dawki Infotech was committed and delivered quality work on time. Their ability to adapt to changes was impressive. That said, we would appreciate more proactive updates during critical milestones to ensure complete alignment. With better communication, they can become an exceptional service provider.' },
                                                { name: 'Michael Anderson', des: 'CEO, Anderson Global Solutions', img: '7.png', text: 'The team was responsive and professional throughout. However, we felt that initial requirement gathering could have been more detailed to avoid minor revisions later. Improving this process would make collaboration even smoother.' },
                                                { name: 'David Thompson', des: 'CTO, InnovateX Technologies', img: '8.png', text: 'Dawki Infotech handled our complex project well and demonstrated strong problem-solving skills. The final product met expectations, but the documentation could have been more comprehensive for easier handover. Enhancing this aspect would add significant value. Overall, a reliable and skilled team worth working with.' },
                                                { name: 'Guy Hawkins', des: 'Managing Partner, Wilson & Co. Enterprises', img: '9.png', text: 'We were pleased with Dawki Infotech’s professionalism and timely delivery. Their technical expertise is commendable. One area for improvement is providing clearer timelines when unexpected challenges arise. Transparency in such cases would strengthen trust even further. A solid partner for IT solutions.' },
                                            ].map((item, idx) => (
                                                <div className="swiper-slide" key={idx}>
                                                    <div className="testimonial-item">
                                                        <div className="h5-testimonial-author-wrapper">
                                                            <div className="testimonial-author">
                                                                <div className="author-inner">
                                                                    <div className="author-img"><img src={`/assets/images/testimonial/${item.img}`} alt="" /></div>
                                                                    <div className="author-header">
                                                                        <h4 className="title">{item.name}</h4>
                                                                        <span className="designation">{item.des}</span>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                            <div className="star-ratings">
                                                                <div className="fill-ratings" style={{ width: '100%' }}><span>★★★★★</span></div>
                                                                <div className="empty-ratings"><span>★★★★★</span></div>
                                                            </div>
                                                        </div>
                                                        <div className="desc"><p>“{item.text}”</p></div>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                        <div className="swiper-pagination-area"></div>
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
                                            <div className="col-sm-6"><div className="form-input"><label className="cf-label">Full Name *</label><input type="text" name="cfName3" /></div></div>
                                            <div className="col-sm-6"><div className="form-input"><label className="cf-label">Email Address *</label><input type="email" name="cfEmail3" /></div></div>
                                            <div className="col-sm-6"><div className="form-input"><label className="cf-label">Phone number *</label><input type="tel" name="cfPhone3" /></div></div>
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
                                            <div className="col-sm-12"><div className="form-input message-input"><label className="cf-label">Message here... *</label><textarea name="cfMessage3" id="message"></textarea></div></div>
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
                        </div>
                    </div>
                </section>
                {/* end: Contact Section */}

                {/* start: Blog Section */}
                <section className="tj-blog-section-2 section-gap">
                    <div className="container">
                        <div className="row">
                            <div className="col-12">
                                <div className="sec-heading-wrap">
                                    <span className="sub-title wow fadeInUp" data-wow-delay=".3s">Read Blogs</span>
                                    <div className="heading-wrap-content">
                                        <div className="sec-heading style-2">
                                            <h2 className="sec-title text-anim">Strategies and <span>Insights.</span></h2>
                                        </div>
                                        <div className="wow fadeInUp" data-wow-delay=".5s">
                                            <p className="desc">Developing personalized customer journeys to increase satisfaction and loyalty.</p>
                                        </div>
                                        <div className="slider-navigation d-none d-md-inline-flex wow fadeInUp" data-wow-delay=".7s">
                                            <div className="slider-prev"><span className="anim-icon"><i className="tji-arrow-left"></i><i className="tji-arrow-left"></i></span></div>
                                            <div className="slider-next"><span className="anim-icon"><i className="tji-arrow-right"></i><i className="tji-arrow-right"></i></span></div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="row">
                            <div className="col-12">
                                <div className="blog-wrapper wow fadeIn" data-wow-delay=".5s">
                                    <div className="swiper blog-slider">
                                        <div className="swiper-wrapper">
                                            {[
                                                { title: 'Chatbots vs. AI Assistants: Navigating the Future of Business Automation', img: 'Chatbots_vs_AI_Assistants.jpg', date: '28', month: 'Feb' },
                                                { title: 'AI Development Costs: Evaluating the True Value for Your Business', img: 'AI_Development_Costs.jpg', date: '28', month: 'Feb' },
                                                { title: 'Measuring ROI in Generative AI Projects: A Practical Framework', img: 'ROI.jpg', date: '28', month: 'Feb' },
                                            ].map((item, idx) => (
                                                <div className="swiper-slide" key={idx}>
                                                    <div className="blog-item style-2">
                                                        <div className="blog-thumb">
                                                            <Link href="/blog-details"><img src={`/assets/images/blog/${item.img}`} alt="" /></Link>
                                                            <div className="blog-date"><span className="date">{item.date}</span><span className="month">{item.month}</span></div>
                                                        </div>
                                                        <div className="blog-content">
                                                            <div className="title-area">
                                                                <div className="blog-meta"><span className="categories"><Link href="/blog">Business</Link></span><span>By Mayank Gupta</span></div>
                                                                <h4 className="title"><Link href="/blog-details">{item.title}</Link></h4>
                                                            </div>
                                                            <Link className="text-btn" href="/blog-details">
                                                                <span className="btn-text"><span>Read More</span></span>
                                                                <span className="btn-icon"><i className="tji-arrow-right-long"></i></span>
                                                            </Link>
                                                        </div>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                        <div className="swiper-pagination-area"></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
                {/* end: Blog Section */}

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
        </FrontendLayout>
    );
};

export default Welcome;
