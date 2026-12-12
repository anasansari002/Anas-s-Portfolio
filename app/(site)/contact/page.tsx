export default function ContactPage() {
  return (
    <main className="page-main">
      <header className="page-intro">
        <h1>Contact</h1>
        <p>Contact introduction placeholder.</p>
      </header>

      <section className="page-section" aria-labelledby="email-heading">
        <h2 id="email-heading">Email</h2>
        <p>anasanxari2002@gmail.com</p>
      </section>

      <section className="page-section" aria-labelledby="social-heading">
        <h2 id="social-heading">Social links</h2>
        <ul>
          <li>Social link placeholder</li>
          <li>Social link placeholder</li>
        </ul>
      </section>

      <section className="page-section" aria-labelledby="contact-form-heading">
        <h2 id="contact-form-heading">Contact form</h2>
        <p id="contact-form-note">Wireframe only; submission is not connected.</p>
        <form className="contact-form" aria-describedby="contact-form-note">
          <div className="form-field">
            <label htmlFor="contact-name">Name</label>
            <input autoComplete="name" id="contact-name" name="name" type="text" />
          </div>
          <div className="form-field">
            <label htmlFor="contact-email">Email</label>
            <input
              autoComplete="email"
              id="contact-email"
              name="email"
              type="email"
            />
          </div>
          <div className="form-field">
            <label htmlFor="contact-subject">Subject</label>
            <input id="contact-subject" name="subject" type="text" />
          </div>
          <div className="form-field">
            <label htmlFor="contact-message">Message</label>
            <textarea id="contact-message" name="message" rows={6} />
          </div>
          <button type="button">Submit (visual only)</button>
        </form>
      </section>

      <p className="section-note">Availability placeholder</p>
    </main>
  );
}
