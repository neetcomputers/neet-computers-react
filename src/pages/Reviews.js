import React from 'react';

function Reviews() {
  const reviews = [
    { customer: 'Michael T.', rating: 5, text: 'Jade built me an incredible gaming PC that runs every game at max settings. The attention to detail was amazing!' },
    { customer: 'Sarah K.', rating: 5, text: 'Aria helped me set up my home office network. Everything works perfectly and the setup was so professional.' },
    { customer: 'David L.', rating: 5, text: 'Best PC building service in Denver! They really understand both hardware and software optimization.' },
    { customer: 'Emily R.', rating: 5, text: 'My video editing workstation is a beast. Render times cut in half compared to my old system.' },
    { customer: 'Chris M.', rating: 5, text: 'The custom vinyl wrap on my PC is stunning. So many compliments at the local gaming cafe!' },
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
        <h2>Customer Reviews</h2>
        <p>Here's what our customers have to say about working with us:</p>
        <div className="reviews-list">
          {reviews.map((review, idx) => (
            <div key={idx} className="review-item">
              <div className="review-stars">{'★'.repeat(review.rating)}</div>
              <p className="review-text">{review.text}</p>
              <p className="review-customer">- {review.customer}</p>
            </div>
          ))}
        </div>
        <p>Have you worked with us? We'd love to hear your feedback!</p>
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

export default Reviews;
