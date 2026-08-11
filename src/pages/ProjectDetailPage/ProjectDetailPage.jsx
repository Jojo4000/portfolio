import { useParams } from 'react-router'

function ProjectDetailPage() {
  const { projectSlug } = useParams()

  return (
    <main>
      <h1>Project Details</h1>

      <p>
        Project:
        {' '}
        {projectSlug}
      </p>
    </main>
  )
}

export default ProjectDetailPage