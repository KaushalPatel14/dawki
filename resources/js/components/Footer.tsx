import { Link } from '@inertiajs/react';
import React from 'react';

const Footer: React.FC = () => {
    return (
        /* start: Footer Section */
        <footer className="tj-footer-section footer-1 section-gap-x">
            <div className="footer-main-area">
                <div className="container">
                    <div className="row justify-content-between">
                        <div className="col-xl-3 col-md-6">
                            <div className="footer-widget footer-col-1 wow fadeInUp" data-wow-delay=".1s">
                                <div className="footer-logo">
                                    <Link href="/">
                                        <img src="/assets/images/logos/DawkiInfotech_footer.jpg" alt="Logos" />
                                    </Link>
                                </div>
                                <div className="footer-text">
                                    <p>
                                        We delivers end-to-end tech solutions that simplify digital transformation for fast-growing
                                        enterprises.
                                    </p>
                                </div>
                                <div className="social-links style-3">
                                    <ul>
                                        <li>
                                            <a href="https://www.facebook.com/dawkiinfotech/" target="_blank" rel="noreferrer">
                                                <i className="fa-brands fa-facebook-f"></i>
                                            </a>
                                        </li>
                                        <li>
                                            <a href="https://www.instagram.com/dawki_infotech/" target="_blank" rel="noreferrer">
                                                <i className="fa-brands fa-instagram"></i>
                                            </a>
                                        </li>
                                        <li>
                                            <a href="https://x.com/DawkiInfotech" target="_blank" rel="noreferrer">
                                                <i className="fa-brands fa-x-twitter"></i>
                                            </a>
                                        </li>
                                        <li>
                                            <a href="https://www.linkedin.com/company/dawki-infotech-private-limited/posts/?feedView=all" target="_blank" rel="noreferrer">
                                                <i className="fa-brands fa-linkedin-in"></i>
                                            </a>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </div>

                        <div className="col-xl-2 col-md-6">
                            <div className="footer-widget widget-contact footer-col-2 widget-nav-menu wow fadeInUp" data-wow-delay=".3s">
                                <h5 className="title">Services</h5>
                                <ul>
                                    <li><Link href="/services/software-engineering/custom-software-development">Custom Software Development</Link></li>
                                    <li><Link href="/services/software-engineering/web-application-development">Web Application Development</Link></li>
                                    <li><Link href="/services/software-engineering/mobile-app-development">Mobile App Development</Link></li>
                                    <li><Link href="/services/software-engineering/cloud-services">Cloud Services</Link></li>
                                    <li><Link href="/services/ai-data/ai-strategy-consulting">AI Strategy Consulting</Link></li>
                                    <li><Link href="/services/digital-marketing/marketing-strategy">Digital Marketing</Link></li>
                                </ul>
                            </div>
                        </div>

                        <div className="col-xl-2 col-md-6">
                            <div className="footer-widget widget-contact footer-col-3 widget-nav-menu wow fadeInUp" data-wow-delay=".5s">
                                <h5 className="title">Industries</h5>
                                <ul>
                                    <li><Link href="/services/industries/healthcare-apps">Healthcare Apps</Link></li>
                                    <li><Link href="/services/industries/elearning-solutions">eLearning Solutions</Link></li>
                                    <li><Link href="/services/industries/real-estate">Real Estate Management</Link></li>
                                    <li><Link href="/services/industries/performance-management">Performance Management</Link></li>
                                    <li><Link href="/services/industries/financial-apps">Financial apps</Link></li>
                                    <li><Link href="/services/industries/hotels-restaurants">Hotels & Restaurants</Link></li>
                                </ul>
                            </div>
                        </div>

                        <div className="col-xl-2 col-md-6">
                            <div className="footer-widget widget-contact footer-col-4 widget-nav-menu wow fadeInUp" data-wow-delay=".5s">
                                <h5 className="title">Resources</h5>
                                <ul>
                                    <li><Link href="/blog">Blog</Link></li>
                                    <li><Link href="/faq">FAQs</Link></li>
                                    <li><Link href="/about">About Us</Link></li>
                                    <li><Link href="/contact">Contact</Link></li>
                                </ul>
                            </div>
                        </div>

                        <div className="col-xl-3 col-md-6">
                            <div className="footer-widget widget-contact wow fadeInUp" data-wow-delay=".7s">
                                <h5 className="title">Our Office</h5>
                                <div className="footer-contact-info">
                                    <div className="contact-item">
                                        <span>LGF, L-30B, Block H 6, Block L, Malviya Nagar, New Delhi, Delhi 110017</span>
                                    </div>
                                    <div className="contact-item">
                                        <a href="tel:8076096255">P: +91 807 609 6255</a>
                                        <a href="mailto:info@dawkiinfotech.com">M: info@dawkiinfotech.com</a>
                                    </div>
                                    <div className="contact-item">
                                        <span><i className="tji-clock"></i> Mon-Fri 10am-7pm</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="footer-bottom-area">
                <div className="container">
                    <div className="row align-items-end">
                        <div className="col-lg-3">
                            <div className="award-logo-area wow fadeInUp" data-wow-delay=".3s">
                                <div className="award-logo">
                                    <img src="/assets/images/footer/award-logo-white-1.webp" alt="" />
                                </div>
                                <div className="award-logo">
                                    <img src="/assets/images/footer/award-logo-white-2.webp" alt="" />
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-9">
                            <div className="footer-widget widget-subscribe-2 wow fadeInUp" data-wow-delay=".5s">
                                <h3 className="title">Subscribe to Our Newsletter.</h3>
                                <div className="subscribe-form">
                                    <form action="#">
                                        <input type="email" name="email" placeholder="Enter email" />
                                        <button type="submit"><i className="tji-plane"></i></button>
                                        <label htmlFor="agree">
                                            <input id="agree" type="checkbox" /> Agree to our <a href="#">Terms & Condition?</a>
                                        </label>
                                    </form>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="tj-copyright-area-2">
                <div className="container">
                    <div className="row">
                        <div className="col-12">
                            <div className="copyright-content-area">
                                <div className="copyright-text">
                                    <p>&copy; 2025&nbsp;<a href="https://dawkiinfotech.com/" target="_blank" rel="noreferrer">Dawki Infotech Pvt. Ltd.</a> All right reserved</p>
                                </div>
                                <div className="social-links style-3">
                                    <img src="/assets/images/footer/jj-e1754746873354.webp" alt="Image" height="40" />
                                </div>
                                <div className="copyright-menu">
                                    <ul>
                                        <li><a href="#">Privacy Policy</a></li>
                                        <li><a href="#">Terms & Condition</a></li>
                                    </ul>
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
        </footer>
        /* end: Footer Section */
    );
};

export default Footer;
