import { useState } from 'react'
import { Link } from 'react-router'

import styles from './Navbar.module.css'

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  function toggleMenu() {
    setIsMenuOpen((currentState) => !currentState)
  }

  function closeMenu() {
    setIsMenuOpen(false)
  }

  return (
    <header className={styles.header}>
      <nav
        className={`container ${styles.navbar}`}
        aria-label="Main navigation"
      >
        <a
          className={styles.brand}
          href="/#home"
          onClick={closeMenu}
        >
          João<span>.</span>
        </a>

        <button
          className={styles.menuButton}
          type="button"
          aria-label="Toggle navigation menu"
          aria-expanded={isMenuOpen}
          aria-controls="main-navigation"
          onClick={toggleMenu}
        >
          <span />
          <span />
          <span />
        </button>

        <div
          id="main-navigation"
          className={`
            ${styles.navigation}
            ${isMenuOpen ? styles.navigationOpen : ''}
          `}
        >
          <a
            href="/#home"
            onClick={closeMenu}
          >
            Home
          </a>

          <a
            href="/#about"
            onClick={closeMenu}
          >
            About
          </a>

          <a
            href="/#skills"
            onClick={closeMenu}
          >
            Skills
          </a>

          <Link
            to="/projects"
            onClick={closeMenu}
          >
            Projects
          </Link>

          <a
            href="/#education"
            onClick={closeMenu}
          >
            Education
          </a>

          <a
            href="/#contact"
            onClick={closeMenu}
          >
            Contact
          </a>
        </div>
      </nav>
    </header>
  )
}

export default Navbar