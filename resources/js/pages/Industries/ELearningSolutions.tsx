import React from 'react';
import IndustryPageLayout from './IndustryPageLayout';

const ELearningSolutions = () => {
    const stats = [
        { icon: "tji-growth", number: "10", suffix: "+", label: "Years in EdTech", desc: "Decades of experience transforming education through technology." },
        { icon: "tji-complete", number: "500", suffix: "+", label: "Platforms Launched", desc: "Successful LMS and e-learning platforms deployed globally." },
        { icon: "tji-user-2", number: "1M", suffix: "+", label: "Learners Impacted", desc: "Reaching students and professionals across the world." },
        { icon: "tji-timer", number: "99", suffix: "%", label: "Client Satisfaction", desc: "Consistently delivering high-quality educational solutions." },
    ];

    const services = [
        { title: "LMS Development", desc: "Custom Learning Management Systems tailored to your educational needs." },
        { title: "Virtual Classrooms", desc: "Interactive virtual classroom solutions for remote learning." },
        { title: "Courseware Development", desc: "Engaging and interactive course content creation tools." },
        { title: "Student Information Systems", desc: "Comprehensive management of student data and academic records." },
        { title: "Exam & Assessment Tools", desc: "Secure and scalable online examination platforms." },
        { title: "Mobile Learning Apps", desc: "Learning on the go with dedicated mobile applications." },
        { title: "Gamification Solutions", desc: "Integrating game mechanics to enhance learner engagement." },
        { title: "Educational Analytics", desc: "Data-driven insights to track student performance and progress." },
    ];

    const futurePillars = [
        {
            title: "Future of Learning",
            focus: "Focus: Accessibility and Engagement",
            desc: "Leveraging technology to make education accessible to everyone, everywhere.",
            list: [
                { icon: "tji-check text-primary", text: "AI-Powered Tutoring" },
                { icon: "tji-check text-primary", text: "Immersive VR/AR Learning" },
                { icon: "tji-check text-primary", text: "OAdaptive Learning Paths" },
                { icon: "tji-check text-primary", text: "Blockchain Credentialing" },
                { icon: "tji-check text-primary", text: "Micro-learning Platforms" },
            ]
        },
        {
            title: "Enterprise Training",
            focus: "Focus: Skilling and Development",
            desc: "Empowering workforce with continuous learning and development tools.",
            list: [
                { icon: "tji-check text-primary", text: "Corporate LMS" },
                { icon: "tji-check text-primary", text: "Compliance Training" },
                { icon: "tji-check text-primary", text: "Skill Gap Analysis" },
                { icon: "tji-check text-primary", text: "Onboarding Automation" },
                { icon: "tji-check text-primary", text: "Leadership Development" },
            ]
        }
    ];

    const sectors = [
        { title: "K-12 Education", desc: "Digital solutions for primary and secondary education institutions." },
        { title: "Higher Education", desc: "University management systems and online degree platforms." },
        { title: "Corporate Training", desc: "Employee development and compliance training for businesses." },
        { title: "Vocational Training", desc: "Skill-based learning platforms for technical education." },
        { title: "Test Preparation", desc: "Mock test and preparation platforms for competitive exams." },
        { title: "Language Learning", desc: "Apps and tools for learning new languages effectively." },
    ];

    const faqs = [
        { q: "What types of e-learning solutions do you build?", a: "We build everything from custom LMS and virtual classrooms to mobile learning apps and assessment tools." },
        { q: "Can you integrate with existing systems?", a: "Yes, we ensure seamless integration with your existing HRMS, SIS, or other enterprise systems." },
        { q: "Do you support SCORM and xAPI?", a: "To ensure compatibility, our solutions are fully compliant with industry standards like SCORM and xAPI." },
    ];

    return (
        <IndustryPageLayout
            pageTitle="eLearning Solutions"
            heroTitle="Transforming Education with Digital Innovation"
            heroDesc="Empowering institutions and organizations with cutting-edge e-learning platforms and tools."
            heroBgImage="/assets/images/bg/3.jpg"
            statsTitle="Smarter Learning, Better Outcomes"
            statsSubtitle="OUR IMPACT"
            stats={stats}
            servicesTitle="Comprehensive EdTech Services"
            servicesSubtitle="What We Offer"
            servicesDesc="From concept to classroom, we provide end-to-end e-learning development services."
            services={services}
            futureTitle="The Future of Education is Here"
            futureSubtitle="Innovation"
            futureDesc="We help you stay ahead of the curve with the latest in educational technology."
            futurePillars={futurePillars}
            sectorsTitle="Serving the Educational Ecosystem"
            sectorsSubtitle="Industries"
            sectorsDesc="We cater to a wide range of educational sectors, from K-12 to corporate training."
            sectors={sectors}
            complianceTitle="Data Privacy & Security"
            complianceDesc="We prioritize student data privacy and comply with regulations like GDPR and FERPA."
            faqs={faqs}
        />
    );
};

export default ELearningSolutions;
