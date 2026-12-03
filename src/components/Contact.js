
import "./Contact.css";

function Contact() {
  return (
    <section className="contact-section" id="contact">
      <div className="contact-container">

        <div className="contact-heading">
          <span>LET'S CONNECT</span>
          <h2>Reach out to Me</h2>
          <p>
            Have an opportunity or an interesting idea?
            I'd love to hear from you!
          </p>
        </div>

        <div className="contact-content">

          <div className="contact-info">
            <h3>Let's Start a Conversation</h3>

            <p>
              I'm always interested in learning,
              collaborating, and exploring new opportunities.
            </p>

            <div className="contact-item">
              <span>Email</span>
              <p>tejaswanidhanasani@gmail.com</p>
            </div>

            <div className="contact-item">
              <span>LinkedIn</span>
              <p>Connect with me professionally</p>
              <p>www.linkedin.com/in/tejaswani-dhanasani</p>
            </div>

            <div className="contact-item">
              <span>GitHub</span>
              <p>Explore my development projects</p>
              <p>https://github.com/Tejaswani-dhanasani</p>
            </div>
          </div>

          <form
            className="contact-form"
            onSubmit={(e) => {
              e.preventDefault();
              alert("Thank you for contacting me!");
            }}
          >
            <input
              type="text"
              placeholder="Your Name"
              required
            />

            <input
              type="email"
              placeholder="Your Email"
              required
            />

            <input
              type="text"
              placeholder="Subject"
              required
            />

            <textarea
              placeholder="Your Message"
              rows="5"
              required
            ></textarea>

            <button type="submit">
              Send Message
            </button>
          </form>

        </div>
      </div>
    </section>
  );
}

export default Contact;
