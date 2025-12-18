import '../css/Contact.css';

export default function Contact() {
  return (
    <div className="contact-container">
      <h2>Contact Us</h2>
      <div className="contact-info">
        <div className="contact-item">
          <span className="contact-label">Email</span>
          <span className="contact-value">support@productstore.com</span>
        </div>
        <div className="contact-item">
          <span className="contact-label">Phone</span>
          <span className="contact-value">+91 98765 43210</span>
        </div>
        <div className="contact-item">
          <span className="contact-label">Address</span>
          <span className="contact-value">
            Product Store, Main Road, Chennai, Tamil Nadu, India
          </span>
        </div>
      </div>
    </div>
  );
}
