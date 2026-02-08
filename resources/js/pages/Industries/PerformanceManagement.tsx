import React from 'react';
import IndustryPageLayout from './IndustryPageLayout';

const PerformanceManagement = () => {
    const stats = [
        { icon: "tji-growth", number: "8", suffix: "+", label: "Years in HR Tech", desc: "Specializing in workforce optimization and analytics." },
        { icon: "tji-complete", number: "150", suffix: "+", label: "Systems Deployed", desc: "Helping companies maximize their human capital." },
        { icon: "tji-user-2", number: "50k", suffix: "+", label: "Employees Managed", desc: "Through our performance management platforms." },
        { icon: "tji-timer", number: "30", suffix: "%", label: "Productivity Gain", desc: "Average increase in workforce productivity." },
    ];

    const services = [
        { title: "Performance Appraisal Systems", desc: "Automated tools for 360-degree feedback and reviews." },
        { title: "Goal Setting & Tracking", desc: "OKRs and KPI tracking aligned with business objectives." },
        { title: "Employee Engagement", desc: "Surveys and tools to measure and improve pulse." },
        { title: "Learning & Development", desc: "Integration with training modules for skill growth." },
        { title: "Compensation Management", desc: "Structured planning for salaries and bonuses." },
        { title: "Succession Planning", desc: "Identifying and grooming future leaders." },
        { title: "HR Analytics", desc: "Data-driven insights into workforce trends." },
        { title: "Continuous Feedback", desc: "Real-time feedback mechanisms for agile teams." },
    ];

    const futurePillars = [
        {
            title: "Future of Work",
            focus: "Focus: Agility and Growth",
            desc: "Adapting performance management for the modern, hybrid workforce.",
            list: [
                { icon: "tji-check text-primary", text: "Real-time Feedback loops" },
                { icon: "tji-check text-primary", text: "AI-driven Insights" },
                { icon: "tji-check text-primary", text: "Skill-based Talent Mobility" },
                { icon: "tji-check text-primary", text: "Wellness Integration" },
                { icon: "tji-check text-primary", text: "Remote Team Management" },
            ]
        },
        {
            title: "Data-Driven HR",
            focus: "Focus: Analytics and Strategy",
            desc: "Moving from intuition to data in people management.",
            list: [
                { icon: "tji-check text-primary", text: "Predictive Attrition Models" },
                { icon: "tji-check text-primary", text: "Performance Bias Detection" },
                { icon: "tji-check text-primary", text: "ROI Analysis of Training" },
                { icon: "tji-check text-primary", text: "Workforce Planning" },
                { icon: "tji-check text-primary", text: "Sentiment Analysis" },
            ]
        }
    ];

    const sectors = [
        { title: "Corporate Enteprises", desc: "Large-scale workforce management solutions." },
        { title: "Startups & SMEs", desc: "Agile performance tools for growing teams." },
        { title: "Staffing Agencies", desc: "Performance tracking for contingent workers." },
        { title: "Government Agencies", desc: "Compliance-focused HR management systems." },
        { title: "Non-Profits", desc: "Maximizing impact through effective people management." },
        { title: "Remote-First Companies", desc: "Tools designed specifically for distributed teams." },
    ];

    const faqs = [
        { q: "Is the data confidential?", a: "Yes, we implement strict access controls and encryption to protect sensitive HR data." },
        { q: "Can it integrate with our payroll?", a: "We support integration with major payroll and HRIS providers." },
        { q: "Is it mobile-friendly?", a: "Our solutions are mobile-first, allowing employees to access goals and feedback anywhere." },
    ];

    return (
        <IndustryPageLayout
            pageTitle="Performance Management"
            heroTitle="Optimize Workforce Potential with Smart Tech"
            heroDesc="Empowering organizations to drive performance, engagement, and growth through innovative software."
            heroBgImage="/assets/images/bg/3.jpg"
            statsTitle="Unlock Potential"
            statsSubtitle="OUR IMPACT"
            stats={stats}
            servicesTitle="Holistic Performance Solutions"
            servicesSubtitle="Our Offerings"
            servicesDesc="Tools and platforms designed to nurture talent and align individual goals with company success."
            services={services}
            futureTitle="Reimagining Performance Management"
            futureSubtitle="Innovation"
            futureDesc="Shifting from annual reviews to continuous, data-driven performance conversations."
            futurePillars={futurePillars}
            sectorsTitle="Industries We Empower"
            sectorsSubtitle="Sectors"
            sectorsDesc="From tech startups to traditional conglomerates, we help all organizations perform better."
            sectors={sectors}
            complianceTitle="HR Compliance & Security"
            complianceDesc="We ensure your performance management processes adhere to labor laws and data privacy regulations."
            faqs={faqs}
        />
    );
};

export default PerformanceManagement;
