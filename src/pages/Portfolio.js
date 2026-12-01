import React from 'react';

function Portfolio() {
  const projects = [
    { title: 'AI Training Workstation', description: 'High-performance GPU cluster for machine learning' },
    { title: 'Custom Liquid Cooling Build', description: 'Extreme overclocking rig with custom loops' },
    { title: 'Photo Editing Workstation', description: 'Color-accurate system for professional photographers' },
    { title: 'CAD Workstation', description: 'Multi-GPU system for 3D modeling and rendering' },
    { title: 'Vinyl Wrapped Webserver', description: 'Custom themed server for streaming services' },
    { title: 'Threadripper Workstation', description: '32-core powerhouse for content creation' },
    { title: 'Gaming PC Custom Wrap', description: 'Anime-themed gaming rig with custom vinyl' },
    { title: 'ITX Gaming Build', description: 'Compact powerhouse with premium components' },
  ];

  return (
    <div className="page">
      <header>
        <h1><a href="/">NEET Computers</a></h1>
        <nav>
          <ul>
            <li><a href="/">Home</a></li>
            <li><a href="/about">About</a></li>
            <li><a href="/services">Services</a></li>
            <li><a href="/portfolio">Portfolio</a></li>
            <li><a href="/reviews">Reviews</a></li>
            <li><a href="/pay">Pay</a></li>
            <li><a href="/contact">Contact</a></li>
          </ul>
        </nav>
      </header>

      <main>
        <h2>Our Portfolio</h2>
        <p>Here are some of our recent builds and projects:</p>
        <div className="portfolio-grid">
          {projects.map((project, idx) => (
            <div key={idx} className="portfolio-item">
              <h3>{project.title}</h3>
              <p>{project.description}</p>
            </div>
          ))}
        </div>
        <p>Check out our <a href="/reviews">Reviews</a> page to see what our customers say about our work!</p>
      </main>

      <footer id="main-footer">
        <div className="footer-columns">
          <div className="footer-navigation">
            <h4>Navigation</h4>
            <a href="/">Home</a>
            <a href="/about">About</a>
            <a href="/reviews">Reviews</a>
            <a href="/portfolio">Portfolio</a>
          </div>
          
          <div className="footer-policy">
            <h4>Policy</h4>
            <a href="/services">Service Pricing</a>
            <a href="/contact">Contact Methods</a>
            <a href="/pay">Payment Methods</a>
            <a href="/terms">Terms & Conditions</a>
          </div>

          <div className="footer-contact">
            <h4>Contact us</h4>
            <span>720-432-4280</span>
            <span>jade@neet.computer</span>
            
            <div className="footer-social">
              <a href="https://www.facebook.com/neetcomputers" target="_blank" rel="noopener noreferrer"><i className="bi-facebook"></i></a>
              <a href="https://www.instagram.com/neet_pcs_/" target="_blank" rel="noopener noreferrer"><i className="bi-instagram"></i></a>
              <a href="https://discordapp.com/users/573627562375512093" target="_blank" rel="noopener noreferrer"><i className="bi-discord"></i></a>
            </div>
          </div>
        </div>

        <div className="footer-legal">
          <p>Site developed with <a href="https://github.com/cawfeekay" target="_blank" rel="noopener noreferrer">@CawfeeKay</a>. <br />
          Our mascot, Violet, is made by our artist <a href="https://echothorns.carrd.co/" target="_blank" rel="noopener noreferrer">@EchoThorns</a>. <br />
          All other content is Copyright ©2026 NEET Computers LLC.</p>
        </div>
      </footer>
    </div>
  );
}

export default Portfolio;
