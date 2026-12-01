import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import './App.css';
import About from './pages/About';
import Services from './pages/Services';
import Contact from './pages/Contact';

function HomePage() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const images = [
    { src: '/images/pcs/1.webp', alt: 'AI Training Workstation' },
    { src: '/images/pcs/2.webp', alt: 'Custom Liquid Cooling side' },
    { src: '/images/pcs/3.webp', alt: 'Custom Liquid Cooling front' },
    { src: '/images/pcs/4.webp', alt: 'Photo Editing Workstation' },
    { src: '/images/pcs/5.webp', alt: 'CAD Workstation' },
    { src: '/images/pcs/6.webp', alt: 'Violet Evergarden Vinyl Wrapped Webserver' },
    { src: '/images/pcs/7.webp', alt: 'Cyberpunk Neko Vinyl Wrapped Threadripper Workstation' },
    { src: '/images/pcs/8.webp', alt: 'Yuno Gasai Gaming PC Wrap top' },
    { src: '/images/pcs/9.webp', alt: 'Yuno Gasai Gaming PC Wrap front' },
    { src: '/images/pcs/10.webp', alt: 'Mikasa Vinyl Wrapped SG13' },
    { src: '/images/pcs/11.webp', alt: 'Punk RGB Gaming PC' },
    { src: '/images/pcs/12.webp', alt: 'Cyberpunk Neko Back' },
    { src: '/images/pcs/13.webp', alt: 'Mikasa Vinyl Wrapped ITX PC' },
    { src: '/images/pcs/14.webp', alt: 'Lian Li Lancool II' },
    { src: '/images/pcs/15.webp', alt: 'Esdeath GPU Support Bracket' },
    { src: '/images/pcs/16.webp', alt: '011 Dynamic Gaming PC' },
    { src: '/images/pcs/17.webp', alt: 'Yuno Gasai 011 Dynamic XL' },
    { src: '/images/pcs/18.webp', alt: 'Yuno Gasai 011 Dynamic XL Custom Vinyl Wrap' },
    { src: '/images/pcs/19.webp', alt: 'Mirai Nikki Custom Vinyl Wrap' },
    { src: '/images/pcs/20.webp', alt: 'Purple and Teal RGB' },
    { src: '/images/pcs/21.webp', alt: '011 Dynamic Mini Vertical GPU' },
    { src: '/images/pcs/22.webp', alt: 'Violet Evergarden Vinyl Wrap Back' },
    { src: '/images/pcs/23.webp', alt: 'D.va Vinyl Wrap Backplate' },
    { src: '/images/pcs/24.webp', alt: 'D.va Vinyl Wrap Front' },
    { src: '/images/pcs/25.webp', alt: 'Shinobu Vinyl Wrap' },
    { src: '/images/pcs/26.webp', alt: 'NZXT H710i' },
    { src: '/images/pcs/27.webp', alt: 'Fractal Torrent Vinyl Wrap' },
    { src: '/images/pcs/28.webp', alt: 'iBuypower Snowblind' },
    { src: '/images/pcs/29.webp', alt: 'Pearlescent Vinyl Wrap' },
    { src: '/images/pcs/30.webp', alt: 'Neko Tempered Glass Sticker' },
    { src: '/images/pcs/31.webp', alt: 'Neko Vinyl Wrap Back' },
    { src: '/images/pcs/32.webp', alt: 'Neko Vinyl Wrap Front' },
    { src: '/images/pcs/33.webp', alt: 'NZXT H510 Vinyl Wrap Back' },
    { src: '/images/pcs/34.webp', alt: 'NZXT H510 Vinyl Wrap Front' },
    { src: '/images/pcs/35.webp', alt: '011 Air Mini Vertical GPU' },
    { src: '/images/pcs/36.webp', alt: 'Studio Ghibli Vinyl Wrap' },
    { src: '/images/pcs/37.webp', alt: 'Esdeath Vinyl Wrap Side' },
    { src: '/images/pcs/38.webp', alt: 'Fubuki Tempered Glass Sticker' },
    { src: '/images/pcs/39.webp', alt: 'Esdeath Vinyl Wrap Front' },
    { src: '/images/pcs/40.webp', alt: 'Violet Evergarden Lian Li Lancool 205' },
    { src: '/images/pcs/41.webp', alt: 'Z87 Budget NAS' },
    { src: '/images/pcs/42.webp', alt: 'Rukia Snowblind' },
    { src: '/images/pcs/43.webp', alt: 'Vivy Snowblind' },
    { src: '/images/pcs/44.webp', alt: 'Zen+ Threadripper Workstation' },
    { src: '/images/pcs/45.webp', alt: 'Displacer Beast Vinyl Wrap Back' },
    { src: '/images/pcs/46.webp', alt: 'Displacer Beast Vinyl Wrap Front' },
    { src: '/images/pcs/47.webp', alt: 'Fractal Torrent AI Development Workstation' },
    { src: '/images/servers/ai2side.webp', alt: 'Fractal Design Define 6 XL AI Server' },
    { src: '/images/servers/ai2front.webp', alt: 'Fractal Design Define 6 XL AI Server' },
    { src: '/images/pcs/48.webp', alt: 'Fractal Design Meshify C Compact NVME RAID Server' },
    { src: '/images/pcs/49.webp', alt: 'Thermaltake View 300 with Thermalright Grand Vision LCD AIO Liquid Cooler' },
    { src: '/images/pcs/50.webp', alt: 'Naruto Sasuka Custom Vinyl Wrap Streaming DeGodTV Custom PC Build' },
    { src: '/images/pcs/51.webp', alt: 'Prism Fans with RTX 3060 TI ASUS STRIX OC' },
    { src: '/images/pcs/52.webp', alt: 'Gaming PC Build with Vetroo U6 Dual Tower Cooler' },
    { src: '/images/pcs/53.webp', alt: 'RTX 4070 TI Super Gigabyte Aero OC White PC Build' },
    { src: '/images/pcs/54.webp', alt: 'RTX 4070 TI MSI Suprim X White PC Build in 011 Dynamic Mini Snow Edition' },
    { src: '/images/pcs/55.webp', alt: 'Thermaltake View 300 with 140mm Reverse Blade Prism Fan and Custom Painted RTX 3070' },
    { src: '/images/pcs/56.webp', alt: 'Antec Flux Pro workstation decked out with ten Noctua fans and a Noctua modded EVGA FTW3 Ultra Gaming RTX 3080 TI' },
    { src: '/images/pcs/57.webp', alt: 'Antec Flux Pro gaming pc decked out with ten Noctua fans and a Noctua modded EVGA FTW3 Ultra Gaming RTX 3080 TI' },
    { src: '/images/pcs/58.webp', alt: 'Custom vinyl wrapped Gigabyte AERO 15S OLED SA for EchoThorns' },
    { src: '/images/pcs/59.webp', alt: 'Lian Li 011 Dynamic with Nvidia RTX 3080 FTW3 Ultra Gaming' },
    { src: '/images/pcs/60.webp', alt: 'Lian Li 011 Dynamic with Thermalright TL-M12-S Infinity Mirror Fans' },
    { src: '/images/pcs/61.webp', alt: 'Lian Li V100 White with Übel figure from Frienren' },
    { src: '/images/pcs/62.webp', alt: 'Hyte Y60 with AMD Radeon RX 6600 XT PowerColor Hellhound' },
    { src: '/images/pcs/63.webp', alt: 'Lian Li V100 White with Astolfo figurine from Fate' }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % 2);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="App">
      <header>
        <h1><Link to="/">NEET Computers</Link></h1>
        <nav>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About</Link></li>
            <li><Link to="/services">Services</Link></li>
            <li><Link to="/portfolio">Portfolio</Link></li>
            <li><Link to="/reviews">Reviews</Link></li>
            <li><Link to="/pay">Pay</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </nav>
      </header>

      <main>
        <article>
          <h2>Welcome!</h2>
          <div className="intro">
            <p>We're Jade and Aria, a couple striving to deliver the best IT solutions possible.
            Jade is a relentless overclocker with a hyperfocus on hardware, thermodynamics, and squeezing every bit of performance from every component.
            Aria is the software expert, her creative and programming background ensuring that all layers are tuned for proper utilization in your specific workload.
            Together, we deploy unparalleled price-to-performance, be it a custom gaming PC, streaming laptop, NAS, editing workstation, or an AI development server.
            And if you already have a system, we offer upgrade and repair services.
            We also build and service networks, remote access solutions, file sharing systems, servers, software integrations, and infrastructure installations.
            Located in Northeast Westminster, we're proud to be the IT team for other small businesses in the Denver area.
            We ship nationwide, as well as internationally to Canada or any US Military base.
            Questions are welcome, commissions are open, and we're happy to quote any individual or company interested in our services. 
            Hope to hear from you soon!</p>
          </div>
        </article>

        <article>
          <h2>Gallery</h2>
          <div className="gallery">
            <div className={`gallery-slide ${currentSlide === 0 ? 'active' : ''}`}>
              {images.map((img, idx) => (
                <img key={`slide1-${idx}`} src={img.src} alt={img.alt} />
              ))}
            </div>
            <div className={`gallery-slide ${currentSlide === 1 ? 'active' : ''}`}>
              {images.map((img, idx) => (
                <img key={`slide2-${idx}`} src={img.src} alt={img.alt} />
              ))}
            </div>
          </div>
        </article>
      </main>

      <Footer />
    </div>
  );
}

function Footer() {
  return (
    <footer id="main-footer">
      <div className="footer-columns">
        <div className="footer-navigation">
          <h4>Navigation</h4>
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/reviews">Reviews</Link>
          <Link to="/portfolio">Portfolio</Link>
        </div>
        
        <div className="footer-policy">
          <h4>Policy</h4>
          <Link to="/services">Service Pricing</Link>
          <Link to="/contact">Contact Methods</Link>
          <Link to="/pay">Payment Methods</Link>
          <Link to="/terms">Terms & Conditions</Link>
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
  );
}

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<HomePage />} />
      </Routes>
    </Router>
  );
}

export default App;
