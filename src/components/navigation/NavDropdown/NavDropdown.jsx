import styles from './NavDropdown.module.css'

function NavDropdown({
  id,
  label,
  isOpen,
  isActive = false,
  onToggle,
  onOpen,
  onClose,
  children,
}) {
  function handlePointerEnter(event) {
    if (event.pointerType === 'mouse') {
      onOpen()
    }
  }

  function handlePointerLeave(event) {
    if (event.pointerType === 'mouse') {
      onClose()
    }
  }

  return (
    <div
      className={styles.dropdown}
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
    >
      <button
        className={`
          ${styles.trigger}
          ${isActive ? styles.active : ''}
        `}
        type="button"
        aria-expanded={isOpen}
        aria-controls={id}
        onClick={onToggle}
      >
        <span>{label}</span>

        <span
          className={`
            ${styles.chevron}
            ${isOpen ? styles.chevronOpen : ''}
          `}
          aria-hidden="true"
        >
          ▾
        </span>
      </button>

      <div
        id={id}
        className={`
          ${styles.menu}
          ${isOpen ? styles.menuOpen : ''}
        `}
      >
        {children}
      </div>
    </div>
  )
}

export default NavDropdown