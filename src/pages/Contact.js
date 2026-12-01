import React from 'react';

function Contact() {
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
        <div className="social-media-contact">
          <h2>Feel Free to DM us on Facebook or Instagram!</h2>
          <div className="social-icons">
            <a href="https://www.facebook.com/neetcomputers">
              <div className="facebook-logo">
                <img src="/images/ui-icons/facebook.webp" alt="Facebook" />
              </div>
              <p>facebook.com/neetcomputers</p>
            </a>
            <a href="https://www.instagram.com/neet_pcs_/">
              <div className="instagram-logo">
                <img src="/images/ui-icons/instagram.webp" alt="Instagram" />
              </div>
              <p>instagram.com/neet_pcs_</p>
            </a>
          </div>
        </div>
        <br />
        <div className="direct-contact">
          <h2>Or contact us here:</h2>
          <div className="contact-methods">
            <div>
              <img src="/images/ui-icons/messenger.webp" alt="Facebook Messenger Logo" />
              <h3>Facebook Messenger</h3>
              <a href="https://m.me/jade.isler" target="_blank" rel="noopener noreferrer">m.me/jade.isler</a>
            </div>
            <div>
              <img src="/images/ui-icons/email.webp" alt="Email Logo" />
              <h3>Email</h3>
              <a href="mailto:jade@neet.computer">jade@neet.computer</a>
            </div>
            <div>
              <img src="/images/ui-icons/discord.webp" alt="Discord Logo" />
              <h3>Discord</h3>
              <a href="https://discordapp.com/users/573627562375512093">@jadepone</a>
            </div>
            <div>
              <img src="/images/ui-icons/text.webp" alt="Text Logo" />
              <h3>Text / Phone</h3>
              <span>720-432-4280</span>
            </div>
          </div>
        </div>
        <br />
        <br />
        <section className="contact-background">
          <section className="contact-form">
            <h2>Contact Us</h2>
            <form method="POST" action="contact-form.php" id="contact-form">
              <fieldset className="firstfield">
                <label htmlFor="first-name"><input id="first-name" type="text" name="first-name" placeholder="First Name" required /></label>
                <label htmlFor="last-name"><input id="last-name" type="text" name="last-name" placeholder="Last Name" required /></label>
                <label htmlFor="email"><input id="email" type="email" name="email" placeholder="Email" aria-required="true" /></label>
                <label htmlFor="phone-number"><input id="phone-number" type="tel" placeholder="Phone Number" name="phone-number" required /></label>
              </fieldset>
              <fieldset>
                <label htmlFor="contact-reason">
                  <select id="contact-reason" name="contact-reason">
                    <option value="">Reason for Contact</option>
                    <option value="Commission Request">Comission Request</option>
                    <option value="Service Request">Service Request</option>
                    <option value="B2B">Business-to-Business Inquiry</option>
                    <option value="Problem with Purchase">Problems with a Purchase</option>
                    <option value="Website Issue">Problem with the Website</option>
                    <option value="Other">Other</option>
                  </select>
                </label>
                <label htmlFor="contact-explanation">
                  <textarea rows="3" cols="30" id="contact-explanation" placeholder="Type your reason here" name="contact-text" minLength="20" required></textarea>
                </label>
              </fieldset>
              <div id="status-message"></div>
              <div id="loading-spinner" style={{display: 'none'}}>Loading...</div>
              <input value="Send Message" type="submit" />
            </form>
          </section>
        </section>
        <br />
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

export default Contact;
