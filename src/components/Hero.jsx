import React from 'react';

const Hero = () => {
    return (
        <section id="hero" className="hero section container">
            <div className="hero-content">
                <h1 className="hero-title animate-fade-in">
                    Crafting Digital <br />
                    <span className="text-gradient">Experiences</span>
                </h1>
                <p className="hero-subtitle animate-fade-in delay-100">
                    I build premium Portfolios, E-commerce websites, Custom CRM & Billing Softwares, and tailored solutions for your unique requirements.
                </p>
                <div className="hero-actions animate-fade-in delay-200">
                    <a href="#projects" className="btn btn-primary">View My Work</a>
                    <a href="#contact" className="btn btn-outline" style={{ marginLeft: '16px' }}>Let's Talk</a>
                </div>
            </div>
            <div className="hero-visual animate-fade-in delay-300">
                <div className="glow-orb"></div>
                <div className="glass-panel">
                    <div className="code-snippet">
                        <span className="code-keyword">const</span> <span className="code-var">weelancer</span> = {'{'}
                        <br />&nbsp;&nbsp;passionate: <span className="code-bool">true</span>,
                        <br />&nbsp;&nbsp;availableForHire: <span className="code-bool">true</span>
                        <br />{'}'};
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
