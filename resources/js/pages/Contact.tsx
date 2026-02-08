import { Head, Link, useForm } from '@inertiajs/react';
import FrontendLayout from '@/layouts/FrontendLayout';
import { useEffect } from 'react';

export default function Contact() {
    const { data, setData, post, processing, errors, reset, wasSuccessful } = useForm({
        cfName: '',
        cfEmail: '',
        cfPhone: '',
        cfSubject: '',
        cfMessage: '',
    });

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

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        post('/contact', {
            onSuccess: () => reset(),
        });
    };

    return (
        <FrontendLayout>
            <Head title="Contact Us - Get in Touch" />

            {/* Breadcrumb Section */}
            <section className="tj-page-header section-gap-x" data-bg-image="/assets/images/bg/pheader-bg.webp">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-12">
                            <div className="tj-page-header-content text-center">
                                <h1 className="tj-page-title">Contact Us</h1>
                                <div className="tj-page-link">
                                    <span><i className="tji-home"></i></span>
                                    <span>
                                        <Link href="/">Home</Link>
                                    </span>
                                    <span><i className="tji-arrow-right"></i></span>
                                    <span>Contact Us</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="page-header-overlay" data-bg-image="/assets/images/shape/pheader-overlay.webp"></div>
            </section>

            {/* start: Contact Top Section */}
            <div className="tj-contact-area section-gap">
                <div className="container">
                    <div className="row">
                        <div className="col-12">
                            <div className="sec-heading text-center">
                                <span className="sub-title wow fadeInUp" data-wow-delay=".1s">
                                    <i className="tji-box"></i>Contact info
                                </span>
                                <h2 className="sec-title title-anim">
                                    <span>Reach</span> Out to Us
                                </h2>
                            </div>
                        </div>
                    </div>
                    <div className="row row-gap-4">
                        <div className="col-xl-3 col-lg-6 col-sm-6">
                            <div className="contact-item style-2 wow fadeInUp" data-wow-delay=".3s">
                                <div className="contact-icon">
                                    <i className="tji-location-3"></i>
                                </div>
                                <h3 className="contact-title">Our Location</h3>
                                <p>LGF, L-30B, Block H 6, Block L, Malviya Nagar, New Delhi, Delhi 110017</p>
                            </div>
                        </div>
                        <div className="col-xl-3 col-lg-6 col-sm-6">
                            <div className="contact-item style-2 wow fadeInUp" data-wow-delay=".5s">
                                <div className="contact-icon">
                                    <i className="tji-envelop"></i>
                                </div>
                                <h3 className="contact-title">Email us</h3>
                                <ul className="contact-list">
                                    <li>
                                        <a href="mailto:info@dawkiinfotech.com">info@dawkiinfotech.com</a>
                                    </li>
                                    <li>
                                        <a href="mailto:support@dawkiinfotech.com">support@dawkiinfotech.com</a>
                                    </li>
                                </ul>
                            </div>
                        </div>
                        <div className="col-xl-3 col-lg-6 col-sm-6">
                            <div className="contact-item style-2 wow fadeInUp" data-wow-delay=".7s">
                                <div className="contact-icon">
                                    <i className="tji-phone"></i>
                                </div>
                                <h3 className="contact-title">Call us</h3>
                                <ul className="contact-list">
                                    <li>
                                        <a href="tel:+918076096255">+91 807 609 6255</a>
                                    </li>
                                </ul>
                            </div>
                        </div>
                        <div className="col-xl-3 col-lg-6 col-sm-6">
                            <div className="contact-item style-2 wow fadeInUp" data-wow-delay=".9s">
                                <div className="contact-icon">
                                    <i className="tji-chat"></i>
                                </div>
                                <h3 className="contact-title">Business Hours</h3>
                                <ul className="contact-list">
                                    <li>Mon-Fri: 10am-7pm</li>
                                    <li className="active">
                                        <Link href="/contact">Need help?</Link>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            {/* end: Contact Top Section */}

            {/* start: Contact Section */}
            <section className="tj-contact-section-2 section-bottom-gap">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-6">
                            <div className="contact-form wow fadeInUp" data-wow-delay=".1s">
                                <h3 className="title">Feel Free to Get in Touch or Visit our Location.</h3>
                                {wasSuccessful && (
                                    <div className="alert alert-success mb-4" style={{ color: 'green', marginBottom: '20px' }}>
                                        Your message has been sent successfully!
                                    </div>
                                )}
                                <form onSubmit={handleSubmit} id="contact-form">
                                    <div className="row">
                                        <div className="col-sm-6">
                                            <div className="form-input">
                                                <input
                                                    type="text"
                                                    name="cfName"
                                                    value={data.cfName}
                                                    onChange={e => setData('cfName', e.target.value)}
                                                    required
                                                />
                                                <label className="cf-label">
                                                    Full Name <span>*</span>
                                                </label>
                                                {errors.cfName && <div className="text-red-500 text-xs mt-1">{errors.cfName}</div>}
                                            </div>
                                        </div>
                                        <div className="col-sm-6">
                                            <div className="form-input">
                                                <input
                                                    type="email"
                                                    name="cfEmail"
                                                    value={data.cfEmail}
                                                    onChange={e => setData('cfEmail', e.target.value)}
                                                    required
                                                />
                                                <label className="cf-label">
                                                    Email Address <span>*</span>
                                                </label>
                                                {errors.cfEmail && <div className="text-red-500 text-xs mt-1">{errors.cfEmail}</div>}
                                            </div>
                                        </div>
                                        <div className="col-sm-6">
                                            <div className="form-input">
                                                <input
                                                    type="tel"
                                                    name="cfPhone"
                                                    value={data.cfPhone}
                                                    onChange={e => setData('cfPhone', e.target.value)}
                                                    required
                                                />
                                                <label className="cf-label">
                                                    Phone number <span>*</span>
                                                </label>
                                                {errors.cfPhone && <div className="text-red-500 text-xs mt-1">{errors.cfPhone}</div>}
                                            </div>
                                        </div>
                                        <div className="col-sm-6">
                                            <div className="form-input">
                                                <div className="tj-nice-select-box">
                                                    <div className="tj-select">
                                                        <select
                                                            name="cfSubject"
                                                            value={data.cfSubject}
                                                            onChange={e => setData('cfSubject', e.target.value)}
                                                            required
                                                        >
                                                            <option value="">Choose an option</option>
                                                            <option value="custom-software-development">Custom Software Development</option>
                                                            <option value="web-application-development">Web Application Development</option>
                                                            <option value="mobile-app-development">Mobile App Development</option>
                                                            <option value="cloud-services">Cloud Services</option>
                                                            <option value="ai-strategy-consulting">AI Strategy Consulting</option>
                                                            <option value="digital-marketing">Digital Marketing</option>
                                                            <option value="other">Other</option>
                                                        </select>
                                                    </div>
                                                </div>
                                                {errors.cfSubject && <div className="text-red-500 text-xs mt-1">{errors.cfSubject}</div>}
                                            </div>
                                        </div>
                                        <div className="col-sm-12">
                                            <div className="form-input message-input">
                                                <textarea
                                                    name="cfMessage"
                                                    id="message"
                                                    value={data.cfMessage}
                                                    onChange={e => setData('cfMessage', e.target.value)}
                                                    required
                                                ></textarea>
                                                <label className="cf-label">
                                                    Type message <span>*</span>
                                                </label>
                                                {errors.cfMessage && <div className="text-red-500 text-xs mt-1">{errors.cfMessage}</div>}
                                            </div>
                                        </div>
                                        <div className="submit-btn">
                                            <button
                                                className="tj-primary-btn"
                                                type="submit"
                                                disabled={processing}
                                            >
                                                <span className="btn-text">
                                                    <span>{processing ? 'Sending...' : 'Submit Now'}</span>
                                                </span>
                                                <span className="btn-icon">
                                                    <i className="tji-arrow-right-long"></i>
                                                </span>
                                            </button>
                                        </div>
                                    </div>
                                </form>
                            </div>
                        </div>
                        <div className="col-lg-6">
                            <div className="map-area wow fadeInUp" data-wow-delay=".3s">
                                <iframe
                                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3503.1234567890123!2d77.2089!3d28.5355!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce2a0a0a0a0a0%3A0x0!2sMalviya%20Nagar%2C%20New%20Delhi%2C%20Delhi%20110017!5e0!3m2!1sen!2sin!4v1234567890123!5m2!1sen!2sin"
                                    width="100%"
                                    height="100%"
                                    style={{ border: 0 }}
                                    allowFullScreen
                                    loading="lazy"
                                    referrerPolicy="no-referrer-when-downgrade"
                                    title="Dawki Infotech Location"
                                ></iframe>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            {/* end: Contact Section */}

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
