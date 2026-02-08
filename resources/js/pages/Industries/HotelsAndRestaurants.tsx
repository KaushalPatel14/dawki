import React from 'react';
import IndustryPageLayout from './IndustryPageLayout';

const HotelsAndRestaurants = () => {
    const stats = [
        { icon: "tji-growth", number: "12", suffix: "+", label: "Years in Hospitality", desc: "Helping businesses deliver exceptional guest experiences." },
        { icon: "tji-complete", number: "300", suffix: "+", label: "Clients Served", desc: "From boutique hotels to global restaurant chains." },
        { icon: "tji-user-2", number: "80", suffix: "+", label: "Hospitality Experts", desc: "Passionate about travel, food, and technology." },
        { icon: "tji-timer", number: "40", suffix: "%", label: "Efficiency Boost", desc: "Average operational efficiency increase for our clients." },
    ];

    const services = [
        { title: "Hotel Management Systems", desc: "Comprehensive property management and reservation systems." },
        { title: "Restaurant POS", desc: "Efficient point-of-sale systems for dining establishments." },
        { title: "Online Ordering Apps", desc: "Custom mobile apps for food delivery and takeaway." },
        { title: "Guest Engagement Tools", desc: "Solutions to personalize and enhance the guest journey." },
        { title: "Inventory Management", desc: "Real-time tracking of stock and supplies." },
        { title: "Kitchen Display Systems", desc: "Streamlining kitchen operations and order flow." },
        { title: "Loyalty Programs", desc: "Digital loyalty solutions to retain customers." },
        { title: "Review Management", desc: "Tools to monitor and respond to online reviews." },
    ];

    const futurePillars = [
        {
            title: "Future of Hospitality",
            focus: "Focus: Personalization and Convenience",
            desc: "Creating seamless and memorable experiences for guests.",
            list: [
                { icon: "tji-check text-primary", text: "Contactless Check-in/out" },
                { icon: "tji-check text-primary", text: "Smart Room Controls" },
                { icon: "tji-check text-primary", text: "AI Concierge" },
                { icon: "tji-check text-primary", text: "Hyper-personalization" },
                { icon: "tji-check text-primary", text: "Voice-activated Services" },
            ]
        },
        {
            title: "Operational Excellence",
            focus: "Focus: Efficiency and Profitability",
            desc: "Optimizing back-of-house operations to drive profitability.",
            list: [
                { icon: "tji-check text-primary", text: "Automated Staff Scheduling" },
                { icon: "tji-check text-primary", text: "Predictive Maintenance" },
                { icon: "tji-check text-primary", text: "Revenue Management" },
                { icon: "tji-check text-primary", text: "Food Waste Reduction" },
                { icon: "tji-check text-primary", text: "Supply Chain Optimization" },
            ]
        }
    ];

    const sectors = [
        { title: "Hotels & Resorts", desc: "Technology for luxury, business, and leisure properties." },
        { title: "Restaurants & Cafes", desc: "Solutions for fine dining, QSR, and fast casual." },
        { title: "Travel Agencies", desc: "Booking engines and travel management tools." },
        { title: "Casinos & Entertainment", desc: "Integrated systems for gaming and hospitality venues." },
        { title: "Short-term Rentals", desc: "Management platforms for vacation rentals and apartments." },
        { title: "Food Delivery Services", desc: "Aggregator platforms and delivery logistics." },
    ];

    const faqs = [
        { q: "Do your systems integrate with OTAs?", a: "Yes, we offer seamless integration with major Online Travel Agencies." },
        { q: "Can you build a branded app for my hotel?", a: "Absolutely. We create white-label apps that reflect your brand identity." },
        { q: "Is the data secure?", a: "We prioritize guest data security and comply with standards like PCI-DSS." },
    ];

    return (
        <IndustryPageLayout
            pageTitle="Hotels and Restaurants"
            heroTitle="Redefining Hospitality with Digital Solutions"
            heroDesc="Empowering hotels and restaurants to deliver superior guest experiences through technology."
            heroBgImage="/assets/images/bg/3.jpg"
            statsTitle="Experience & Excellence"
            statsSubtitle="OUR SUCCESS"
            stats={stats}
            servicesTitle="Tech for Modern Hospitality"
            servicesSubtitle="Our Services"
            servicesDesc="We provide a full suite of digital services to streamline operations and delight guests."
            services={services}
            futureTitle="The Next Era of Guest Experience"
            futureSubtitle="Innovation"
            futureDesc="Leveraging AI and IoT to create the smart hotels and restaurants of tomorrow."
            futurePillars={futurePillars}
            sectorsTitle="Serving the Hospitality Industry"
            sectorsSubtitle="Sectors"
            sectorsDesc="From local eateries to global hotel chains, we service all scale of businesses."
            sectors={sectors}
            complianceTitle="Data & Payment Security"
            complianceDesc="We ensure all guest data and payment information is handled securely and in compliance with global standards."
            faqs={faqs}
        />
    );
};

export default HotelsAndRestaurants;
