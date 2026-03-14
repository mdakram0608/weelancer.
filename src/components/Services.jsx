import React from 'react';

const servicesList = [
    {
        title: 'Portfolios',
        description: 'Stunning personal and professional portfolios to showcase your work and attract clients.',
        icon: '✨'
    },
    {
        title: 'E-commerce',
        description: 'High-converting online stores with secure payments and seamless user experiences.',
        icon: '🛍️'
    },
    {
        title: 'Custom CRM & Billing',
        description: 'Tailored management systems to streamline your business operations and invoicing.',
        icon: '📊'
    },
    {
        title: 'Custom Software',
        description: 'Bespoke software solutions built precisely to meet your specific client requirements.',
        icon: '💻'
    }
];

const Services = () => {
    return (
        <section id="services" className="services section container">
            <div className="section-header text-center">
                <h2 className="section-title">My <span className="text-gradient">Services</span></h2>
                <p className="section-subtitle">Delivering high-quality digital solutions tailored to your needs.</p>
            </div>

            <div className="services-grid">
                {servicesList.map((service, index) => (
                    <div className="service-card" key={index}>
                        <div className="service-icon">{service.icon}</div>
                        <h3 className="service-title">{service.title}</h3>
                        <p className="service-description">{service.description}</p>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Services;
