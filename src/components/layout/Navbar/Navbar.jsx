import { Link } from 'react-router'

function Navbar() {
  return (
    <header>
      <nav>
        <Link to="/">
          João Fernandes
        </Link>

        <Link to="/">
          Home
        </Link>

        <Link to="/projects">
          Projects
        </Link>
      </nav>
    </header>
  )
}

export default Navbar