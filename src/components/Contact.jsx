import React from 'react';

const Contact = () => {
    return (
        <section id="contact" className="contact section container">
            <div className="contact-wrapper">
                <div className="contact-info">
                    <h2 className="section-title">Let's work <span className="text-gradient">together</span></h2>
                    <p className="section-subtitle" style={{ maxWidth: '400px', margin: '20px 0' }}>
                        Have a project in mind? Let's discuss your requirements and how I can help bring your ideas to life.
                    </p>

                    <div className="contact-details">
                        <div className="contact-item">
                            <span className="contact-icon">📧</span>
                            <div>
                                <h4>Email</h4>
                                <p>weelancerenquiry@gmail.com</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="contact-form-container">
                    <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
                        <div className="form-group">
                            <label htmlFor="name">Name</label>
                            <input type="text" id="name" placeholder="John Doe" />
                        </div>
                        <div className="form-group">
                            <label htmlFor="email">Email</label>
                            <input type="email" id="email" placeholder="john@example.com" />
                        </div>
                        <div className="form-group">
                            <label htmlFor="message">Message</label>
                            <textarea id="message" rows="4" placeholder="Tell me about your project..."></textarea>
                        </div>
                        <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>Send Message</button>
                    </form>
                </div>
            </div>
        </section>
    );
};

export default Contact;
