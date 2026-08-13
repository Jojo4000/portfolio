import SectionHeader from '../../../components/common/SectionHeader/SectionHeader'
import SocialLinks from '../../../components/common/SocialLinks/SocialLinks'

import {
  contactDetails,
  socialLinks,
} from '../../../data/contact'

import {
  cvNavigation,
} from '../../../data/navigation'

import styles from './Contact.module.css'

function Contact() {
  return (
    <section
      id="contact"
      className="home-section"
    >
      <div className="container">
        <SectionHeader
          eyebrow="Contact"
          title="Let's connect"
          description="I'm particularly interested in opportunities involving data, Python, data analytics and software development."
        />

        <div className={styles.layout}>
          <article className={styles.contactCard}>
            <p className={styles.label}>
              Get in touch
            </p>

            <h3>
              Interested in working together?
            </h3>

            <p className={styles.description}>
              I'm open to discussing junior
              opportunities, projects and
              collaborations involving data,
              Python, backend development and
              data-driven applications.
            </p>

            <div className={styles.contactActions}>
              <a
                className={styles.emailButton}
                href={`mailto:${contactDetails.email}`}
              >
                Send me an email
              </a>

              {contactDetails.whatsappUrl && (
                <a
                  className={styles.whatsappButton}
                  href={contactDetails.whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  Contact me on WhatsApp
                </a>
              )}
            </div>

            <p className={styles.email}>
              {contactDetails.email}
            </p>

            <SocialLinks
              links={socialLinks}
            />
          </article>

          <article className={styles.cvCard}>
            <p className={styles.label}>
              Curriculum Vitae
            </p>

            <h3>
              Download my CV
            </h3>

            <p className={styles.description}>
              Choose the version that is most
              convenient for you.
            </p>

            <div className={styles.cvLinks}>
              {cvNavigation.map((cvItem) => (
                <a
                  key={cvItem.href}
                  href={cvItem.href}
                  download={cvItem.fileName}
                >
                  <span>
                    {cvItem.label}
                  </span>

                  <span aria-hidden="true">
                    ↓
                  </span>
                </a>
              ))}
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}

export default Contact