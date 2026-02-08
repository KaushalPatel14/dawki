import React from 'react';
import IndustryPageLayout from './IndustryPageLayout';

const RealEstateManagement = () => {
    const stats = [
        { icon: "tji-growth", number: "10", suffix: "+", label: "Years in PropTech", desc: "Innovating the real estate sector with technology." },
        { icon: "tji-complete", number: "1M+", suffix: "SqFt", label: "Managed Digitally", desc: "Properties managed through our software solutions." },
        { icon: "tji-user-2", number: "500", suffix: "+", label: "Agents Empowered", desc: "Tools that help agents sell and lease faster." },
        { icon: "tji-timer", number: "24/7", suffix: "", label: "Support", desc: "Continuous uptime for critical property systems." },
    ];

    const services = [
        { title: "Property Management Software", desc: "Centralized platform for leasing, maintenance, and tenant communication." },
        { title: "Real Estate Marketplaces", desc: "Listing portals for buying, selling, and renting properties." },
        { title: "Virtual Tours (VR/AR)", desc: "Immersive property viewing experiences for remote buyers." },
        { title: "CRM for Real Estate", desc: "Managing leads, interactions, and deals for agents." },
        { title: "Facility Management", desc: "Tools to track assets, maintenance requests, and vendors." },
        { title: "Construction Management", desc: "Project management software for construction projects." },
        { title: "Smart Home Integration", desc: "Connecting properties with IoT devices for automation." },
        { title: "Investment Analysis", desc: "Data tools for analyzing property value and ROI." },
    ];

    const futurePillars = [
        {
            title: "Future of Real Estate",
            focus: "Focus: Smart and Sustainable",
            desc: "Building the cities of tomorrow with smart technology.",
            list: [
                { icon: "tji-check text-primary", text: "Smart Buildings (IoT)" },
                { icon: "tji-check text-primary", text: "Blockchain Title Transfers" },
                { icon: "tji-check text-primary", text: "AI Property Valuation" },
                { icon: "tji-check text-primary", text: "Energy Management" },
                { icon: "tji-check text-primary", text: "Virtual Staging" },
            ]
        },
        {
            title: "Digital Operations",
            focus: "Focus: Efficiency and Transparency",
            desc: "Streamlining the complex workflows of real estate.",
            list: [
                { icon: "tji-check text-primary", text: "Automated Leasing" },
                { icon: "tji-check text-primary", text: "Predictive Maintenance" },
                { icon: "tji-check text-primary", text: "Digital Contracts" },
                { icon: "tji-check text-primary", text: "Tenant Experience Apps" },
                { icon: "tji-check text-primary", text: "Data-Driven Decisions" },
            ]
        }
    ];

    const sectors = [
        { title: "Residential Real Estate", desc: "Solutions for apartments, condos, and housing communities." },
        { title: "Commercial Real Estate", desc: "Office spaces, retail parks, and warehouses." },
        { title: "Property Developers", desc: "Tools for planning, construction, and sales." },
        { title: "Real Estate Agencies", desc: "Branding and operational tools for brokerages." },
        { title: "HOAs & Communities", desc: "Management platforms for community associations." },
        { title: "Co-working Spaces", desc: "Booking and management systems for shared workspaces." },
    ];

    const faqs = [
        { q: "Do you support MLS integration?", a: "Yes, we can integrate with Multiple Listing Services (MLS) for up-to-date listings." },
        { q: "Can tenants pay rent online?", a: "Our property management solutions include secure payment gateways for rent collection." },
        { q: "Is the software scalable?", a: "Yes, our solutions scale from single properties to large portfolios seamlessly." },
    ];

    return (
        <IndustryPageLayout
            pageTitle="Real Estate Management"
            heroTitle="Digital Transformation for Real Estate"
            heroDesc="Innovative PropTech solutions to streamline property management, sales, and tenant experiences."
            heroBgImage="/assets/images/bg/3.jpg"
            statsTitle="Building the Future"
            statsSubtitle="OUR KEY STATS"
            stats={stats}
            servicesTitle="Comprehensive PropTech Services"
            servicesSubtitle="What We Do"
            servicesDesc="End-to-end technology services for the modern real estate lifecycle."
            services={services}
            futureTitle="Smart, Connected, Sustainable"
            futureSubtitle="Vision"
            futureDesc="Leveraging technology to create smarter buildings and deeper connections."
            futurePillars={futurePillars}
            sectorsTitle="Serving the Property Sector"
            sectorsSubtitle="Industries"
            sectorsDesc="We work with developers, managers, and agents across the real estate spectrum."
            sectors={sectors}
            complianceTitle="Compliance & Standards"
            complianceDesc="We verify compliance with local housing laws and data protection standards."
            faqs={faqs}
        />
    );
};

export default RealEstateManagement;
