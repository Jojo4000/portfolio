import SocialLinks from '../../common/SocialLinks/SocialLinks'

import {
  socialLinks,
} from '../../../data/contact'

import styles from './Footer.module.css'

function Footer() {
  const currentYear =
    new Date().getFullYear()

  return (
    <footer className={styles.footer}>
      <div
        className={`container ${styles.content}`}
      >
        <div>
          <p className={styles.brand}>
            João<span>.</span>
          </p>

          <p className={styles.description}>
            Data & Python-focused developer
            with backend and full-stack
            foundations.
          </p>
        </div>

        <SocialLinks
          links={socialLinks}
        />

        <p className={styles.copyright}>
          © {currentYear} João Fernandes Carvalho.
          Built with React and Vite.
        </p>
      </div>
    </footer>
  )
}

export default Footer