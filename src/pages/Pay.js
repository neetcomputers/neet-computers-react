import React from 'react';

function Pay() {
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
        <h2>Payment Methods</h2>
        <div className="payment-methods">
          <p>We accept the following payment methods:</p>
          <ul>
            <li>Cash</li>
            <li>Check</li>
            <li>Venmo</li>
            <li>PayPal</li>
            <li>Zelle</li>
            <li>Credit/Debit Cards (via Square)</li>
          </ul>
          <p>Payment is due upon completion of service or delivery of hardware.</p>
          <p>For large orders or business accounts, net-30 terms may be available upon approval.</p>
        </div>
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

export default Pay;
