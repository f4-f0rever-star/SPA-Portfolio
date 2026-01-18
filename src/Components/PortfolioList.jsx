import PortfolioCard from "./PortfolioCard";
//component to display list of projects
const PortfolioList = (props) => {
    const projects = props.projects || []
//handle any empty or invalid project list
    if(projects.length === 0) {
        return <p>No projects to display</p>
    }

    return (
        <div className="grid">
            {projects.map((project) => {
                return <PortfolioCard key = {project.id} project = {project}/>
            })}
        </div>
    )
}

export default PortfolioList;