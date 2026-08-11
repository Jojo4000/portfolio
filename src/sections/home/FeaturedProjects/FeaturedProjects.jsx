import { Link } from 'react-router'

function FeaturedProjects() {
  return (
    <section
      id="featured-projects"
      className="home-section"
    >
      <div className="container">
        <h2 className="section-title">
          Featured Projects
        </h2>

        <p className="section-description">
          A selection of software projects
          focused on practical development
          and problem solving.
        </p>

        <Link to="/projects">
          View all projects →
        </Link>
      </div>
    </section>
  )
}

export default FeaturedProjects