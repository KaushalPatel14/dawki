import React from 'react';
import IndustryPageLayout from './IndustryPageLayout';

const FinancialApps = () => {
    const stats = [
        { icon: "tji-growth", number: "15", suffix: "+", label: "Years in FinTech", desc: "Expertise in building secure financial technologies." },
        { icon: "tji-complete", number: "200", suffix: "+", label: "FinTech Projects", desc: "Delivered solutions for banks, insurers, and startups." },
        { icon: "tji-user-2", number: "50", suffix: "+", label: "Security Experts", desc: "Dedicated team ensuring data integrity and compliance." },
        { icon: "tji-timer", number: "99.9", suffix: "%", label: "Uptime Guarantee", desc: "Reliable systems for critical financial operations." },
    ];

    const services = [
        { title: "Digital Banking Solutions", desc: "Secure and user-friendly mobile and web banking platforms." },
        { title: "Payment Gateway Integration", desc: "Seamless integration of global payment gateways." },
        { title: "Wealth Management Apps", desc: "Tools for portfolio tracking and investment management." },
        { title: "Lending & Loan Management", desc: "Automated loan origination and management systems." },
        { title: "InsurTech Solutions", desc: "Digital platforms for insurance policy management and claims." },
        { title: "Blockchain & Crypto", desc: "Secure blockchain solutions for transactions and assets." },
        { title: "Fraud Detection Systems", desc: "AI-powered tools to detect and prevent financial fraud." },
        { title: "Regulatory Compliance", desc: "Ensuring adherence to financial regulations and standards." },
    ];

    const futurePillars = [
        {
            title: "Future of Finance",
            focus: "Focus: Security and Speed",
            desc: "Revolutionizing financial services with speed, security, and transparency.",
            list: [
                { icon: "tji-check text-primary", text: "Open Banking APIs" },
                { icon: "tji-check text-primary", text: "Decentralized Finance (DeFi)" },
                { icon: "tji-check text-primary", text: "AI Financial Advisors" },
                { icon: "tji-check text-primary", text: "biometric Authentication" },
                { icon: "tji-check text-primary", text: "Real-time Payments" },
            ]
        },
        {
            title: "Enterprise FinTech",
            focus: "Focus: Efficiency and Scale",
            desc: "Scalable solutions for large financial institutions.",
            list: [
                { icon: "tji-check text-primary", text: "Core Banking Systems" },
                { icon: "tji-check text-primary", text: "Risk Management Tools" },
                { icon: "tji-check text-primary", text: "Automated Trading" },
                { icon: "tji-check text-primary", text: "Regulatory Reporting" },
                { icon: "tji-check text-primary", text: "Data Analytics" },
            ]
        }
    ];

    const sectors = [
        { title: "Retail Banking", desc: "Consumer-facing banking applications." },
        { title: "Investment Firms", desc: "Platforms for trading and asset management." },
        { title: "Insurance Companies", desc: "Policy and claims management solutions." },
        { title: "FinTech Startups", desc: "Innovative MVPs and disruptive financial products." },
        { title: "Credit Unions", desc: "Member-centric banking and lending tools." },
        { title: "Payment Processors", desc: "Secure transaction processing systems." },
    ];

    const faqs = [
        { q: "Is security a priority?", a: "Absolutely. We follow industry-best practices including PCI-DSS compliance and encryption." },
        { q: "Can you build blockchain apps?", a: "Yes, we specialize in blockchain development for secure and transparent transactions." },
        { q: "Do you offer post-launch support?", a: "We provide 24/7 support to ensure your financial applications run smoothly." },
    ];

    return (
        <IndustryPageLayout
            pageTitle="Financial Apps"
            heroTitle="Secure & Scalable FinTech Solutions"
            heroDesc="Driving digital transformation in the financial sector with robust and compliant technology."
            heroBgImage="/assets/images/bg/3.jpg"
            statsTitle="Trust & Innovation"
            statsSubtitle="OUR TRACK RECORD"
            stats={stats}
            servicesTitle="End-to-End Financial Services"
            servicesSubtitle="FinTech Expertise"
            servicesDesc="From banking to insurance, we cover the full spectrum of financial technology."
            services={services}
            futureTitle="Innovating for the Financial Future"
            futureSubtitle="Next Gen Finance"
            futureDesc="Embracing the latest technologies to redefine how the world manages money."
            futurePillars={futurePillars}
            sectorsTitle="Serving the Financial Industry"
            sectorsSubtitle="Sectors"
            sectorsDesc="Partnering with diverse financial institutions to deliver value."
            sectors={sectors}
            complianceTitle="Regulatory Compliance"
            complianceDesc="We ensure strict adherence to financial regulations like PCI-DSS, GDPR, and KYC/AML."
            faqs={faqs}
        />
    );
};

export default FinancialApps;
