import styles from './Footer.module.css'

function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <p>
          © 2026 João Fernandes Carvalho.
          Built with React and Vite.
        </p>
      </div>
    </footer>
  )
}

export default Footer