import React, { useEffect } from 'react';
import FrontendLayout from '@/layouts/FrontendLayout';
import { Head, Link, useForm } from '@inertiajs/react';

interface Stat {
    icon: string;
    number: string;
    label: string;
    desc: string;
    suffix?: string;
}

interface Service {
    title: string;
    desc: string;
}

interface FuturePillar {
    title: string;
    focus: string;
    desc: string;
    list: Array<{ icon: string; text: string; }>;
}

interface Sector {
    title: string;
    desc: string;
}

interface Faq {
    q: string;
    a: string;
}

interface IndustryPageLayoutProps {
    pageTitle: string;
    heroTitle: string;
    heroDesc: string;
    heroBgImage: string;
    statsTitle: string;
    statsSubtitle: string;
    stats: Stat[];
    servicesTitle: string;
    servicesSubtitle: string;
    servicesDesc: string;
    services: Service[];
    futureTitle: string;
    futureSubtitle: string;
    futureDesc: string;
    futurePillars: FuturePillar[];
    sectorsTitle: string;
    sectorsSubtitle: string;
    sectorsDesc: string;
    sectors: Sector[];
    complianceTitle: string;
    complianceDesc: string;
    faqs: Faq[];
}

const IndustryPageLayout: React.FC<IndustryPageLayoutProps> = ({
    pageTitle,
    heroTitle,
    heroDesc,
    heroBgImage,
    statsTitle,
    statsSubtitle,
    stats,
    servicesTitle,
    servicesSubtitle,
    servicesDesc,
    services,
    futureTitle,
    futureSubtitle,
    futureDesc,
    futurePillars,
    sectorsTitle,
    sectorsSubtitle,
    sectorsDesc,
    sectors,
    complianceTitle,
    complianceDesc,
    faqs,
}) => {
    const { data, setData, post, processing, errors, reset } = useForm({
        cfName: '',
        cfEmail: '',
        cfPhone: '',
        cfSubject: 'Select Option',
        cfMessage: '',
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        post('/contact', {
            onSuccess: () => {
                reset();
                alert('Message sent successfully!');
            },
            onError: () => {
                alert('Failed to send message. Please try again.');
            }
        });
    };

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

        // Odometer fallback
        const odometers = document.querySelectorAll(".odometer.countup-number");
        odometers.forEach((element) => {
            const el = element as HTMLElement;
            const count = el.getAttribute("data-count");
            if (count) {
                el.textContent = count;
            }
        });

        // Swiper init (if needed, keep imports dynamic if swiper is large)
        import("swiper/bundle").then(({ default: Swiper }) => {
            document.querySelectorAll(".testimonial-slider-2").forEach((element) => {
                const slider = element as HTMLElement;
                if ((slider as any).__swiper_initialized) return;
                new Swiper(slider, {
                    slidesPerView: 1,
                    loop: true,
                    autoplay: { delay: 3000 },
                    pagination: { clickable: true },
                });
                (slider as any).__swiper_initialized = true;
            });
        }).catch(() => { });

    }, []);

    return (
        <FrontendLayout>
            <Head title={pageTitle} />
            <main id="primary" className="site-main" style={{ backgroundColor: '#0B0F19', minHeight: '100vh' }}>
                <div className="space-for-header"></div>

                {/* Hero Section */}
                <section className="tj-page-header section-gap-x" data-bg-image={heroBgImage} style={{ position: 'relative' }}>
                    <div style={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        width: '100%',
                        height: '100%',
                        background: 'linear-gradient(rgba(11, 15, 25, 0.7), rgba(11, 15, 25, 0.9))',
                        zIndex: 1
                    }}></div>
                    <div className="container" style={{ position: 'relative', zIndex: 2 }}>
                        <div className="row">
                            <div className="col-lg-12">
                                <div className="tj-page-header-content text-center">
                                    <h1 className="tj-page-title" style={{ color: '#fff', fontSize: '3.5rem', fontWeight: '700' }}>{heroTitle}</h1>
                                    <p className="desc mt-3 wow fadeInUp" data-wow-delay=".3s" style={{ maxWidth: '800px', margin: '0 auto', color: '#e2e8f0', fontSize: '18px' }}>
                                        {heroDesc}
                                    </p>
                                    <div className="tj-page-link wow fadeInUp" data-wow-delay=".5s">
                                        <span style={{ color: '#3b82f6' }}><i className="tji-home"></i></span>
                                        <span><Link href="/" style={{ color: '#cbd5e1' }}>Home</Link></span>
                                        <span style={{ color: '#64748b' }}><i className="tji-arrow-right"></i></span>
                                        <span style={{ color: '#cbd5e1' }}><span>Industries</span></span>
                                        <span style={{ color: '#64748b' }}><i className="tji-arrow-right"></i></span>
                                        <span style={{ color: '#3b82f6', fontWeight: '600' }}><span>{pageTitle}</span></span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Stats Section */}
                <section className="tj-funfact-section section-gap section-gap-x" style={{ paddingTop: '50px' }}>
                    <div className="container">
                        <div className="row">
                            <div className="col-lg-12">
                                <div className="heading-wrap-content text-center" style={{ justifyContent: 'center', alignItems: 'center' }}>
                                    <div className="sec-heading style-4">
                                        <span className="sub-title wow fadeInUp" data-wow-delay=".3s" style={{ color: '#3b82f6' }}><i className="tji-box"></i> {statsSubtitle}</span>
                                        <h2 className="sec-title title-anim">{statsTitle}</h2>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="row row-gap-4 mt-4">
                            {stats.map((stat, index) => (
                                <div className="col-lg-3 col-md-6" key={index}>
                                    <div className="countup-item style-2 wow fadeInUp" data-wow-delay={`.${(index * 2) + 1}s`}
                                        style={{
                                            background: '#151d30',
                                            padding: '30px',
                                            borderRadius: '12px',
                                            border: '1px solid rgba(255, 255, 255, 0.05)',
                                            textAlign: 'center',
                                            transition: 'transform 0.3s ease'
                                        }}
                                        onMouseEnter={(e) => {
                                            e.currentTarget.style.transform = 'translateY(-5px)';
                                            e.currentTarget.style.borderColor = '#3b82f6';
                                        }}
                                        onMouseLeave={(e) => {
                                            e.currentTarget.style.transform = 'translateY(0)';
                                            e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.05)';
                                        }}
                                    >
                                        <div className="count-icon" style={{
                                            marginBottom: '15px',
                                            display: 'inline-flex',
                                            padding: '15px',
                                            background: '#1e293b',
                                            borderRadius: '50%',
                                            color: '#3b82f6',
                                            width: '60px',
                                            height: '60px',
                                            alignItems: 'center',
                                            justifyContent: 'center'
                                        }}>
                                            <i className={stat.icon} style={{ fontSize: '24px' }}></i>
                                        </div>
                                        <div className="count-inner">
                                            <div className="inline-content" style={{ justifyContent: 'center' }}>
                                                <span className="odometer countup-number" data-count={stat.number} style={{ fontSize: '36px', fontWeight: '700', color: '#fff' }}>{stat.number}</span>
                                                <span className="count-plus" style={{ fontSize: '36px', fontWeight: '700', color: '#3b82f6' }}>{stat.suffix}</span>
                                            </div>
                                            <span className="count-text" style={{ display: 'block', color: '#94a3b8', marginTop: '5px', fontSize: '15px' }}>{stat.label}</span>
                                        </div>
                                        <p className="mt-3" style={{ fontSize: '14px', color: '#64748b' }}>{stat.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Services Section */}
                <section className="tj-service-section section-gap" style={{ backgroundColor: '#0B0F19', position: 'relative', zIndex: 1 }}>
                    <div className="container">
                        <div className="row">
                            <div className="col-lg-12">
                                <div className=" text-center">
                                    <span className="sub-title wow fadeInUp" data-wow-delay=".3s" style={{ color: '#3b82f6', letterSpacing: '2px', textTransform: 'uppercase', background: 'rgba(59, 130, 246, 0.1)', padding: '8px 20px', borderRadius: '30px', fontWeight: '600', display: 'inline-block', marginBottom: '20px' }}>
                                        <i className="tji-box" style={{ marginRight: '10px' }}></i>{servicesSubtitle}
                                    </span>
                                    <h3 className="" style={{ color: '#fff', fontSize: '3rem', fontWeight: '700' }}>{servicesTitle}</h3>
                                    <p className="desc wow fadeInUp" data-wow-delay=".5s" style={{ maxWidth: '700px', margin: '20px auto 0', fontSize: '18px', color: '#94a3b8' }}>
                                        {servicesDesc}
                                    </p>
                                </div>
                            </div>
                        </div>
                        <div className="row row-gap-4 mt-5">
                            {services.map((service, index) => (
                                <div className="col-lg-4 col-md-6" key={index}>
                                    <div className="service-item style-2 wow fadeInUp" data-wow-delay={`.${index + 2}s`}
                                        style={{
                                            background: '#151d30',
                                            padding: '40px 30px',
                                            borderRadius: '12px',
                                            transition: 'all 0.3s ease',
                                            height: '100%',
                                            border: '1px solid rgba(255, 255, 255, 0.05)',
                                            position: 'relative',
                                            overflow: 'hidden',
                                            display: 'flex',
                                            flexDirection: 'column'
                                        }}
                                        onMouseEnter={(e) => {
                                            e.currentTarget.style.transform = 'translateY(-10px)';
                                            e.currentTarget.style.borderColor = '#3b82f6';
                                        }}
                                        onMouseLeave={(e) => {
                                            e.currentTarget.style.transform = 'translateY(0)';
                                            e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.05)';
                                        }}
                                    >
                                        <div className="service-icon" style={{
                                            marginBottom: '25px',
                                            width: '60px',
                                            height: '60px',
                                            borderRadius: '50%',
                                            background: '#1e293b',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            transition: 'all 0.3s ease'
                                        }}>
                                            <i className="tji-service" style={{ fontSize: '24px', color: '#3b82f6' }}></i>
                                        </div>
                                        <div className="">
                                            <h4 className="title" style={{ fontSize: '20px', fontWeight: '700', marginBottom: '15px', color: '#fff' }}>{service.title}</h4>
                                            <p style={{ fontSize: '15px', lineHeight: '1.6', color: '#94a3b8' }}>{service.desc}</p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Future Section */}
                <section className="tj-about-section section-gap" style={{ backgroundColor: '#0B0F19', padding: '100px 0' }}>
                    <div className="container">
                        <div className="row align-items-center">
                            <div className="col-lg-12">
                                <div className="about-content-one">
                                    <div className="sec-heading style-2 text-center">
                                        <span className="sub-title wow fadeInUp" data-wow-delay=".3s" style={{ color: '#3b82f6', letterSpacing: '2px', fontWeight: '600' }}><i className="tji-box"></i> {futureSubtitle}</span>
                                        <h2 className="sec-title title-anim" style={{ color: '#fff', fontSize: '3rem' }}>{futureTitle}</h2>
                                        <p className="desc wow fadeInUp" data-wow-delay=".5s" style={{ maxWidth: '800px', margin: '20px auto', color: '#94a3b8', fontSize: '18px' }}>
                                            {futureDesc}
                                        </p>
                                    </div>

                                    <div className="row mt-5">
                                        {futurePillars.map((pillar, index) => (
                                            <div className="col-md-6 mb-4" key={index}>
                                                <div style={{
                                                    background: '#151d30',
                                                    padding: '40px',
                                                    borderRadius: '12px',
                                                    height: '100%',
                                                    border: '1px solid rgba(255, 255, 255, 0.03)',
                                                    transition: 'all 0.3s ease'
                                                }}
                                                    onMouseEnter={(e) => { e.currentTarget.style.borderColor = '#3b82f6'; }}
                                                    onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.03)'; }}
                                                >
                                                    <div style={{ display: 'flex', alignItems: 'center', marginBottom: '20px' }}>
                                                        <div style={{
                                                            width: '50px',
                                                            height: '50px',
                                                            borderRadius: '50%',
                                                            background: '#1e293b',
                                                            display: 'flex',
                                                            alignItems: 'center',
                                                            justifyContent: 'center',
                                                            marginRight: '20px'
                                                        }}>
                                                            <i className="tji-dashboard" style={{ color: '#3b82f6', fontSize: '20px' }}></i>
                                                        </div>
                                                        <div>
                                                            <h3 className="h4 wow fadeInUp" data-wow-delay=".3s" style={{ color: '#fff', fontWeight: 'bold', fontSize: '20px', margin: 0 }}>{pillar.title}</h3>
                                                            <h4 className="h6 wow fadeInUp" data-wow-delay=".4s" style={{ textTransform: 'uppercase', letterSpacing: '1px', color: '#3b82f6', fontSize: '12px', margin: '5px 0 0' }}>{pillar.focus}</h4>
                                                        </div>
                                                    </div>
                                                    <p className="wow fadeInUp" data-wow-delay=".5s" style={{ marginBottom: '30px', fontSize: '15px', color: '#94a3b8' }}>{pillar.desc}</p>
                                                    <ul className="list-gap-2 mt-3 wow fadeInUp" data-wow-delay=".6s" style={{ listStyle: 'none', padding: 0 }}>
                                                        {pillar.list.map((item, i) => (
                                                            <li key={i} style={{ marginBottom: '10px', display: 'flex', alignItems: 'center', color: '#cbd5e1' }}>
                                                                <span style={{
                                                                    display: 'inline-flex',
                                                                    alignItems: 'center',
                                                                    justifyContent: 'center',
                                                                    width: '8px',
                                                                    height: '8px',
                                                                    borderRadius: '50%',
                                                                    background: '#3b82f6',
                                                                    marginRight: '15px'
                                                                }}>
                                                                </span>
                                                                <span style={{ fontSize: '14px' }}>{item.text}</span>
                                                            </li>
                                                        ))}
                                                    </ul>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Sectors Section */}
                <section className="tj-service-section section-gap" style={{ backgroundColor: '#0B0F19' }}>
                    <div className="container">
                        <div className="row">
                            <div className="col-lg-12">
                                <div className="sec-heading text-center">
                                    <span className="sub-title wow fadeInUp" data-wow-delay=".3s" style={{ color: '#3b82f6', letterSpacing: '2px', fontWeight: '600' }}><i className="tji-box"></i> {sectorsSubtitle}</span>
                                    <h2 className="sec-title title-anim" style={{ color: '#fff' }}>{sectorsTitle}</h2>
                                    <p className="desc wow fadeInUp" data-wow-delay=".5s" style={{ maxWidth: '800px', margin: '0 auto', color: '#94a3b8' }}>
                                        {sectorsDesc}
                                    </p>
                                </div>
                            </div>
                        </div>
                        <div className="row row-gap-4 mt-4">
                            {sectors.map((sector, index) => (
                                <div className="col-lg-4 col-md-6" key={index}>
                                    <div className="service-item style-2 wow fadeInUp" data-wow-delay={`.${index + 2}s`}
                                        style={{
                                            background: '#151d30', // Solid dark card
                                            padding: '40px 35px',
                                            borderRadius: '12px',
                                            transition: 'all 0.3s ease',
                                            height: '100%',
                                            border: '1px solid rgba(255, 255, 255, 0.05)', // Subtle border, no left accent
                                            boxShadow: 'none',// Removed heavy shadow
                                            flexDirection: 'column'
                                        }}
                                        onMouseEnter={(e) => {
                                            e.currentTarget.style.borderColor = '#3b82f6';
                                            e.currentTarget.style.transform = 'translateY(-5px)';
                                        }}
                                        onMouseLeave={(e) => {
                                            e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.05)';
                                            e.currentTarget.style.transform = 'translateY(0)';
                                        }}
                                    >
                                        <div className="service-icon" style={{ marginBottom: '25px', width: '50px', height: '50px', background: '#1e293b', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                            <i className="tji-layer" style={{ fontSize: '24px', color: '#3b82f6' }}></i>
                                        </div>
                                        <div className="">
                                            <h4 className="title" style={{ fontSize: '20px', fontWeight: '700', color: '#fff', marginBottom: '10px' }}>{sector.title}</h4>
                                            <p style={{ fontSize: '15px', color: '#94a3b8', lineHeight: '1.6' }}>{sector.desc}</p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Compliance Section */}
                <section className="tj-cta-section section-gap section-gap-x" data-bg-image="/assets/images/bg/cta-bg.jpg" style={{ position: 'relative' }}>
                    <div style={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        width: '100%',
                        height: '100%',
                        background: 'linear-gradient(90deg, rgba(11, 15, 25, 0.95) 0%, rgba(11, 15, 25, 0.8) 100%)',
                        zIndex: 1
                    }}></div>
                    <div className="container" style={{ position: 'relative', zIndex: 2 }}>
                        <div className="row">
                            <div className="col-12">
                                <div className="cta-area text-center">
                                    <div className="cta-content" style={{ maxWidth: '800px', margin: '0 auto' }}>
                                        <span className="sub-title wow fadeInUp" data-wow-delay=".3s" style={{ color: '#3b82f6', letterSpacing: '2px', fontWeight: '600', textTransform: 'uppercase' }}><i className="tji-shield"></i> Safety First</span>
                                        <h2 className="title title-anim text-white" style={{ fontSize: '42px', margin: '20px 0', fontWeight: '700' }}>{complianceTitle}</h2>
                                        <p className="desc text-white wow fadeInUp" data-wow-delay=".5s" style={{ fontSize: '18px', opacity: 0.8, color: '#ecf0f1' }}>
                                            {complianceDesc}
                                        </p>
                                        <div className="cta-btn wow fadeInUp" data-wow-delay=".6s" style={{ marginTop: '40px' }}>
                                            <Link className="tj-primary-btn btn-dark" href="/contact">
                                                <span className="btn-text"><span>Get Checked Now</span></span>
                                                <span className="btn-icon"><i className="tji-arrow-right-long"></i></span>
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* FAQ Section */}
                <section className="tj-faq-section section-gap" style={{ backgroundColor: '#0B0F19' }}>
                    <div className="container">
                        <div className="row">
                            <div className="col-lg-12">
                                <div className="sec-heading text-center">
                                    <span className="sub-title wow fadeInUp" data-wow-delay=".3s" style={{ color: '#3b82f6' }}><i className="tji-box"></i>FAQ</span>
                                    <h2 className="sec-title title-anim" style={{ color: '#fff' }}>Common Questions</h2>
                                </div>
                            </div>
                        </div>
                        <div className="row justify-content-center">
                            <div className="col-lg-10">
                                <div className="accordion" id="faqAccordion">
                                    {faqs.map((faq, index) => (
                                        <div className="accordion-item wow fadeInUp" data-wow-delay={`.${index + 2}s`} key={index} style={{ marginBottom: '15px', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '10px', background: '#151d30', overflow: 'hidden' }}>
                                            <h2 className="accordion-header" id={`heading${index}`}>
                                                <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target={`#collapse${index}`} aria-expanded="false" aria-controls={`collapse${index}`}
                                                    style={{ padding: '25px', fontSize: '18px', fontWeight: '600', backgroundColor: '#151d30', boxShadow: 'none', color: '#fff' }}
                                                >
                                                    {faq.q}
                                                </button>
                                            </h2>
                                            <div id={`collapse${index}`} className="accordion-collapse collapse" aria-labelledby={`heading${index}`} data-bs-parent="#faqAccordion">
                                                <div className="accordion-body" style={{ padding: '0 25px 25px', lineHeight: '1.7', color: '#cbd5e1', borderTop: 'none', background: '#151d30' }}>
                                                    {faq.a}
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Contact Section */}
                <section className="tj-contact-section h4-contact-section section-gap section-gap-x" style={{ backgroundColor: '#0B0F19' }}>
                    <div className="container">
                        <div className="row">
                            <div className="col-lg-6">
                                <div className="contact-form style-3 wow fadeInUp" data-wow-delay=".4s" style={{ background: '#151d30', padding: '40px', borderRadius: '20px', border: '1px solid rgba(255, 255, 255, 0.05)' }}>
                                    <div className="sec-heading style-4">
                                        <span className="sub-title" style={{ color: '#3b82f6' }}><i className="tji-box"></i>Get in Touch</span>
                                        <h2 className="sec-title title-anim" style={{ color: '#fff' }}>Drop us a Line Here.</h2>
                                    </div>
                                    <form onSubmit={handleSubmit}>
                                        <div className="row wow fadeInUp" data-wow-delay=".5s">
                                            <div className="col-sm-6">
                                                <div className="form-input">
                                                    <label className="cf-label" style={{ color: '#94a3b8' }}>Full Name *</label>
                                                    <input
                                                        type="text"
                                                        name="cfName"
                                                        value={data.cfName}
                                                        onChange={(e) => setData('cfName', e.target.value)}
                                                        required
                                                        style={{ background: '#0B0F19', border: '1px solid #334155', color: '#fff', borderRadius: '8px' }}
                                                    />
                                                    {errors.cfName && <span className="text-danger">{errors.cfName}</span>}
                                                </div>
                                            </div>
                                            <div className="col-sm-6">
                                                <div className="form-input">
                                                    <label className="cf-label" style={{ color: '#94a3b8' }}>Email Address *</label>
                                                    <input
                                                        type="email"
                                                        name="cfEmail"
                                                        value={data.cfEmail}
                                                        onChange={(e) => setData('cfEmail', e.target.value)}
                                                        required
                                                        style={{ background: '#0B0F19', border: '1px solid #334155', color: '#fff', borderRadius: '8px' }}
                                                    />
                                                    {errors.cfEmail && <span className="text-danger">{errors.cfEmail}</span>}
                                                </div>
                                            </div>
                                            <div className="col-sm-6">
                                                <div className="form-input">
                                                    <label className="cf-label" style={{ color: '#94a3b8' }}>Phone number *</label>
                                                    <input
                                                        type="tel"
                                                        name="cfPhone"
                                                        value={data.cfPhone}
                                                        onChange={(e) => setData('cfPhone', e.target.value)}
                                                        required
                                                        style={{ background: '#0B0F19', border: '1px solid #334155', color: '#fff', borderRadius: '8px' }}
                                                    />
                                                    {errors.cfPhone && <span className="text-danger">{errors.cfPhone}</span>}
                                                </div>
                                            </div>
                                            <div className="col-sm-6">
                                                <div className="form-input">
                                                    <div className="tj-nice-select-box">
                                                        <div className="tj-select">
                                                            <label className="cf-label" style={{ color: '#94a3b8' }}>Choose an option</label>
                                                            <select
                                                                name="cfSubject"
                                                                value={data.cfSubject}
                                                                onChange={(e) => setData('cfSubject', e.target.value)}
                                                                style={{ background: '#0B0F19', border: '1px solid #334155', color: '#fff', borderRadius: '8px' }}
                                                            >
                                                                <option value="Business Strategy" style={{ color: '#000' }}>Business Strategy</option>
                                                                <option value="Customer Experience" style={{ color: '#000' }}>Customer Experience</option>
                                                                <option value="Sustainability and ESG" style={{ color: '#000' }}>Sustainability and ESG</option>
                                                                <option value="Training and Development" style={{ color: '#000' }}>Training and Development</option>
                                                                <option value="IT Support & Maintenance" style={{ color: '#000' }}>IT Support & Maintenance</option>
                                                                <option value="Marketing Strategy" style={{ color: '#000' }}>Marketing Strategy</option>
                                                            </select>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="col-sm-12">
                                                <div className="form-input message-input">
                                                    <label className="cf-label" style={{ color: '#94a3b8' }}>Message here... *</label>
                                                    <textarea
                                                        name="cfMessage"
                                                        value={data.cfMessage}
                                                        onChange={(e) => setData('cfMessage', e.target.value)}
                                                        required
                                                        style={{ background: '#0B0F19', border: '1px solid #334155', color: '#fff', borderRadius: '8px' }}
                                                    ></textarea>
                                                    {errors.cfMessage && <span className="text-danger">{errors.cfMessage}</span>}
                                                </div>
                                            </div>
                                            <div className="submit-btn" style={{ marginTop: '20px' }}>
                                                <button className="tj-primary-btn" type="submit" disabled={processing} style={{ width: '100%', justifyContent: 'center' }}>
                                                    <span className="btn-text"><span>{processing ? 'Sending...' : 'Send Message'}</span></span>
                                                    <span className="btn-icon"><i className="tji-arrow-right-long"></i></span>
                                                </button>
                                            </div>
                                        </div>
                                    </form>
                                </div>
                            </div>
                            <div className="col-lg-6">
                                <div className="testimonial-wrapper-3 wow fadeInUp" data-wow-delay=".5s" style={{ height: '100%', background: 'transparent' }}>
                                    <div className="swiper testimonial-slider-2 h4-testimonial" style={{ height: '100%' }}>
                                        <div className="about-content-area h6-about-content style-1 wow fadeInLeft" data-wow-delay=".2s" style={{ background: '#151d30', padding: '50px', borderRadius: '20px', height: '100%', border: '1px solid rgba(255,255,255,0.05)' }}>
                                            <div className="sec-heading style-2 style-6">
                                                <h2 className="sec-title title-anim" style={{ color: '#fff', fontSize: '2.5rem' }}>Driving Innovation for Smarter, Stronger, and Sustainable Growth</h2>
                                                <p className="desc wow fadeInUp" data-wow-delay=".8s" style={{ color: '#cbd5e1', fontSize: '18px', marginTop: '20px' }}>We combine data-driven insights with cutting-edge strategies to help businesses optimize performance, enhance customer experiences, and achieve measurable success.</p>
                                            </div>
                                            <div className="h6-about-funfact-wrapper" style={{ marginTop: '40px', borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '30px' }}>
                                                <div className="h6-about-funfact">
                                                    <div className="countup-item">
                                                        <div className="inline-content">
                                                            <span className="odometer countup-number" data-count="500" style={{ color: '#ED9435', fontSize: '40px', fontWeight: 'bold' }}>500</span>
                                                            <span className="count-plus" style={{ color: '#ED9435', fontSize: '40px', fontWeight: 'bold' }}>+</span>
                                                        </div>
                                                        <span className="count-text" style={{ color: '#cbd5e1' }}>Successful Projects Delivered Globally.</span>
                                                    </div>
                                                    <div className="countup-item" style={{ marginTop: '20px' }}>
                                                        <div className="inline-content">
                                                            <span className="odometer countup-number" data-count="3" style={{ color: '#ED9435', fontSize: '40px', fontWeight: 'bold' }}>3</span>
                                                            <span className="count-plus" style={{ color: '#ED9435', fontSize: '40px', fontWeight: 'bold' }}>X</span>
                                                        </div>
                                                        <span className="count-text" style={{ color: '#cbd5e1' }}>Faster Business Growth with Our Solutions.</span>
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
            </main>
        </FrontendLayout>
    );
};

export default IndustryPageLayout;
