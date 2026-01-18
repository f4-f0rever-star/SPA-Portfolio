import { useState } from 'react'
import './App.css'
import PortfolioList from './Components/PortfolioList'
import PortfolioForm from './Components/PortfolioForm'
import Searchbtn from './Components/Searchbtn'

function App() {
  //store all projects
  const [projects, setProjects] = useState([
    {id: 1, title: "Oddaterlier", description: "Music score website", category: "Webpage"},
    {id: 2, title: "Blisoo", description: "Photo App", category: "App"},
    {id: 3, title: "LLOURD", description: "Shoe brand website", category: "Webpage"},
  ])
//store currente search input
  const [search, setSearch] = useState("")
//add a new project
  function addProject(newProject) {
    setProjects([...projects, newProject])
  }

  //filter projects based on search
  const filteredProjects = projects.filter(function(project) {
    return project.title.toLowerCase().includes(search.toLowerCase())
  })

  return (
    <>
      <div className="conatiner">
        <h1>My Projects</h1>
        <Searchbtn search={search} setSearch = {setSearch}/>
        <PortfolioForm addProject={addProject}/>
        <PortfolioList projects={filteredProjects}/>
      </div>
    </>
  )
}

export default App;
