import {
  useEffect,
  useRef,
  useState,
} from 'react'

import {
  Link,
  useLocation,
} from 'react-router'

import NavDropdown from '../../navigation/NavDropdown/NavDropdown'

import {
  cvNavigation,
  homeNavigation,
  projectNavigation,
} from '../../../data/navigation'

import useActiveSection from '../../../hooks/useActiveSection'

import styles from './Navbar.module.css'

import ThemeToggle from '../../common/ThemeToggle/ThemeToggle'

function Navbar() {
  const location = useLocation()
  const activeSection = useActiveSection()

  const headerRef = useRef(null)

  const [
    isMobileMenuOpen,
    setIsMobileMenuOpen,
  ] = useState(false)

  const [
    openDropdown,
    setOpenDropdown,
  ] = useState(null)

  const isProjectsActive =
    location.pathname.startsWith('/projects') ||
    activeSection === 'featured-projects'

  function closeNavigation() {
    setIsMobileMenuOpen(false)
    setOpenDropdown(null)
  }

  function toggleDropdown(dropdownName) {
    setOpenDropdown((currentDropdown) =>
      currentDropdown === dropdownName
        ? null
        : dropdownName,
    )
  }

  useEffect(() => {
    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        setOpenDropdown(null)
        setIsMobileMenuOpen(false)
      }
    }

    function handlePointerDown(event) {
      if (
        headerRef.current &&
        !headerRef.current.contains(event.target)
      ) {
        setOpenDropdown(null)
      }
    }

    document.addEventListener(
      'keydown',
      handleKeyDown,
    )

    document.addEventListener(
      'pointerdown',
      handlePointerDown,
    )

    return () => {
      document.removeEventListener(
        'keydown',
        handleKeyDown,
      )

      document.removeEventListener(
        'pointerdown',
        handlePointerDown,
      )
    }
  }, [])

  return (
    <header
      ref={headerRef}
      className={styles.header}
    >
      <nav
        className={`container ${styles.navbar}`}
        aria-label="Main navigation"
      >
        <Link
          className={styles.brand}
          to="/#home"
          onClick={closeNavigation}
        >
          João<span>.</span>
        </Link>

        <button
          className={`
            ${styles.menuButton}
            ${
              isMobileMenuOpen
                ? styles.menuButtonOpen
                : ''
            }
          `}
          type="button"
          aria-label={
            isMobileMenuOpen
              ? 'Close navigation menu'
              : 'Open navigation menu'
          }
          aria-expanded={isMobileMenuOpen}
          aria-controls="main-navigation"
          onClick={() => {
            setIsMobileMenuOpen(
              (currentState) => !currentState,
            )

            setOpenDropdown(null)
          }}
        >
          <span />
          <span />
          <span />
        </button>

        <div
          id="main-navigation"
          className={`
            ${styles.navigation}
            ${
              isMobileMenuOpen
                ? styles.navigationOpen
                : ''
            }
          `}
        >
          {homeNavigation
            .filter(
              (navigationItem) =>
                navigationItem.id !==
                  'education' &&
                navigationItem.id !==
                  'contact',
            )
            .map((navigationItem) => (
              <Link
                key={navigationItem.id}
                className={
                  location.pathname === '/' &&
                  activeSection === navigationItem.id
                    ? styles.activeLink
                    : styles.sectionLink
                }
                to={`/#${navigationItem.id}`}
                onClick={closeNavigation}
              >
                {navigationItem.label}
              </Link>
            ))}

          <NavDropdown
            id="projects-navigation"
            label="Projects"
            isOpen={
              openDropdown === 'projects'
            }
            isActive={isProjectsActive}
            onToggle={() =>
              toggleDropdown('projects')
            }
            onOpen={() =>
              setOpenDropdown('projects')
            }
            onClose={() =>
              setOpenDropdown(null)
            }
          >
            {projectNavigation.map(
              (projectItem) => (
                <Link
                  key={projectItem.to}
                  to={projectItem.to}
                  onClick={closeNavigation}
                >
                  {projectItem.label}
                </Link>
              ),
            )}
          </NavDropdown>

          <Link
            className={
              location.pathname === '/' &&
              activeSection === 'education'
                ? styles.activeLink
                : styles.sectionLink
            }
            to="/#education"
            onClick={closeNavigation}
          >
            Education
          </Link>

          <NavDropdown
            id="cv-navigation"
            label="CV"
            isOpen={openDropdown === 'cv'}
            onToggle={() =>
              toggleDropdown('cv')
            }
            onOpen={() =>
              setOpenDropdown('cv')
            }
            onClose={() =>
              setOpenDropdown(null)
            }
          >
            {cvNavigation.map((cvItem) => (
              <a
                key={cvItem.href}
                href={cvItem.href}
                download={cvItem.fileName}
                onClick={closeNavigation}
              >
                {cvItem.label}
              </a>
            ))}
          </NavDropdown>

          <Link
            className={
              location.pathname === '/' &&
              activeSection === 'contact'
                ? styles.activeLink
                : styles.sectionLink
            }
            to="/#contact"
            onClick={closeNavigation}
          >
            Contact
          </Link>
          <Link className={styles.sectionLink} to="/experience" onClick={closeNavigation}>3D Lab</Link>
          <div className={styles.themeControl}>
            <ThemeToggle />
          </div>
        </div>
      </nav>
    </header>
  )
}

export default Navbar