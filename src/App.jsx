import { useEffect, useMemo, useState } from 'react'
import './App.css'

const storageKey = 'portfolio-projects'

const starterProjects = [
  {
    id: 1,
    title: 'Project 1',
    description: 'A basic website layout made with React components.',
  },
  {
    id: 2,
    title: 'Project 2',
    description: 'A small dashboard idea for showing useful information.',
  },
  {
    id: 3,
    title: 'Project 3',
    description: 'A simple portfolio section for displaying creative work.',
  },
]

function getSavedProjects() {
  const savedProjects = localStorage.getItem(storageKey)

  if (!savedProjects) {
    return starterProjects
  }

  try {
    return JSON.parse(savedProjects)
  } catch {
    return starterProjects
  }
}

function App() {
  const [projects, setProjects] = useState(getSavedProjects)
  const [searchTerm, setSearchTerm] = useState('')

  useEffect(() => {
    localStorage.setItem(storageKey, JSON.stringify(projects))
  }, [projects])

  const filteredProjects = useMemo(() => {
    const query = searchTerm.trim().toLowerCase()

    if (!query) {
      return projects
    }

    return projects.filter((project) => {
      const searchableText = `${project.title} ${project.description}`.toLowerCase()

      return searchableText.includes(query)
    })
  }, [projects, searchTerm])

  function handleAddProject(newProject) {
    setProjects((currentProjects) => [
      {
        ...newProject,
        id: crypto.randomUUID(),
      },
      ...currentProjects,
    ])
    setSearchTerm('')
  }

  return (
    <main className="app-shell">
      <header className="page-header">
        <h1>Personal Project Showcase App</h1>
      </header>

      <section className="workspace add-project" aria-labelledby="form-heading">
        <h2 id="form-heading">Add Project</h2>
        <ProjectForm onAddProject={handleAddProject} />
      </section>

      <section className="workspace project-section" aria-labelledby="portfolio-heading">
        <h2 id="portfolio-heading">Projects</h2>
        <SearchBar
          value={searchTerm}
          resultCount={filteredProjects.length}
          onChange={setSearchTerm}
          onClear={() => setSearchTerm('')}
        />

        <ProjectGrid projects={filteredProjects} />
      </section>
    </main>
  )
}

function SearchBar({ value, resultCount, onChange, onClear }) {
  return (
    <div className="search-row">
      <label htmlFor="project-search">Search projects</label>
      <input
        id="project-search"
        type="search"
        value={value}
        placeholder="Search Projects"
        onChange={(event) => onChange(event.target.value)}
      />
      {value && (
        <button className="clear-search" type="button" onClick={onClear}>
          Clear
        </button>
      )}
      <p>{resultCount} result{resultCount === 1 ? '' : 's'}</p>
    </div>
  )
}

function ProjectGrid({ projects }) {
  if (projects.length === 0) {
    return (
      <div className="empty-state">
        <h3>No projects found</h3>
        <p>Try another search term or add a matching project below.</p>
      </div>
    )
  }

  return (
    <div className="project-grid">
      {projects.map((project) => (
        <ProjectCard key={project.id} project={project} />
      ))}
    </div>
  )
}

function ProjectCard({ project }) {
  return (
    <article className="project-card">
      <div className="project-image" aria-hidden="true"></div>
      <div className="project-content">
        <h3>{project.title}</h3>
        <p>{project.description}</p>
      </div>
    </article>
  )
}

function ProjectForm({ onAddProject }) {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
  })
  const [error, setError] = useState('')
  const isFormReady = formData.title.trim() && formData.description.trim()

  function handleChange(event) {
    const { name, value } = event.target
    setFormData((currentData) => ({
      ...currentData,
      [name]: value,
    }))
    setError('')
  }

  function handleSubmit(event) {
    event.preventDefault()

    if (!formData.title.trim() || !formData.description.trim()) {
      setError('Please fill in the title and description.')
      return
    }

    onAddProject({
      title: formData.title.trim(),
      description: formData.description.trim(),
    })

    setFormData({
      title: '',
      description: '',
    })
  }

  return (
    <form className="project-form" onSubmit={handleSubmit}>
      <div className="field-group">
        <label htmlFor="title">Title</label>
        <input
          id="title"
          name="title"
          type="text"
          value={formData.title}
          onChange={handleChange}
          required
        />
      </div>

      <div className="field-group">
        <label htmlFor="description">Description</label>
        <textarea
          id="description"
          name="description"
          rows="4"
          value={formData.description}
          onChange={handleChange}
          required
        />
        <span className="field-help">
          {formData.description.length} characters
        </span>
      </div>

      <button type="submit" disabled={!isFormReady}>
        Add
      </button>
      {error && <p className="form-error">{error}</p>}
    </form>
  )
}

export default App
