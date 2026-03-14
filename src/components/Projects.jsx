import React from 'react';

const Projects = () => {
    const projects = [
        {
            title: 'Vish Design Studio',
            category: 'Interior & Architecture',
            image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            link: 'https://www.vishdesignstudio.com/',
            status: 'Live'
        },
        {
            title: 'Empire Autos',
            category: 'Luxury Car Dealership',
            image: 'https://images.unsplash.com/photo-1583121274602-3e2820c69888?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            link: 'https://empire-autos.vercel.app/',
            status: 'WIP'
        },
        {
            title: 'Real Estate Marketplace',
            category: 'UI/UX Design',
            image: 'https://images.unsplash.com/photo-1618761714954-0b8cd0026356?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            link: 'https://www.figma.com/make/uIVs1pFpOBPAIV1ENkRrp4/Real-Estate-Marketplace-Design?p=f&fullscreen=1',
            status: 'WIP'
        }
    ];

    return (
        <section id="projects" className="projects section container">
            <div className="section-header">
                <h2 className="section-title">Recent <span className="text-gradient">Work</span></h2>
                <p className="section-subtitle">A showcase of my latest projects, including live websites and ongoing designs.</p>
            </div>

            <div className="projects-grid">
                {projects.map((project, index) => (
                    <div className="project-card" key={index}>
                        <div className="project-image-wrapper">
                            <img src={project.image} alt={project.title} className="project-image" />
                            <div className="project-overlay">
                                <a href={project.link} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-sm">
                                    {project.link.includes('figma.com') ? 'View Design' : 'Visit Website'}
                                </a>
                            </div>
                        </div>
                        <div className="project-info">
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                                <p className="project-category" style={{ marginBottom: 0 }}>{project.category}</p>
                                {project.status === 'WIP' && (
                                    <span style={{ fontSize: '0.75rem', backgroundColor: 'rgba(255,255,255,0.1)', padding: '2px 8px', borderRadius: '100px', color: '#a1a1aa' }}>In Progress</span>
                                )}
                            </div>
                            <h3 className="project-title">{project.title}</h3>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Projects;
