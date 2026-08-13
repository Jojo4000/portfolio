import styles from './SocialLinks.module.css'

function SocialLinks({ links }) {
  const availableLinks =
    links.filter((link) => link.href)

  return (
    <div
      className={styles.links}
      aria-label="Social links"
    >
      {availableLinks.map((link) => (
        <a
          key={link.id}
          href={link.href}
          target="_blank"
          rel="noreferrer"
        >
          {link.label}

          <span aria-hidden="true">
            ↗
          </span>
        </a>
      ))}
    </div>
  )
}

export default SocialLinks