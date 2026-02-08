import React from 'react';
import IndustryPageLayout from './IndustryPageLayout';

const HealthcareApps = () => {
    const stats = [
        { icon: "tji-growth", number: "09", suffix: "+", label: "Years of Industry Experience", desc: "We bring nearly a decade of deep-rooted technical knowledge to every partnership." },
        { icon: "tji-complete", number: "3000", suffix: "+", label: "Custom Software Projects Delivered", desc: "A proven track record of building robust, scalable solutions for global clients." },
        { icon: "tji-user-2", number: "1600", suffix: "+", label: "Software Experts Onboard", desc: "Our elite team of developers and consultants is dedicated to your digital evolution." },
        { icon: "tji-timer", number: "85", suffix: "%", label: "Projects Delivered Before Time", desc: "We prioritize efficiency without compromising on quality or compliance." },
    ];

    const services = [
        { title: "Healthcare IT Consulting", desc: "We provide strategic roadmaps to help medical facilities align their digital infrastructure with clinical goals." },
        { title: "Healthcare Software Development", desc: "Our team builds custom, scalable platforms designed to handle complex medical workflows and data management." },
        { title: "Healthcare App Development", desc: "We create intuitive mobile applications for both patients and providers to improve accessibility and care delivery." },
        { title: "Healthcare Interoperability", desc: "We focus on breaking down data silos by ensuring seamless communication between different medical systems and platforms." },
        { title: "Healthcare Product Engineering", desc: "From concept to launch, we engineer innovative healthcare products that are market-ready and user-centric." },
        { title: "Healthcare Managed IT Services", desc: "We offer 24/7 technical oversight and maintenance to ensure your critical health systems never face downtime." },
        { title: "Healthcare Cybersecurity and Compliance", desc: "Our experts implement rigorous security protocols to ensure full compliance with global standards like HIPAA." },
        { title: "Healthcare Software Integration", desc: "We unify disparate health systems into a single, cohesive environment for better data-driven decision-making." },
    ];

    const futurePillars = [
        {
            title: "Section 1: Healthcare App Development",
            focus: "Focus: Mobility, Accessibility, and User Experience",
            desc: "In an era of \"healthcare on the go,\" we create intuitive mobile solutions that keep patients and providers connected.",
            list: [
                { icon: "tji-check text-primary", text: "Telemedicine Solutions: Seamless video consultations and virtual care." },
                { icon: "tji-check text-primary", text: "Pharmacy & Medication Tech: Streamlining prescriptions and adherence tracking." },
                { icon: "tji-check text-primary", text: "Mental Health & Wellness: Private, secure platforms for digital therapy and nutrition." },
                { icon: "tji-check text-primary", text: "Practice & Clinic Management: Putting the entire facility in the palm of your hand." },
                { icon: "tji-check text-primary", text: "Imaging & Diagnostics: High-resolution mobile viewing for faster clinical decisions." },
            ]
        },
        {
            title: "Section 2: Enterprise Healthcare Software",
            focus: "Focus: Efficiency, Compliance, and Data Integrity",
            desc: "Our enterprise-grade software is the backbone of modern medical institutions, designed to automate workflows and ensure 100% regulatory compliance.",
            list: [
                { icon: "tji-check text-primary", text: "Interoperable EHR/EMR: Unified patient records that follow the patient, not the building." },
                { icon: "tji-check text-primary", text: "RCM & CRM Systems: Optimizing the revenue cycle and deepening patient relationships." },
                { icon: "tji-check text-primary", text: "Hospital & Remote Monitoring: Real-time data for critical care and chronic disease management." },
                { icon: "tji-check text-primary", text: "Medical Device Software (SaMD): Cutting-edge logic for diagnostic and therapeutic hardware." },
                { icon: "tji-check text-primary", text: "Precision Medicine: Leveraging data management for personalized treatment pathways." },
            ]
        }
    ];

    const sectors = [
        { title: "Medical Device Manufacturers", desc: "High-compliance software engineering for medical hardware, specializing in SaMD (Software as a Medical Device)." },
        { title: "Pharmaceutical Businesses", desc: "Robust digital tools to accelerate drug discovery, streamline clinical trials, and ensure secure supply chain management." },
        { title: "Digital Health Startups", desc: "Transforming visionary concepts into scalable digital products, from rapid prototyping to full-stack development." },
        { title: "Healthcare GOs and NGOs", desc: "Large-scale data management and community health platforms to improve public health outreach and tracking." },
        { title: "Biotechnology Companies", desc: "Advanced computational tools and secure data repositories to support complex biotechnological research." },
        { title: "Software Product Businesses", desc: "Building, modernizing, and maintaining industry-leading products with expertise in interoperability and cloud." },
        { title: "Healthcare Consulting Organizations", desc: "Technical backbone for consulting firms, enabling data-driven insights and digital transformation strategies." },
        { title: "Healthcare Insurance Companies", desc: "Secure platforms for claims processing, risk assessment, and member management, prioritizing data security." },
        { title: "Healthcare Academic & Research", desc: "Collaborative research platforms and secure academic databases facilitating global data sharing and privacy." },
    ];

    const faqs = [
        { q: "Why hire Dawki Infotech as your IT and Digital Marketing partner?", a: "Dawki Infotech combines over 20 years of industry experience with a specialized focus on creating ROI-driven digital strategies. We are a trusted partner to over 150 organizations globally, delivering tailored software and marketing solutions that align perfectly with specific business objectives." },
        { q: "What is the cost of building custom software or healthcare IT solutions?", a: "The cost depends on the project's scope, technology stack, and specific features. We offer a free, no-obligation consulting session to help define your MVP (Minimum Viable Product), ensuring a cost-effective solution." },
        { q: "How does Dawki Infotech ensure the security and confidentiality of a project?", a: "Security is integrated into every phase. We implement Advanced Encryption, Regulatory Compliance (HIPAA, etc.), and perform Secure Coding & Audits to safeguard against cyber threats." },
        { q: "How long does it take to complete a particular IT project?", a: "Timeline varies based on complexity. Small-to-medium projects may take a few months, while enterprise-level software follows a phased approach. We follow Agile methodology for swift delivery." },
        { q: "What digital marketing services do you provide to increase traffic?", a: "We offer SEO, Paid Advertising (PPC, Meta Ads), Content & Social Media Marketing, and detailed Performance Tracking to drive leads and sales." },
    ];

    return (
        <IndustryPageLayout
            pageTitle="Healthcare Apps"
            heroTitle="Empowering Health through Intelligent IT Solutions"
            heroDesc="From strategic consulting and custom development to seamless ongoing support, Dawki Infotech revolutionizes the healthcare landscape. We combine unmatched industry expertise with cutting-edge innovation to help providers deliver better patient outcomes."
            heroBgImage="/assets/images/bg/9.jpg"
            statsTitle="Numbers that define our excellence."
            statsSubtitle="OUR ACHIEVEMENTS"
            stats={stats}
            servicesTitle="Meeting All Your Healthcare IT Needs with Technical Excellence"
            servicesSubtitle="Our Suite of Services"
            servicesDesc="Tap into our unparalleled expertise and experience in IT services for healthcare. We assist you in navigating the intricacies of the healthcare sector, ensuring your systems are robust, secure, and future-proof."
            services={services}
            futureTitle="Redefining the Future of Healthcare through Intelligent IT"
            futureSubtitle="Redefining the Future"
            futureDesc="At Dawki Infotech, we don't just build software; we engineer health-tech ecosystems. From precision data management and ironclad cybersecurity to life-saving telehealth platforms, we develop custom-built digital products that empower providers to prioritize what matters most: the patient."
            futurePillars={futurePillars}
            sectorsTitle="Healthcare Sectors We Empower with Cutting-Edge Medical IT Services"
            sectorsSubtitle="Industries We Serve"
            sectorsDesc="As a premier healthcare IT partner, Dawki Infotech is dedicated to elevating the global medical community. We collaborate with leading networks to deliver innovative, custom solutions that enhance patient care."
            sectors={sectors}
            complianceTitle="Healthcare Compliances We Follow"
            complianceDesc="We are committed to upholding the highest standards when it comes to healthcare compliances, ensuring that every aspect of our custom-built solutions is aligned with industry regulations. From HIPAA to FDA, we integrate these critical standards into your existing healthcare systems or custom-built solutions, safeguarding patient data and enhancing operational integrity."
            faqs={faqs}
        />
    );
};

export default HealthcareApps;
