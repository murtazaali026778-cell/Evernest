
import './Contact.css';

const Contact = () => {
  return (
    <div className="contact-container">
      <div className="contact-content-wrapper">
        <div className="contact-main">
          <h1>Contact Us</h1>
          <p className="contact-subtitle">
            About a watch, an order, or something you cannot find. We read everything and reply within two working days.
          </p>

          <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="name">Your name</label>
                <input type="text" id="name" />
              </div>
              <div className="form-group">
                <label htmlFor="email">Email address</label>
                <input type="email" id="email" />
              </div>
            </div>

            <div className="form-group full-width">
              <label htmlFor="message">Message</label>
              <textarea id="message" placeholder="How can we help?"></textarea>
            </div>

            <button type="submit" className="submit-btn">Send the message</button>

            <p className="form-footer-text">
              We use what you send here to answer you and nothing else.
            </p>
          </form>
        </div>

        <div className="contact-sidebar">
          <div className="reach-us-card">
            <span className="card-title">OTHER WAYS TO REACH US</span>
            <div className="whatsapp-info">
              <span className="whatsapp-icon">💬</span>
              <div className="whatsapp-details">
                <span className="whatsapp-label">WhatsApp</span>
                <span className="whatsapp-number">+923128405485</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;